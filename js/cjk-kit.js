/* ===== cjk-kit.js · phần dùng chung của tiếng Trung, Nhật, Hàn =====
   Nạp TRƯỚC data/figures-*.js (các file đó điền hình minh hoạ, ví dụ thêm và lộ trình vào GXT / GXP). */

/* GXT[tiếng][số thứ tự điểm ngữ pháp] = {t:'tên điểm (để đối chiếu)', fig:[{html,cap}], ex:[ví dụ thêm]} · GXP[tiếng] = lộ trình 12 tuần */
window.GXT={zh:{},jp:{},ko:{}};window.GXP={};
function gxF(m,i,g){const x=GXT[m]&&GXT[m][i];if(!x||x.t!==g.t||!x.fig)return'';return x.fig.map(f=>'<figure class="ga-fig gx-fig">'+f.html+(f.cap?'<figcaption>'+f.cap+'</figcaption>':'')+'</figure>').join('')}
function gxE(m,i,g){const x=GXT[m]&&GXT[m][i];return x&&x.t===g.t&&x.ex?g.ex.concat(x.ex):g.ex}

/* __X.zh / jp / ko: cửa để lộ trình, trang chính, tìm kiếm và cài đặt gọi vào từng thứ tiếng */
window.__X={};

/* phần khung giống nhau của 3 thứ tiếng */
const CJK={
  /* đầu bài luyện: thoát, tiến độ, số câu */
  top:Q=>'<div class="qtop"><button type="button" class="lk" id="q-quit">'+icon('back')+'Thoát</button><span class="bar"><i style="width:'+Q.i/Q.qs.length*100+'%"></i></span><span class="tnum">Câu '+(Q.i+1)+'/'+Q.qs.length+', đúng '+Q.score+'</span></div>',
  opts:q=>'<div class="opts">'+q.opts.map((o,k)=>'<button type="button" class="opt zopt" data-k="'+k+'"><i>'+'ABCDEF'[k]+'</i><span>'+o.html+'</span></button>').join('')+'</div>',
  verdict:ok=>'<p class="exp-h">'+icon(ok?'check':'x')+(ok?'Đúng rồi.':'Chưa đúng.')+'</p>',
  exp:(ok,body)=>'<div class="exp '+(ok?'ok':'no')+'">'+CJK.verdict(ok)+'<div class="exp-t">'+body+'</div></div><div class="qz-f"><button type="button" class="btn" id="q-next">Câu tiếp'+icon('next')+'</button></div>',
  /* kết quả một lượt: khung điểm, lời phê, danh sách câu sai có loa */
  result(Q,cheer,wrongHTML){
    const n=Q.qs.length,k=n-Q.score,t=k?'Nghe và đọc to lại '+(k>1?k+' câu':'câu')+' sai bên dưới, rồi làm lượt mới.':'Tăng số câu mỗi lượt hoặc chuyển sang dạng bài khác.';
    return '<div class="view"><div class="quiz"><div class="top"><h1>Kết quả</h1></div>'+gradeBox(Q.score,n,cheer,t)+
      '<div class="row"><button type="button" class="btn" id="q-again">'+icon('refresh')+'Làm lượt mới</button><button type="button" class="btn gh" id="q-back">Chọn dạng bài khác</button></div>'+
      (Q.wrong.length?'<h2>Câu sai</h2><div class="wronglist">'+Q.wrong.map(wrongHTML).join('')+'</div>':'')+'</div></div>'},
  /* khung chữ cuộn được: vẽ lại mà vẫn đứng yên chỗ đang xem; lần đầu thì đưa chữ đang chọn vào giữa */
  keep:(root,sel)=>{const b=root.querySelector(sel);return b&&[b.scrollLeft,b.scrollTop]},
  restore(root,sel,at){const b=root.querySelector(sel);if(!b)return;if(at)[b.scrollLeft,b.scrollTop]=at;else into(b,b.querySelector('[aria-pressed="true"]'),1)},
  /* vừa trả lời xong: con trỏ về nút Câu tiếp, đưa lời giải vào tầm nhìn */
  show(root){const nx=root.querySelector('#q-next');nx.focus({preventScroll:true});settle(root.querySelector('.opts,#o-ans'),root.querySelector('#q-ex'))},
  /* nhãn phím tắt ở thẻ nhớ */
  keys:'<p class="mini fc-keys">Phím tắt: <kbd>Space</kbd> lật, <kbd>1</kbd> chưa nhớ, <kbd>2</kbd> nhớ rồi, <kbd>R</kbd> nghe lại</p>'};

/* chạm vào đâu trên thẻ cũng lật được */
document.addEventListener('click',e=>{const c=e.target.closest('.fc'),b=c&&!e.target.closest('button')&&c.querySelector('#f-flip');if(b)b.click()});

/* bài trắc nghiệm: phím 1–4 hoặc A–D chọn đáp án */
document.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey||e.target.closest('input,textarea,select,dialog,#game'))return;
  const j=/^[1-6]$/.test(e.key)?+e.key-1:/^[a-f]$/i.test(e.key)?'abcdef'.indexOf(e.key.toLowerCase()):-1;if(j<0)return;
  const o=$$('main>section.on .zopt:not(:disabled)')[j];if(o){e.preventDefault();o.click()}});

/* loa cho từ Trung, Nhật, Hàn đặt ngoài khu của thứ tiếng đó (trang chính, kết quả tìm kiếm) */
const sayCJK=(l,t)=>'<button type="button" class="say" data-cjk="'+l+'" data-t="'+esc(t)+'" aria-label="Nghe: '+esc(t)+'">'+icon('volume')+'</button>';
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-cjk]');if(!b)return;e.preventDefault();e.stopPropagation();
  $$('.speaking').forEach(x=>x.classList.remove('speaking'));b.classList.add('speaking');
  window.__X[b.dataset.cjk].speak(b.dataset.t).then(()=>b.classList.remove('speaking'))},true);

/* mỗi lần chọn là cả mục vẽ lại: trả con trỏ bàn phím về đúng nút vừa bấm */
document.addEventListener('click',e=>{
  const b=e.target.closest('button'),root=b&&b.closest('#zh-main,#jp-main,#ko-main');if(!root)return;
  const at=[...b.attributes].find(a=>/^data-(k|j|kj|c|d|n|i|m|s|mode)$/.test(a.name)),box=b.parentElement.closest('[id]');
  const sel=b.id?'#'+b.id:at?(box&&box!==root?'#'+box.id+' ':'')+'button['+at.name+'="'+CSS.escape(at.value)+'"]':'';
  if(sel)setTimeout(()=>{if(document.activeElement===document.body){const n=root.querySelector(sel);if(n)n.focus({preventScroll:true})}},0)},true);
