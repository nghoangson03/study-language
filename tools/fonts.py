"""Cắt gọn phông chữ: chỉ giữ những chữ trang có dùng, ghi vào fonts/ và khối @font-face trong index.html.

Cách dùng:  python tools/fonts.py <thư mục chứa phông gốc .ttf>
Phông gốc (giấy phép OFL) lấy ở https://github.com/google/fonts/tree/main/ofl
Cần: pip install fonttools brotli
Chạy lại mỗi khi thêm bài có chữ mới. Chỉ in ra chữ còn thiếu, không sửa nội dung bài."""
import sys,re,hashlib,io,concurrent.futures as cf
from pathlib import Path
ROOT=Path(__file__).resolve().parent.parent
HAN=r'\u2e80-\u2fdf\u3005-\u3007\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff'
CJKP='\u3000-\u303f\uff00-\uffef'
def text(*pats):
    out=[]
    for p in pats:
        for f in sorted(ROOT.glob(p)):out.append(f.read_text(encoding='utf-8'))
    return ''.join(out)
def pick(s,rng):return set(re.findall('['+rng+']',s))
VI='aàảãáạăằẳẵắặâầẩẫấậeèẻẽéẹêềểễếệiìỉĩíịoòỏõóọôồổỗốộơờởỡớợuùủũúụưừửữứựyỳỷỹýỵđ'
def latin():
    every=text('index.html','js/*.js','data/*.js','css/*.css')
    keep={c for c in every if ord(c)<0x2e80 and c.isprintable()}
    return keep|set(VI)|set(VI.upper())|{chr(c) for c in range(32,127)}|set('“”‘’–—…·•×÷≥≤≈→←↑↓✓✕₫°½¼¾ēéěèāáǎàīíǐìōóǒòūúǔùǖǘǚǜĀÁǍÀĒÉĚÈĪÍǏÌŌÓǑÒŪÚǓÙ')
def chars():
    zh=text('js/zh*.js','data/*zh*.js','data/hsk*.js');jp=text('js/jp*.js','data/*jp*.js','data/jlpt*.js');ko=text('js/ko*.js','data/*ko*.js','data/topik*.js')
    core=text('js/core.js','js/hub.js','js/game.js','js/plans.js','index.html')
    p='，。、！？；：“”‘’（）《》〈〉【】「」『』～…—·％＋－＝／〜・ー　'
    kana={chr(c) for c in range(0x3041,0x3100) if chr(c).isprintable()}
    L=latin()
    return {'latin':L,'pin':{c for c in L if ord(c)<0x250 or c in 'ḿǹ·’'},
      'pen':set('0123456789/.,+-% BandBậcĐiểmCầnlạiTốtGiỏiKháĐạt')|set('ABC'),
      'zh':pick(zh+core,HAN+CJKP)|set(p),
      'jp':pick(jp+core,HAN+CJKP+r'\u3040-\u30ff\u31f0-\u31ff')|kana|set(p),
      'ko':pick(ko+core,r'\u1100-\u11ff\u3130-\u318f\uac00-\ud7af'+CJKP)|set(p)}
# tên file, phông gốc, bộ chữ, họ, kiểu, độ đậm khai báo, trục biến thiên giữ lại, vùng unicode
FONTS=[
 ('tieu-de','bricolage.ttf','latin','Bricolage Grotesque','normal','600 800',{'wdth':100,'opsz':32,'wght':(600,800)}),
 ('chu-400','bvp-Regular.ttf','latin','Be Vietnam Pro','normal','400',{}),
 ('chu-500','bvp-Medium.ttf','latin','Be Vietnam Pro','normal','500',{}),
 ('chu-600','bvp-SemiBold.ttf','latin','Be Vietnam Pro','normal','600',{}),
 ('chu-700','bvp-Bold.ttf','latin','Be Vietnam Pro','normal','700 800',{}),
 ('doc','literata.ttf','latin','Literata','normal','400 700',{'opsz':14,'wght':(400,700)}),
 ('doc-i','literata-i.ttf','latin','Literata','italic','400 600',{'opsz':14,'wght':(400,600)}),
 ('but','playwrite.ttf','pen','Playwrite VN','normal','400',{'wght':400}),
 ('pinyin','ss3.ttf','pin','Source Sans 3','normal','400 600',{'wght':(400,600)}),
 ('han','serifsc.ttf','zh','Noto Serif SC','normal','500 700',{'wght':(500,700)}),
 ('nhat','sansjp.ttf','jp','Noto Sans JP','normal','400 700',{'wght':(400,700)}),
 ('kyo','klee.ttf','jp','Klee One','normal','400 600',{}),
 ('hanquoc','sanskr.ttf','ko','Noto Sans KR','normal','400 700',{'wght':(400,700)}),
 ('gowun','gowun.ttf','ko','Gowun Dodum','normal','400',{}),
]
def full():
    """Windows hay hãm tốc độ tiến trình chạy nền; xin chạy đủ tốc độ."""
    if sys.platform!='win32':return
    import ctypes as C
    class P(C.Structure):_fields_=[('v',C.c_ulong),('m',C.c_ulong),('s',C.c_ulong)]
    k=C.windll.kernel32;k.GetCurrentProcess.restype=C.c_void_p;p=P(1,1,0);k.SetProcessInformation(C.c_void_p(k.GetCurrentProcess()),4,C.byref(p),C.sizeof(p))
def make(job):
    full()
    from fontTools.ttLib import TTFont
    from fontTools import subset
    from fontTools.varLib import instancer
    src,(name,file,key,fam,style,wght,axes),cs=job
    f=TTFont(Path(src)/file);cm=set(f.getBestCmap());want={ord(c) for c in cs};have=want&cm
    o=subset.Options();o.layout_features=['*'] if key in('latin','pin','pen') else ['kern','palt','liga','ccmp','locl','mark','mkmk'];o.hinting=False;o.notdef_outline=True;o.flavor='woff2';o.desubroutinize=True
    o.drop_tables+=['DSIG','vhea','vmtx','VORG'] if key in('zh','jp','ko') else ['DSIG']
    s=subset.Subsetter(o);s.populate(unicodes=have);s.subset(f)
    if axes:
        ax={a.axisTag for a in f['fvar'].axes};f=instancer.instantiateVariableFont(f,{k:v for k,v in axes.items() if k in ax})
    b=io.BytesIO();f.flavor='woff2';f.save(b);return name,b.getvalue(),sorted(have),''.join(chr(c) for c in sorted(want-cm) if key not in('latin','pin') )
def ranges(cp):
    out=[];a=b=None
    for c in cp:
        if b is not None and c==b+1:b=c;continue
        if a is not None:out.append((a,b))
        a=b=c
    out.append((a,b));return ','.join('U+%x'%x if x==y else 'U+%x-%x'%(x,y) for x,y in out)
def main():
    sys.stdout.reconfigure(encoding='utf-8');src=sys.argv[1];cs=chars();out=ROOT/'fonts';out.mkdir(exist_ok=True);css=[];tot=0
    with cf.ProcessPoolExecutor(6) as ex:res=list(ex.map(make,[(src,F,cs[F[2]]) for F in FONTS]))
    for F,(name,data,have,miss) in zip(FONTS,res):
        (out/(name+'.woff2')).write_bytes(data);tot+=len(data);v=hashlib.sha1(data).hexdigest()[:8]
        ur={'latin':'U+0-2e7f','pin':'U+0-2e7f','pen':'U+0-2e7f','zh':'U+2e80-2fdf,U+3000-3007,U+3010-303f,U+3400-9fff,U+ff00-ffef','jp':'U+2e80-9fff,U+ff00-ffef','ko':'U+1100-11ff,U+3000-303f,U+3130-318f,U+ac00-d7af,U+ff00-ffef'}[F[2]]
        css.append('@font-face{font-family:"%s";font-style:%s;font-weight:%s;font-display:swap;src:url(fonts/%s.woff2?v=%s) format("woff2");unicode-range:%s}'%(F[3],F[4],F[5],name,v,ur))
        print('%-9s %7.1f KB  %5d chữ%s'%(name,len(data)/1024,len(have),'  thiếu: '+miss[:60] if miss else ''))
    print('tổng %.0f KB'%(tot/1024))
    p=ROOT/'index.html';h=p.read_text(encoding='utf-8');block='<style id="fonts">\n'+'\n'.join(css)+'\n</style>'
    h2=re.sub(r'<style id="fonts">.*?</style>',lambda m:block,h,flags=re.S)
    if h2==h and '<style id="fonts">' not in h:print('index.html chưa có <style id="fonts">')
    else:p.write_text(h2,encoding='utf-8',newline='\n')
if __name__=='__main__':main()
