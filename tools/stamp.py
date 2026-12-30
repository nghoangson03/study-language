"""Đóng số bản cho mọi tệp css, js, data trước khi đẩy lên web.
Chạy: python tools/stamp.py        (chạy lại mỗi khi sửa một tệp trong css/, js/, data/)
- Đổi ?v= của các tệp nạp thẳng trong index.html (8 ký tự đầu của sha1).
- Ghi window.VER = {tệp: số bản} cho các tệp chỉ tải khi cần (loadOnce trong js/core.js, sw.js cũng đọc khối này).
- Báo tệp được nhắc tới mà không có trong thư mục."""
import re,json,hashlib,sys
from pathlib import Path
sys.stdout.reconfigure(encoding='utf-8')
R=Path(__file__).resolve().parent.parent
v=lambda p:hashlib.sha1((R/p).read_bytes().replace(b'\r\n',b'\n')).hexdigest()[:8]
f=R/'index.html';s=f.read_bytes().decode('utf-8');crlf='\r\n' in s;s=s.replace('\r\n','\n')
own=set()
def one(m):
    p=m[2];own.add(p)
    if not (R/p).exists():print('THIẾU',p);return m[0]
    return m[1]+p+'?v='+v(p)+'"'
s=re.sub(r'((?:src|href)=")((?:css|js|data)/[^"?]+)(?:\?v=[^"]*)?"',one,s)
lazy=[p.relative_to(R).as_posix() for d in ('js','data') for p in sorted((R/d).glob('*.js'))]
used=''.join(p.read_text(encoding='utf-8') for p in (R/'js').glob('*.js'))
lazy=[p for p in lazy if p not in own and (p.startswith('data/') or p in used)]
s,n=re.subn(r'<script id="ver">.*?</script>','<script id="ver">window.VER='+json.dumps({p:v(p) for p in lazy},separators=(',',':'))+'</script>',s,flags=re.S)
if n!=1:print('THIẾU khối <script id="ver"> trong index.html')
f.write_bytes((s.replace('\n','\r\n') if crlf else s).encode('utf-8'))
print(len(own),'tệp nạp thẳng;',len(lazy),'tệp tải khi cần:',' '.join(lazy))
rest=[p.relative_to(R).as_posix() for d in ('js','data') for p in (R/d).glob('*.js') if p.relative_to(R).as_posix() not in own|set(lazy)]
if rest:print('không dùng tới:',' '.join(rest))
