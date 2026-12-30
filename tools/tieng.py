"""Thu tiếng cho web: đọc danh sách từ tools/tieng.js, tạo audio/<mã>.mp3 và data/cues.js.
Chạy: python tools/tieng.py <thư mục bộ đọc> <de|lib> [mã…]
Thư mục bộ đọc cần có engines.py (Kokoro, giấy phép Apache-2.0) và asr2.py (nghe lại để kiểm từng câu)."""
import sys,os,re,json,subprocess,hashlib,time
from concurrent.futures import ProcessPoolExecutor,as_completed
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC=os.path.abspath(sys.argv[1]);CA=os.path.join(SRC,'cache');SR=24000
sys.path.insert(0,SRC)
ONE='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split()
TEN='x x twenty thirty forty fifty sixty seventy eighty ninety'.split()
def two(n):return ONE[n] if n<20 else TEN[n//10]+('-'+ONE[n%10] if n%10 else '')
def year(m):
    n=int(m[1]);a,b=divmod(n,100);s=m[2] or ''
    if 2000<=n<=2009:w='two thousand'+(' and '+ONE[b] if b else '')
    elif b==0:w=two(a)+' hundred'
    elif b<10:w=two(a)+' oh '+ONE[b]
    else:w=two(a)+' '+two(b)
    if s:w=re.sub(r'y$','ies',w) if w.endswith('y') else w+'s'
    return w
def norm(t):
    t=t.replace('’',"'").replace('‘',"'").replace('“','"').replace('”','"').replace('–',', ')
    t=re.sub(r'\b(?:[A-Z]|double)(?:-(?:[A-Z]|double))+\b',lambda m:re.sub(r'double, ','double ',', '.join(m[0].split('-'))),t)
    t=re.sub(r'(?<![\d,.£$])(1[1-9]\d\d|20\d\d)(s?)\b(?![,.]\d)',year,t)
    t=re.sub(r'(\d+) BC\b',r'\1 B C',t)
    return t
def key(v,t,sp):return hashlib.sha1(('%s|%s|%.2f'%(v,t,sp)).encode()).hexdigest()[:20]
_e=_r=None
def init():
    global _e,_r
    import ctypes;ctypes.windll.kernel32.SetPriorityClass(ctypes.windll.kernel32.GetCurrentProcess(),0x4000)
    from engines import En;import asr2
    _e=En(2);_r=asr2.rec('en',1)
def words(s):
    s=re.sub(r'\d+',lambda m:year(re.match(r'(\d+)(s?)',m[0])) if 1100<=int(m[0])<=2099 else m[0],s.lower())
    return re.findall(r"[a-z]+",s.replace("'",''))
def like(a,b):
    import difflib;x,y=''.join(words(a)),''.join(words(b))
    return difflib.SequenceMatcher(None,x,y,False).ratio() if x else 1
def clean(a):
    """cắt khoảng lặng hai đầu, đưa về cùng độ to"""
    import numpy as np
    n=int(SR*.02);e=np.array([np.sqrt((a[i:i+n]**2).mean()) for i in range(0,len(a),n)]);on=np.where(e>max(e.max()*.02,.0015))[0]
    if len(on):a=a[max(0,on[0]*n-int(SR*.04)):min(len(a),(on[-1]+1)*n+int(SR*.09))]
    v=e[e>e.max()*.1];a=a*(.085/max(1e-4,np.sqrt((v**2).mean())));p=np.abs(a).max()
    if p>.95:a=a*(.95/p)
    f=int(SR*.012);a=a.copy();a[:f]*=np.linspace(0,1,f);a[-f:]*=np.linspace(1,0,f);return a.astype('float32')
def make(it):
    import soundfile as sf
    v,t,sp=it;f=os.path.join(CA,key(v,t,sp)+'.flac')
    if os.path.exists(f):return None
    best=None
    while room()<6:time.sleep(5)
    for k in (0,-.04,.04):
        a,sr=_e.say(v,norm(t),sp+k);a=clean(a);import asr2;h=asr2.hear(_r,a,sr);s=like(norm(t),h)
        if best is None or s>best[0]:best=(s,a,h)
        if s>.9:break
    sf.write(f,best[1],SR,subtype='PCM_16');return (round(best[0],2),v,t,best[2]) if best[0]<.84 else None
def room():
    """GB bộ nhớ còn cấp được; máy đang bận việc khác thì đứng chờ, không giành bộ nhớ"""
    import ctypes as C
    class M(C.Structure):_fields_=[('l',C.c_ulong),('p',C.c_ulong)]+[(k,C.c_ulonglong) for k in 'tp ap tf af tv av ax'.split()]
    m=M();m.l=C.sizeof(m);C.windll.kernel32.GlobalMemoryStatusEx(C.byref(m));return min(m.ap,m.af)/2**30
def run(items,n=3):
    os.makedirs(CA,exist_ok=True);todo=[x for x in dict.fromkeys(items) if not os.path.exists(os.path.join(CA,key(*x)+'.flac'))]
    todo.sort(key=lambda x:-len(x[1]));t0=time.time();bad=[];print('cần thu',len(todo),'câu',flush=True)
    i=0  # mỗi đợt 240 câu mở luồng mới để trả lại bộ nhớ (max_tasks_per_child làm treo trên Windows)
    for g in range(0,len(todo),240):
        with ProcessPoolExecutor(n,initializer=init) as ex:
            for f in as_completed([ex.submit(make,x) for x in todo[g:g+240]]):
                r=f.result();i+=1
                if r:bad.append(r);print('NGHI SAI',r,flush=True)
                if i%50==0:print(i,'/',len(todo),round(time.time()-t0),'s',flush=True)
    return bad
def wav(v,t,sp):
    import soundfile as sf;return sf.read(os.path.join(CA,key(v,t,sp)+'.flac'),dtype='float32')[0]
def mp3(a,f,kb=40):
    p=subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-codec:a','libmp3lame','-b:a',str(kb)+'k','-map_metadata','-1',f],input=a.tobytes());assert p.returncode==0
def main():
    import numpy as np
    sys.stdout.reconfigure(encoding='utf-8');what=sys.argv[2];only=sys.argv[3:]
    jobs=[j for j in json.loads(subprocess.run(['node',os.path.join(R,'tools','tieng.js'),what],capture_output=True,check=True).stdout.decode('utf-8')) if not only or j['id'] in only]
    each=lambda j:[x for s in j['segs'] for k in ('pre','lines','post') for x in s[k] if not isinstance(x,(int,float))]
    bad=run([(x[0],x[1],x[2]) for j in jobs for x in each(j)])
    C={};cf=os.path.join(R,'data','cues.js')
    if os.path.exists(cf):C=json.loads(open(cf,encoding='utf-8').read().split('Object.assign(CUES,',1)[1].rsplit(')',1)[0])
    for j in jobs:
        out=[];n=0;segs=[]
        def put(x):
            nonlocal n
            s=n/SR
            if isinstance(x,(int,float)):a=np.zeros(int(x*SR),'float32')
            else:a=np.concatenate([wav(x[0],x[1],x[2]),np.zeros(int(x[3]*SR),'float32')])
            out.append(a);n+=len(a);return round(s,2)
        for s in j['segs']:
            ann=[put(x) for x in s['pre']];L=[put(x) for x in s['lines']];e=n/SR-(s['lines'][-1][3] if s['lines'] else 0)
            segs.append([L[0],round(e,2),L,ann[0] if ann else L[0]]);[put(x) for x in s['post']]
        f=os.path.join(R,'audio',j['id']+'.mp3');mp3(np.concatenate(out),f);h=hashlib.sha1(open(f,'rb').read()).hexdigest()[:6]
        C[j['id']]=[round(n/SR,2),segs,h];print(j['id'],round(n/SR/60,1),'phút',round(os.path.getsize(f)/1e6,1),'MB',flush=True)
    open(cf,'w',encoding='utf-8',newline='\n').write('/* mốc giờ của các bài nghe, do tools/tieng.py tạo ra */\nwindow.CUES=window.CUES||{};Object.assign(CUES,'+json.dumps(C,separators=(',',':'))+');\n')
    print('XONG',len(jobs),'bài;',len(bad),'câu nghi sai')
if __name__=='__main__':main()
