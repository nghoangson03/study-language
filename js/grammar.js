/* ===== grammar.js · Ngữ pháp tiếng Anh A–Z: mục lục, bài học, kiểm tra =====
   Dữ liệu ở data/grammar-en.js: GA = [{id, g:'A–D', t, lv, sum, html, q:[…]}], GAX[id] = {fig:[…], ex:[…]}.
   Tiến độ lưu ở i7_ga: {done:{id:true}, score:{id:{best,n,last}}, last:'bài đang học'}. */
const Gram=(()=>{
const root=$('#ga-root');
const GROUPS={
  A:{n:'Danh từ, từ hạn định & từ loại',d:'Số nhiều, mạo từ, lượng từ, đại từ, tính từ, trạng từ, giới từ.'},
  B:{n:'Thì & động từ',d:'Các thì, động từ bất quy tắc, used to, hoà hợp chủ ngữ và động từ.'},
  C:{n:'Động từ khuyết thiếu & các dạng câu',d:'Modal, V-ing / to V, bị động, câu hỏi, điều kiện, tường thuật.'},
  D:{n:'Mệnh đề & câu nâng cao',d:'Câu phức, mệnh đề quan hệ, danh từ, trạng ngữ, đảo ngữ, câu chẻ, từ nối.'}};
const ORDER=Object.keys(GROUPS);
GA.sort((x,y)=>ORDER.indexOf(x.g)-ORDER.indexOf(y.g));
GA.forEach(t=>{const x=GAX[t.id]||{};t.fig=x.fig||[];t.ex=x.ex||[]});
const byId=Object.fromEntries(GA.map((t,i)=>[t.id,i]));
const st=Object.assign({done:{},score:{},last:null,view:'home'},LS.get('ga',{}));
const save=()=>{LS.set('ga',st);changed()};
const strip=h=>h.replace(/<[^>]+>/g,' ').replace(/&[a-z#0-9]+;/g,' ');
/* chỉ mục tìm kiếm: tên bài, tóm tắt, nội dung, câu hỏi, ví dụ */
const IDX=GA.map(t=>norm(t.t+' '+t.sum+' '+strip(t.html)+' '+t.q.map(x=>x.q+' '+x.o.join(' ')).join(' ')+' '+t.ex.map(e=>strip(e.e)+' '+e.v).join(' ')));

/* ---------- trục thời gian (SVG) ----------
 tl={now:.62, nowT:'Bây giờ', items:[{p:.3,t:'went'} | {a:.2,b:.62,t:'have lived',s:'s|d|w',arr:1} | {a,b,n:5,t}], marks:[{p,t}], c:'ac|vio|warn|good|bad'} */
const COL={ac:'var(--ac)',vio:'var(--vio)',warn:'var(--warn)',good:'var(--good)',bad:'var(--bad)',tx:'var(--tx2)'};
function tl(s){
  const W=360,L=14,R=346,X=p=>L+(R-L)*p,lane=44,items=s.items||[],H=26+items.length*lane+46;
  const ax=H-40,now=s.now==null?.62:s.now;
  const tw=t=>String(t).length*7.6;
  const lab=(x,y,t,c,sz)=>{const w=tw(t)*(sz||14)/14;let a='middle';
    if(x-w/2<2){x=2;a='start'}else if(x+w/2>W-2){x=W-2;a='end'}
    return '<text x="'+x.toFixed(1)+'" y="'+y+'" text-anchor="'+a+'" style="fill:'+c+';font-size:'+(sz||14)+'px;font-weight:700">'+esc(t)+'</text>'};
  let g='<line x1="'+L+'" y1="'+ax+'" x2="'+(R+8)+'" y2="'+ax+'" style="stroke:var(--tx3);stroke-width:2"/>'+
    '<path d="M'+(R+8)+' '+(ax-5)+'L'+(R+15)+' '+ax+'L'+(R+8)+' '+(ax+5)+'Z" style="fill:var(--tx3)"/>';
  if(now!==false){g+='<line x1="'+X(now)+'" y1="10" x2="'+X(now)+'" y2="'+(ax+6)+'" style="stroke:var(--warn);stroke-width:1.6;stroke-dasharray:4 4"/>'+
    lab(X(now),ax+22,s.nowT||'Bây giờ','var(--warn)',13)}
  g+='<text x="'+L+'" y="'+(ax+38)+'" style="fill:var(--tx3);font-size:12px">◀ Quá khứ</text>'+
    '<text x="'+(R+12)+'" y="'+(ax+38)+'" text-anchor="end" style="fill:var(--tx3);font-size:12px">Tương lai ▶</text>';
  (s.marks||[]).forEach(m=>{g+='<line x1="'+X(m.p)+'" y1="'+(ax-5)+'" x2="'+X(m.p)+'" y2="'+(ax+5)+'" style="stroke:var(--tx3);stroke-width:2"/>'+
    lab(X(m.p),ax+22,m.t,'var(--tx2)',12)});
  items.forEach((it,k)=>{
    const y=26+k*lane+22,c=COL[it.c]||COL[s.c]||COL.ac;
    if(it.p!=null){const x=X(it.p);
      g+='<line x1="'+x+'" y1="'+(y+8)+'" x2="'+x+'" y2="'+ax+'" style="stroke:'+c+';stroke-width:1;opacity:.35"/>'+
        '<circle cx="'+x+'" cy="'+y+'" r="7" style="fill:'+c+'"/>'+lab(x,y-13,it.t,c)}
    else{const a=X(it.a),b=X(it.b);
      if(it.n){for(let i=0;i<it.n;i++){const x=a+(b-a)*(it.n>1?i/(it.n-1):.5);g+='<path d="M'+(x-6)+' '+(y+1)+'l5 5 9-11" style="fill:none;stroke:'+c+';stroke-width:3;stroke-linecap:round;stroke-linejoin:round"/>'}}
      else if(it.s==='w'){let d='M'+a+' '+y;for(let x=a;x<b;x+=12)d+='q3 -7 6 0t6 0';
        g+='<path d="'+d+'" style="fill:none;stroke:'+c+';stroke-width:3;stroke-linecap:round"/>'}
      else g+='<line x1="'+a+'" y1="'+y+'" x2="'+b+'" y2="'+y+'" style="stroke:'+c+';stroke-width:8;stroke-linecap:round'+(it.s==='d'?';stroke-dasharray:2 12':'')+'"/>';
      if(it.arr)g+='<path d="M'+(b+4)+' '+(y-8)+'L'+(b+16)+' '+y+'L'+(b+4)+' '+(y+8)+'Z" style="fill:'+c+'"/>';
      g+='<line x1="'+a+'" y1="'+(y+6)+'" x2="'+a+'" y2="'+ax+'" style="stroke:'+c+';stroke-width:1;opacity:.3"/>'+
        '<line x1="'+b+'" y1="'+(y+6)+'" x2="'+b+'" y2="'+ax+'" style="stroke:'+c+';stroke-width:1;opacity:.3"/>'+
        lab((a+b)/2,y-13,it.t,c)}
  });
  return '<svg class="ga-tl" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Trục thời gian">'+g+'</svg>'}
const figHTML=f=>'<figure class="ga-fig">'+(f.tl?tl(f.tl):'')+(f.svg||'')+(f.html||'')+(f.cap?'<figcaption>'+f.cap+'</figcaption>':'')+'</figure>';
/* chèn hình vào bài: sec 0 = sau đoạn mở đầu, sec n = cuối mục n */
function withFigs(t){
  if(!t.fig.length)return t.html;
  const parts=t.html.split(/(?=<h3[ >])/);
  t.fig.forEach(f=>{parts[Math.min(f.sec||0,parts.length-1)]+=figHTML(f)});
  return parts.join('')}
/* chữ để đọc: bỏ thẻ mà KHÔNG chèn khoảng trắng (He<b>’s</b> → He’s), giải mã &amp;… */
const DEC=document.createElement('textarea');
function sayText(h){DEC.innerHTML=String(h).replace(/<br\s*\/?>/gi,' ').replace(/<[^>]+>/g,'');
  return DEC.value.replace(/\s+/g,' ').replace(/\s+([?.!,;:])/g,'$1').trim()}
const exHTML=t=>!t.ex.length?'':'<h2 id="ga-exs">Ví dụ minh hoạ</h2><p class="mini">Phần in đậm là chỗ dùng ngữ pháp của bài.'+(Say.ok?' Bấm loa để nghe.':'')+'</p><div class="gx-list">'+
  t.ex.map(e=>'<div class="gx-i"><span class="gx-e" aria-hidden="true">'+(e.i||'💬')+'</span><div><p class="eng" lang="en">'+e.e+'</p><p class="gx-v">'+e.v+'</p>'+(e.n?'<p class="mini">'+e.n+'</p>':'')+'</div>'+
    (Say.ok?'<button type="button" class="say" data-en="'+esc(sayText(e.e))+'" aria-label="Nghe câu này">'+icon('volume')+'</button>':'')+'</div>').join('')+'</div>';

const need=t=>Math.ceil(t.q.length*5/6);
function scoreTag(id){const s=st.score[id];if(!s)return'';const p=s.best/s.n;return '<em class="tag '+(p>=.83?'g':p>=.5?'w':'b')+'">'+s.best+'/'+s.n+'</em>'}
const row=(t,i)=>'<button type="button" class="ga-item" data-id="'+t.id+'"><span class="ga-no'+(st.done[t.id]?' ok':'')+'">'+(st.done[t.id]?icon('check'):i+1)+'</span><span class="ga-it"><b>'+esc(t.t)+'</b><small>'+esc(t.sum)+'</small></span>'+scoreTag(t.id)+'</button>';
function stats(){const sc=GA.map(t=>st.score[t.id]).filter(Boolean);
  return{n:GA.length,d:GA.filter(t=>st.done[t.id]).length,q:sc.length,avg:sc.length?Math.round(sc.reduce((a,s)=>a+s.best/s.n,0)/sc.length*100):null}}
function nextTopic(){const from=byId[st.last]??-1;for(let k=1;k<=GA.length;k++){const t=GA[(from+k)%GA.length];if(!st.done[t.id])return t}return GA[0]}

/* ---------- mục lục ---------- */
function home(){
  st.view='home';LS.set('ga',st);
  const s=stats(),nx=nextTopic();
  root.innerHTML='<div class="top"><h1>Ngữ pháp tiếng Anh từ A đến Z</h1></div>'+
    '<p class="sub">'+GA.length+' bài, đi từ danh từ và mạo từ đến đảo ngữ, câu chẻ. Mỗi bài có giải thích, hình, ví dụ nghe được, lỗi người Việt hay mắc và 6 câu kiểm tra. Đúng từ 5/6 câu thì bài tự được đánh dấu đã học.</p>'+
    '<div class="row room-go"><button type="button" class="btn" data-id="'+nx.id+'">'+(s.d?'Học tiếp':'Bắt đầu')+': '+esc(nx.t)+'</button><button type="button" class="btn gh" data-act="test">Kiểm tra tổng hợp 20 câu</button></div>'+
    '<div class="ga-top"><span class="bar"><i style="width:'+s.d/s.n*100+'%"></i></span><span>'+s.d+'/'+s.n+' bài đã học'+(s.avg==null?'':', kiểm tra đúng trung bình '+s.avg+'%')+'</span></div>'+
    '<div class="voc-q"><input type="search" id="ga-q" placeholder="Tìm bài: mạo từ, since, đảo ngữ, bị động" aria-label="Tìm bài ngữ pháp"></div><div id="ga-list"></div>';
  list('');$('#ga-q').addEventListener('input',e=>list(e.target.value))}
function list(query){
  const qn=norm(query.trim());
  $('#ga-list').innerHTML=ORDER.map(g=>{
    const all=GA.filter(t=>t.g===g),items=GA.map((t,i)=>[t,i]).filter(([t,i])=>t.g===g&&(!qn||IDX[i].includes(qn)));if(!items.length)return'';
    return '<section class="ga-grp"><div class="ga-gh"><h2>'+GROUPS[g].n+'</h2><span>'+all.filter(t=>st.done[t.id]).length+'/'+all.length+' bài</span></div><p class="mini">'+GROUPS[g].d+'</p><div class="ga-rows">'+items.map(([t,i])=>row(t,i)).join('')+'</div></section>'}).join('')||
    '<p class="muted">Không thấy bài nào khớp “'+esc(query)+'”. Thử từ khác, ví dụ: the, although, bị động.</p>'}

/* ---------- một bài ---------- */
function open(id){
  const i=byId[id];if(i==null)return home();
  const t=GA[i],pv=GA[i-1],nx=GA[i+1];st.view='topic';st.last=id;LS.set('ga',st);
  root.innerHTML='<div class="crumb"><button type="button" class="lk" data-act="home">'+icon('back')+'Mục lục ngữ pháp</button><label class="ga-jump"><span class="sr">Chuyển sang bài khác</span><select id="ga-jump">'+
      ORDER.map(g=>'<optgroup label="'+esc(GROUPS[g].n)+'">'+GA.map((x,k)=>x.g===g?'<option value="'+x.id+'"'+(x.id===id?' selected':'')+'>'+(k+1)+'. '+esc(x.t)+(st.done[x.id]?' ✓':'')+'</option>':'').join('')+'</optgroup>').join('')+'</select></label></div>'+
    '<div class="top"><h1>'+esc(t.t).replace(/ \/ /g,'\u00a0/ ')+'</h1></div><p class="sub">'+esc(t.sum)+'</p><p class="facts"><span>Bài '+(i+1)+'/'+GA.length+'</span><span>Trình độ '+esc(t.lv)+'</span><span id="ga-st"></span></p>'+
    '<div class="ga-content">'+withFigs(t)+'</div>'+exHTML(t)+
    '<h2 id="ga-qw">Kiểm tra nhanh</h2><p class="mini">Đúng từ '+need(t)+'/'+t.q.length+' câu thì bài được đánh dấu đã học.</p><div class="ex-box" id="ga-quiz"></div>'+
    '<div class="endnav ga-end">'+(pv?'<button type="button" class="pn" data-id="'+pv.id+'"><small>Bài trước</small><b>'+esc(pv.t)+'</b></button>':'<span></span>')+
      '<button type="button" class="btn gh read" data-act="done"></button>'+
      (nx?'<button type="button" class="pn nx" data-id="'+nx.id+'"><small>Bài sau</small><b>'+esc(nx.t)+'</b></button>':'<button type="button" class="pn nx" data-act="test"><small>Hết bài</small><b>Làm kiểm tra tổng hợp</b></button>')+'</div>';
  stackTables(root);mark();
  Quiz.run($('#ga-quiz'),{items:t.q,onDone:(ok,n)=>{
    const s=st.score[id]||{best:0,n};s.n=n;s.last=ok;s.best=Math.max(s.best,ok);st.score[id]=s;if(ok>=need(t))st.done[id]=true;save();mark()}});
  $('#ga-jump').onchange=e=>go(e.target.value)}
function mark(){const id=st.last,d=!!st.done[id],s=st.score[id],b=$('.btn.read',root);
  $('#ga-st').textContent=s?'Kiểm tra tốt nhất '+s.best+'/'+s.n:d?'Đã học':'Chưa kiểm tra';b.classList.toggle('on',d);b.innerHTML=icon('check')+(d?'Đã học':'Đánh dấu đã học')}

/* ---------- kiểm tra tổng hợp ---------- */
function test(group){
  st.view='home';LS.set('ga',st);
  const items=shuffled(GA.filter(t=>!group||t.g===group).flatMap(t=>t.q.map(x=>({...x,tid:t.id})))).slice(0,20);
  root.innerHTML='<div class="crumb"><button type="button" class="lk" data-act="home">'+icon('back')+'Mục lục ngữ pháp</button></div><div class="top"><h1>Kiểm tra tổng hợp</h1></div>'+
    '<div class="row room-go"><select id="ga-tg" aria-label="Phạm vi câu hỏi"><option value="">Tất cả '+GA.length+' bài</option>'+ORDER.map(g=>'<option value="'+g+'"'+(g===group?' selected':'')+'>'+GROUPS[g].n+'</option>').join('')+
    '</select><button type="button" class="btn gh" data-act="again">'+icon('shuffle')+'20 câu khác</button></div><div id="ga-quiz"></div><div id="ga-weak"></div>';
  $('#ga-tg').onchange=e=>test(e.target.value||undefined);
  Quiz.run($('#ga-quiz'),{items,focus:1,review:it=>'<p>Thuộc bài: <button type="button" class="lk" data-id="'+it.tid+'">'+esc(GA[byId[it.tid]].t)+'</button></p>',
    onDone:(ok,n,wrong)=>{const ids=[...new Set(wrong.map(x=>x.tid))];$('#ga-weak').innerHTML=ids.length?'<h2>Nên ôn lại</h2><div class="chips">'+ids.map(id=>'<button type="button" class="chip" data-id="'+id+'">'+icon('abc')+'<span>'+esc(GA[byId[id]].t)+'</span></button>').join('')+'</div>':''}})}

function go(id){open(id);Nav.sub('ngp',id);scrollTo({top:0});document.dispatchEvent(new Event('redraw'))}
root.addEventListener('click',e=>{
  const b=e.target.closest('[data-id],[data-act]');if(!b||!root.contains(b))return;const a=b.dataset.act;
  if(b.dataset.id)go(b.dataset.id);
  else if(a==='home')Nav.open('en/ngp');
  else if(a==='test'||a==='again'){test($('#ga-tg')?$('#ga-tg').value||undefined:undefined);Nav.sub('ngp','test');scrollTo({top:0});document.dispatchEvent(new Event('redraw'))}
  else if(a==='done'){const id=st.last;if(st.done[id])delete st.done[id];else st.done[id]=true;save();mark()}});
/* bấm mục "Ngữ pháp A–Z" luôn về mục lục; bài đang học dở nằm ở nút "Học tiếp" */
$('.nb[data-t="ngp"]').addEventListener('click',home);home();
Nav.subs.ngp=id=>id==='test'?test():open(id);
return{open:id=>{Nav.open('en/ngp');go(id)},stats,st,idx:IDX,groups:GROUPS}})();
/* cho phần khác của trang mở thẳng một bài */
window.gaOpen=Gram.open;
