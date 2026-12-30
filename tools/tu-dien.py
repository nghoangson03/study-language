"""Ghép tools/tu-dien/*.txt (mỗi dòng: từ=nghĩa) thành data/dict-en.js, phiên âm Anh-Anh do espeak-ng tạo.
Chạy: python -I tools/tu-dien.py   (cần gói phonemizer và espeakng_loader)"""
import os,re,sys,json,glob
sys.stdout.reconfigure(encoding='utf-8')
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import espeakng_loader
from phonemizer.backend.espeak.wrapper import EspeakWrapper
from phonemizer.backend import EspeakBackend
EspeakWrapper.set_library(espeakng_loader.get_library_path());EspeakWrapper.set_data_path(espeakng_loader.get_data_path())
D={}
for f in sorted(glob.glob(os.path.join(R,'tools','tu-dien','*.txt'))):
    for n,l in enumerate(open(f,encoding='utf-8'),1):
        l=l.strip()
        if not l:continue
        w,v=l.split('=',1)
        if w in D:print('trùng',os.path.basename(f),n,w);continue
        D[w]=v
W=sorted(D);B=EspeakBackend('en-gb',with_stress=True,language_switch='remove-flags')
P=B.phonemize(W,strip=True,njobs=1)
def ipa(p):
    for a,b in (('ɹ','r'),('ɐ','ə'),('ᵻ','ɪ'),('ɡ','g'),('əl','əl'),('n̩','ən'),('l̩','əl'),('ɾ','t'),('ʔ','t'),('ɛ','e'),('eə','eə'),('aɪə','aɪə'),('oː','ɔː'),('a','æ')):p=p.replace(a,b)
    p=p.replace('æɪ','aɪ').replace('æʊ','aʊ').replace('ææ','æ');p=re.sub(r'i(?!ː|ə)','i',p)
    return p
# nhấn âm: đưa dấu ˈ về trước phụ âm đầu của âm tiết
V='æɑɒʌəɜeɪiʊuɔaoy'
ON=('spr','str','skr','spl','skw','pr','br','tr','dr','kr','gr','fr','θr','ʃr','pl','bl','kl','gl','fl','sl','sp','st','sk','sm','sn','sw','tw','dw','kw','gw','pj','bj','tj','dj','kj','fj','vj','mj','nj','hj','lj','tʃ','dʒ')
def stress(p):
    o='';i=0
    while i<len(p):
        c=p[i]
        if c in 'ˈˌ':
            m=re.search(r'[^'+V+r'ːˈˌ -]*$',o);g=m[0];k=''
            if m.start()==0:k=g
            elif g:k=g[-3:] if g[-3:] in ON else g[-2:] if g[-2:] in ON else g[-1]
            if k=='ŋ':k=''
            o=o[:len(o)-len(k)]+c+k
        else:o+=c
        i+=1
    return o
def one(p):
    p=stress(ipa(p));return p[1:] if p.count('ˈ')==1 and p[0]=='ˈ' and len(re.findall('['+V+']+',p))==1 else p
O={w:[one(p),D[w]] for w,p in zip(W,P)};O['the'][0]='ðə';O['a'][0]='ə'
s=',\n'.join(json.dumps(w,ensure_ascii=False)+':'+json.dumps(v,ensure_ascii=False,separators=(',',':')) for w,v in O.items())
open(os.path.join(R,'data','dict-en.js'),'w',encoding='utf-8',newline='\n').write('/* từ điển nhỏ khi chạm vào từ; sửa ở tools/tu-dien/*.txt rồi chạy tools/tu-dien.py */\nwindow.DICT={'+s+'};\n')
print(len(O),'từ');print(*(w+' /'+O[w][0]+'/' for w in 'about achieve address advertisement available water comfortable environment photograph university hour car bird chair year boy boat village question exaggerate psychologist vegetable schedule go law pure library necessary'.split() if w in O),sep='\n')
