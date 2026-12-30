/* ===== settings.js · màu nền, cỡ chữ, giọng đọc từng thứ tiếng, cách hiển thị chữ, sao lưu tiến độ ===== */
const Settings=(()=>{
const box=$('#settings'),de=document.documentElement;
const THEMES=[['dark','Tối','#141a18','#e9eee8','#93bcff'],['light','Sáng','#eff1f7','#20223f','#2a4fc4'],['paper','Giấy ngà','#efe7d6','#36291d','#2347a6']];
const ZOOM=[.9,1,1.1,1.2,1.3];
const KEYS=/^(i7|hn|jp|ko)_/;

function bar(){const m=$('meta[name="theme-color"]');if(m)m.content=getComputedStyle(document.body).getPropertyValue(innerWidth<1100?'--bg2':'--bg').trim()}
function theme(t){
  if(t==='dark')delete de.dataset.theme;else de.dataset.theme=t;LS.set('theme',t);bar();
  /* bảng tập viết của tiếng Trung, Nhật, Hàn lấy màu lúc vẽ nên cần vẽ lại */
  document.dispatchEvent(new Event('themechange'))}
function zoom(z){de.style.setProperty('--zoom',z);LS.set('zoom',z)}

/* ---------- giọng đọc ---------- */
const V={
  en:{list:()=>Say.voices(),cur:()=>LS.get('envoice',''),rate:()=>LS.get('enrate',.92),min:.6,max:1.2,
    set:(v,r)=>{if(v!=null)LS.set('envoice',v);if(r!=null)LS.set('enrate',r)},test:b=>Say.say('Good morning. Let’s practise together.',b)}};
['zh','jp','ko'].forEach(l=>{V[l]={get x(){return window.__X[l]},list(){return this.x.voices()},cur(){return this.x.set.voice||''},rate(){return this.x.set.rate},get min(){return this.x.min},get max(){return this.x.max},
  set(v,r){if(v!=null)this.x.set.voice=v;if(r!=null)this.x.set.rate=r;this.x.save()},test(b){b.classList.add('speaking');this.x.speak(this.x.hello).then(()=>b.classList.remove('speaking'))}}});
const short=n=>n.replace(/^Microsoft /,'').replace(/ Online \(Natural\)/,', tự nhiên').replace(/ - .*$/,'');
const speed=r=>r<.75?'chậm':r<.88?'hơi chậm':r<1.02?'vừa':'nhanh';
function voiceRow(l){const v=V[l],xs=v.list(),c=v.cur();
  return '<div class="st-v" data-l="'+l+'"><span class="cell" data-l="'+l+'" aria-hidden="true">'+LANGS[l].g+'</span><label><b>'+LANGS[l].n+'</b><select data-k="voice"'+(xs.length?'':' disabled')+'>'+
    (xs.length?'<option value="">Tự chọn giọng tốt nhất</option>'+xs.map(x=>'<option value="'+esc(x.name)+'"'+(x.name===c?' selected':'')+'>'+esc(short(x.name))+'</option>').join(''):'<option>Giọng mặc định của máy</option>')+'</select></label>'+
    '<label class="st-sp"><span>Tốc độ: <b>'+speed(v.rate())+'</b></span><input type="range" data-k="rate" min="'+v.min+'" max="'+v.max+'" step="0.05" value="'+v.rate()+'"></label>'+
    '<button type="button" class="say" data-k="test" aria-label="Nghe thử '+LANGS[l].n+'">'+icon('volume')+'</button></div>'}
const toggles=()=>['zh','jp','ko'].map(l=>{const X=window.__X[l];return X.opts.map(([k,n])=>'<label class="chk"><input type="checkbox" data-tl="'+l+'" data-k="'+k+'"'+(X.set[k]?' checked':'')+'><span>'+LANGS[l].n+': '+n[0].toLowerCase()+n.slice(1)+'</span></label>').join('')}).join('');

/* ---------- sao lưu: mọi khoá tiến độ của trang này ---------- */
function dump(){const data={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(KEYS.test(k))data[k]=localStorage.getItem(k)}return data}
function save(){
  const d=new Date(),n='hoc-ngoai-ngu-'+d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')+'.json';
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({app:'study-language',v:1,saved:d.toISOString(),data:dump()},null,1)],{type:'application/json'}));a.download=n;a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),2000);toast('Đã tải file '+n+'.')}
async function load(file){
  let d;try{d=JSON.parse(await file.text())}catch(e){toast('File này không đọc được. Hãy chọn file .json đã tải từ trang này.');return}
  const e=d&&d.app==='study-language'&&d.data&&typeof d.data==='object'?Object.entries(d.data).filter(([k,v])=>KEYS.test(k)&&typeof v==='string'):[];
  if(!e.length){toast('File này không phải bản sao lưu của trang.');return}
  const when=d.saved?new Date(d.saved).toLocaleDateString('vi-VN'):'';
  if(!await ask({title:'Nạp bản sao lưu?',text:'Tiến độ đang có trên trình duyệt này sẽ được thay bằng bản sao lưu'+(when?' ngày '+when:'')+'.',yes:'Nạp bản sao lưu',danger:1}))return;
  try{for(const [,v] of e)JSON.parse(v)}catch(x){toast('Bản sao lưu bị hỏng nên chưa nạp gì.');return}
  Object.keys(dump()).forEach(k=>localStorage.removeItem(k));e.forEach(([k,v])=>localStorage.setItem(k,v));location.reload()}

/* ---------- thêm trang ra màn hình chính của điện thoại ---------- */
let inst=null;
const inApp=()=>!!navigator.standalone||matchMedia('(display-mode:standalone)').matches;
/* bấm Cài: Android mở hộp cài đặt luôn, iPhone thì chỉ cách làm trong Safari */
function install(){if(inst){inst.prompt();inst=null;if(box.open)box.close();return}open();const h=$('#st-app',box);if(h)h.scrollIntoView({block:'center'})}
if(TOUCH)addEventListener('beforeinstallprompt',e=>{e.preventDefault();inst=e;if(box.open){const h=$('#st-app',box);if(h)h.outerHTML=home()}});
addEventListener('appinstalled',()=>{inst=null});
const IOS=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1;
function home(){
  if(!TOUCH||!/^http/.test(location.protocol)||inApp())return'';
  return '<div id="st-app"><h3>Mở như một ứng dụng</h3>'+(inst?'<p class="mini">Thêm trang ra màn hình chính để mở nhanh, không còn thanh địa chỉ.</p><button type="button" class="btn gh sm" data-k="app">'+icon('download')+'Thêm ra màn hình chính</button>':
    IOS?'<p class="mini">Trong Safari, bấm nút Chia sẻ rồi chọn “Thêm vào MH chính”. Ứng dụng này lưu tiến độ riêng với Safari: muốn mang tiến độ sang thì tải bản sao lưu ở đây, rồi mở ứng dụng và nạp vào.</p>':
    '<p class="mini">Mở menu của trình duyệt rồi chọn “Thêm vào màn hình chính”.</p>')+'</div>'}

function draw(){
  const t=LS.get('theme','dark'),z=LS.get('zoom',1);
  box.innerHTML='<div class="st-h"><h2>Cài đặt</h2><button type="button" class="ib" data-k="x" aria-label="Đóng cài đặt">'+icon('x')+'</button></div><div class="st-b">'+
    '<h3>Màu nền</h3><div class="themes" role="group" aria-label="Màu nền">'+THEMES.map(([k,n,bg,tx,ac])=>'<button type="button" data-theme-set="'+k+'" aria-pressed="'+(k===t)+'"><span style="background:'+bg+';color:'+tx+'">Aa<i style="background:'+ac+';opacity:1"></i><i></i></span>'+n+'</button>').join('')+'</div>'+
    '<h3>Cỡ chữ trong bài</h3><div class="zoomer"><button type="button" class="ib" data-k="z-" aria-label="Chữ nhỏ hơn"'+(z<=ZOOM[0]?' disabled':'')+'>'+icon('minus')+'</button><output>'+Math.round(z*100)+'%</output><button type="button" class="ib" data-k="z+" aria-label="Chữ to hơn"'+(z>=ZOOM[ZOOM.length-1]?' disabled':'')+'>'+icon('plus')+'</button></div>'+
    '<h3>Giọng đọc</h3><div class="st-vs">'+['en','zh','jp','ko'].map(voiceRow).join('')+'</div><p class="mini">Chrome và Edge có sẵn giọng tự nhiên cho cả 4 thứ tiếng khi có mạng.</p><button type="button" class="btn gh sm" data-k="voicehelp">'+icon('volume')+'Không nghe thấy tiếng?</button>'+
    '<h3>Hiển thị chữ</h3>'+toggles()+
    home()+'<h3>Tiến độ học</h3><p class="mini">Tiến độ chỉ lưu trong trình duyệt này. Đổi máy hoặc xoá dữ liệu trình duyệt thì mất, nên thỉnh thoảng hãy tải một bản sao lưu.</p>'+
    '<div class="row"><button type="button" class="btn gh sm" data-k="save">'+icon('download')+'Tải bản sao lưu</button><button type="button" class="btn gh sm" data-k="load">'+icon('upload')+'Nạp bản sao lưu</button><input type="file" id="st-file" accept=".json,application/json" hidden></div></div>'}
box.addEventListener('click',e=>{
  if(e.target===box){box.close();return}
  const h=e.target.closest('[data-theme-set]');if(h){theme(h.dataset.themeSet);$$('[data-theme-set]',box).forEach(b=>b.setAttribute('aria-pressed',b===h));return}
  const b=e.target.closest('button[data-k]');if(!b)return;const k=b.dataset.k;
  if(k==='x')box.close();
  else if(k==='z-'||k==='z+'){const c=LS.get('zoom',1),i=Math.max(0,Math.min(ZOOM.length-1,ZOOM.reduce((p,z,j)=>Math.abs(z-c)<Math.abs(ZOOM[p]-c)?j:p,0)+(k==='z+'?1:-1)));zoom(ZOOM[i]);
    $('output',box).textContent=Math.round(ZOOM[i]*100)+'%';$('[data-k="z-"]',box).disabled=!i;$('[data-k="z+"]',box).disabled=i===ZOOM.length-1}
  else if(k==='test')V[b.closest('.st-v').dataset.l].test(b);
  else if(k==='voicehelp')Voice.help('en',true);
  else if(k==='app')install()
  else if(k==='save')save();else if(k==='load')$('#st-file',box).click()});
box.addEventListener('change',e=>{const c=e.target;
  if(c.id==='st-file'){if(c.files[0])load(c.files[0]);c.value='';return}
  if(c.dataset.tl){const X=window.__X[c.dataset.tl];X.set[c.dataset.k]=c.checked;X.save();X.render();return}
  const r=c.closest('.st-v');if(r&&c.dataset.k==='voice')V[r.dataset.l].set(c.value,null)});
box.addEventListener('input',e=>{const c=e.target,r=c.closest('.st-v');if(r&&c.dataset.k==='rate'){V[r.dataset.l].set(null,+c.value);$('.st-sp b',r).textContent=speed(+c.value)}});
/* máy tải danh sách giọng chậm hơn trang: có giọng thì điền vào */
document.addEventListener('voices',()=>{if(box.open)$$('.st-v',box).forEach(r=>{r.outerHTML=voiceRow(r.dataset.l)})});
function open(){draw();if(!box.open)box.showModal();box.scrollTop=0}
return{open,bar,theme,dump,install,canInstall:()=>TOUCH&&/^http/.test(location.protocol)&&!inApp()}})();
