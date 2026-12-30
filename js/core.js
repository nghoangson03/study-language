/* ===== core.js · công cụ dùng chung: lưu trữ, biểu tượng, điều hướng, giọng đọc tiếng Anh, thông báo =====
   Nạp đầu tiên. Các file khác dùng: $, $$, LS, store, esc, norm, icon, beep, toast, ask, Say, LANGS, NAV, Nav. */

/* ---------- chọn phần tử, lưu trữ ---------- */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
/* store: khoá nguyên văn · LS: khoá có tiền tố i7_ (định dạng cũ, không đổi để giữ tiến độ đã lưu) */
const store={
  get:(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},
  set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const LS={get:(k,d)=>store.get('i7_'+k,d)??d,set:(k,v)=>store.set('i7_'+k,v)};
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* bỏ dấu để tìm kiếm: "ngữ pháp" → "ngu phap" */
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d');
/* chuỗi HTML → chữ thường */
const textOf=h=>{const t=document.createElement('template');t.innerHTML=h;return t.content.textContent.replace(/\s+/g,' ').trim()};
const icon=(n,c)=>'<svg class="i'+(c?' '+c:'')+'" aria-hidden="true"><use href="#i-'+n+'"/></svg>';
/* PHONE: màn hẹp như điện thoại · TOUCH: máy dùng ngón tay, không có chuột */
const PHONE=matchMedia('(max-width:719px)'),TOUCH=matchMedia('(hover:none)').matches;
/* đưa một phần tử vào tầm nhìn trong khung cuộn của riêng nó. Không dùng scrollIntoView vì Safari kéo luôn cả trang theo */
function into(box,el,mid){
  if(!box||!el)return;const a=box.getBoundingClientRect(),b=el.getBoundingClientRect(),y=b.top-a.top-(a.height-b.height)/2,x=b.left-a.left-(a.width-b.width)/2;
  if(mid||b.top<a.top+44||b.bottom>a.bottom-20)box.scrollTop+=y;if(mid||b.left<a.left||b.right>a.right)box.scrollLeft+=x}
const calm=matchMedia('(prefers-reduced-motion:reduce)');
/* sang câu khác khi trang còn đang trượt dở: dừng trượt, tới thẳng chỗ cần */
const jump=y=>scrollTo({top:Math.max(0,y),left:0,behavior:'instant'});
/* trả lời xong: trên điện thoại khung lời giải (.qz-s) dính ở đáy màn, kéo trang lên vừa đủ để vẫn thấy đáp án */
function settle(opts,sheet){
  if(!sheet)return;sheet.className='qz-s on '+($('.exp.no',sheet)?'no':'ok');
  if(!PHONE.matches){const nx=$('.qz-f .btn',sheet);if(nx)nx.scrollIntoView({block:'nearest'});return}
  if(!opts)return;const R=e=>e.getBoundingClientRect();sheet.style.animation='none';const end=R(sheet).top-10;sheet.style.animation='';const head=R($('#topbar')).bottom+8;let {top,bottom}=R(opts);
  /* nhiều đáp án quá thì chỉ cần thấy câu đã chọn và câu đúng */
  if(bottom-top>end-head){const k=$$('.ok,.right,.no,.wrong',opts).map(R);if(k.length){top=Math.min(...k.map(r=>r.top));bottom=Math.max(...k.map(r=>r.bottom))}}
  const dy=bottom>end?Math.min(bottom-end,top-head):top<head?top-head:0;
  if(Math.abs(dy)>1)scrollBy({top:dy,behavior:calm.matches?'auto':'smooth'})}
/* vuốt thẻ nhớ đã lật: sang phải là nhớ, sang trái là chưa nhớ. Vuốt dọc vẫn cuộn trang như thường */
function swipeCard(host,sel,rate){
  let c=null,x0=0,y0=0,dx=0,on=false;
  const put=(k,x,slow)=>{k.style.transition=slow?'transform .18s ease-out,opacity .18s':'none';k.style.transform=x?'translateX('+x+'px) rotate('+(x/28).toFixed(2)+'deg)':'';k.dataset.sw=x>70?'yes':x<-70?'no':''};
  host.addEventListener('pointerdown',e=>{const k=e.target.closest(sel);if(!k||e.pointerType==='mouse'||!e.isPrimary)return;c=k;x0=e.clientX;y0=e.clientY;dx=0;on=false});
  host.addEventListener('pointermove',e=>{if(!c||!e.isPrimary)return;dx=e.clientX-x0;
    if(!on){const dy=Math.abs(e.clientY-y0);if(Math.abs(dx)<8&&dy<8)return;if(dy>Math.abs(dx)){c=null;return}on=true;try{c.setPointerCapture(e.pointerId)}catch(x){}}
    put(c,dx)});
  const end=ok=>{const k=c;c=null;if(!k||!on)return;if(!ok||Math.abs(dx)<70){put(k,0,1);return}
    const good=dx>0;LS.set('swiped',LS.get('swiped',0)+1);k.classList.remove('flip');put(k,(good?1:-1)*innerWidth,1);k.style.opacity=0;setTimeout(()=>rate(good),150)};
  host.addEventListener('pointerup',()=>end(true));host.addEventListener('pointercancel',()=>end(false))}
/* lời nhắc vuốt thẻ: hiện vài lần đầu cho tới khi quen tay */
const swipeTip=()=>TOUCH&&LS.get('swiped',0)<4?'<span class="fl-tip">Vuốt trái: chưa nhớ. Vuốt phải: nhớ rồi</span>':'';
const shuffled=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};

function beep(n=2){try{const a=new (window.AudioContext||window.webkitAudioContext)();
  for(let i=0;i<n;i++){const o=a.createOscillator(),g=a.createGain();o.connect(g);g.connect(a.destination);
  o.frequency.value=880;g.gain.value=.12;o.start(a.currentTime+i*.35);o.stop(a.currentTime+i*.35+.22);}}catch(e){}}

/* ---------- thông báo nhỏ + hộp xác nhận (thay cho confirm()) ---------- */
let toastT=0;
/* mở dạng popover để luôn nổi trên hộp thoại đang mở (cài đặt, trò chơi) */
/* undo: hàm lấy lại thứ vừa xoá; có thì thông báo kèm nút Hoàn tác và ở lại lâu hơn */
function toast(msg,undo){const t=$('#toast');t.textContent=msg;t.classList.toggle('act',!!undo);clearTimeout(toastT);
  const hide=()=>{t.classList.remove('show');toastT=setTimeout(()=>{try{t.hidePopover()}catch(e){}},260)};
  if(undo){const b=document.createElement('button');b.type='button';b.textContent='Hoàn tác';b.onclick=()=>{clearTimeout(toastT);undo();hide()};t.appendChild(b)}
  try{if(t.matches(':popover-open'))t.hidePopover();t.showPopover()}catch(e){}
  requestAnimationFrame(()=>t.classList.add('show'));
  toastT=setTimeout(hide,undo?7000:2800)}
window.toast=toast;
/* ask({title,text,yes,danger}) → Promise<boolean> */
function ask(o){return new Promise(res=>{
  const d=document.createElement('dialog');d.className='ask';
  d.innerHTML='<form method="dialog"><h2>'+o.title+'</h2>'+(o.text?'<p>'+o.text+'</p>':'')+
    '<div class="row end"><button class="btn gh" value="">Thôi</button><button class="btn'+(o.danger?' danger':'')+'" value="1">'+o.yes+'</button></div></form>';
  document.body.appendChild(d);
  d.addEventListener('close',()=>{const ok=d.returnValue==='1';d.remove();res(ok)});
  d.addEventListener('click',e=>{if(e.target===d)d.close('')});
  d.showModal()})}

/* ---------- máy đọc dùng chung cho cả 4 thứ tiếng ----------
   Điện thoại khó hơn máy tính ở ba chỗ, nên mọi nơi cần đọc đều đi qua đây:
   - iPhone chỉ cho phát tiếng khi lệnh đọc nằm ngay trong cú chạm, nên khi máy đang rảnh phải gọi speak() liền, không chờ;
   - speak() ngay sau cancel() hay bị nuốt mất, nên chỉ cancel khi thật sự đang đọc và chờ 90ms rồi mới đọc câu mới;
   - Android có thể liệt kê giọng chưa tải về: chọn giọng đó thì im lặng. Không thấy bắt đầu đọc thì thử lại bằng giọng mặc định của máy. */
const Voice=(()=>{
  const S=window.speechSynthesis||null,T={en:'Anh',zh:'Trung',ja:'Nhật',ko:'Hàn'},told={};
  let cutAt=0,used=false,cur=null,rec=false;
  const code=v=>String(v.lang||'').replace('_','-');
  const list=re=>{try{return S.getVoices().filter(v=>re.test(code(v)))}catch(e){return[]}};
  const busy=()=>!!S&&(S.speaking||S.pending);
  const cancel=()=>{if(busy()){try{S.cancel()}catch(e){}cutAt=Date.now()}};
  /* 'playback' để iPhone vẫn phát khi gạt nút im lặng; lúc ghi âm phải đổi sang 'play-and-record' thì micro mới chạy */
  const mode=m=>{try{if(navigator.audioSession&&navigator.audioSession.type!==m)navigator.audioSession.type=m}catch(e){}};
  const mic=on=>{rec=!!on;mode(on?'play-and-record':'playback')};
  function stop(){const q=cur;cur=null;cancel();if(q)q()}
  /* đọc một câu; trả về true khi máy có đọc */
  function speak(text,o={}){
    text=String(text||'').trim();const lang=o.lang||'en-US',L=lang.slice(0,2);if(!text)return Promise.resolve(false);
    if(!S){if(!o.quiet)help(L);return Promise.resolve(false)}
    if(!rec)mode('playback');stop();used=true;const rate=o.rate||1;
    return new Promise(res=>{let done=false,dog=0,cap=0,no=0;
      const fin=ok=>{if(done)return;done=true;clearTimeout(dog);clearTimeout(cap);if(cur===quit)cur=null;res(ok)},quit=()=>fin(false);cur=quit;
      const go=()=>{if(done)return;const u=new SpeechSynthesisUtterance(text),my=++no,at=Date.now();let on=false;
        const v=my===1?o.voice:null;u.lang=v?code(v):lang;if(v)u.voice=v;u.rate=rate;if(o.pitch)u.pitch=o.pitch;
        const fail=()=>{if(done||my!==no)return;clearTimeout(dog);clearTimeout(cap);
          if(my===1){cancel();setTimeout(go,120)}else{cancel();fin(false);if(!o.quiet)help(L)}};
        u.onstart=()=>{on=true;clearTimeout(dog)};
        /* "đọc xong" tức thì mà chưa hề bắt đầu nghĩa là máy đã bỏ qua câu này */
        u.onend=()=>{if(my!==no)return;if(!on&&Date.now()-at<150&&text.length>1)fail();else fin(true)};
        u.onerror=e=>{if(my!==no)return;if(e.error==='interrupted'||e.error==='canceled')fin(false);
          else if(e.error==='not-allowed'){fin(false);if(!o.quiet)toast('Chạm lại nút loa một lần nữa để nghe.')}else fail()};
        window.__u=u; /* giữ tham chiếu: Chrome có thể xoá câu đang đọc */
        try{if(S.paused)S.resume();S.speak(u)}catch(e){fail();return}
        dog=setTimeout(fail,my===1?3500:5000);
        cap=setTimeout(()=>fin(on),Math.max(4000,text.length*(L==='en'?150:600)/rate+4000)+3000)};
      const wait=90-(Date.now()-cutAt);if(wait>0)setTimeout(go,wait);else go()})}
  /* ---- hướng dẫn khi không có tiếng ---- */
  const ua=navigator.userAgent,IOS=/iPad|iPhone|iPod/.test(ua)||(/Mac/.test(ua)&&navigator.maxTouchPoints>1),AND=/Android/i.test(ua),
    APP=/FBAN|FBAV|FB_IAB|Zalo|Instagram|Line\/|TikTok|musical_ly|; wv\)/i.test(ua);
  function help(L='en',force){const n=T[L]||'Anh';
    if(!force&&told[L]){toast('Máy chưa phát được giọng tiếng '+n+'. Xem cách bật trong Cài đặt.');return}
    told[L]=1;if($('dialog.voice-help'))return;const li=[];
    if(APP||!S)li.push('<b>Mở bằng '+(IOS?'Safari':'Chrome')+'.</b> Trang đang mở bên trong một ứng dụng khác (Zalo, Facebook…) hoặc trong trình duyệt không có giọng đọc. Bấm nút ba chấm rồi chọn “Mở bằng trình duyệt”.');
    if(IOS)li.push('<b>Tắt chế độ im lặng</b> bằng nút gạt ở cạnh trái máy hoặc biểu tượng chuông trong Trung tâm điều khiển.','<b>Tăng âm lượng</b> trong lúc máy đang đọc.',
      '<b>Tải giọng tiếng '+n+':</b> Cài đặt, Trợ năng, Nội dung được đọc (có máy ghi là Đọc và nói), Giọng nói, chọn tiếng '+n+'.');
    else if(AND)li.push('<b>Tăng âm lượng đa phương tiện</b>, không phải âm lượng chuông.','<b>Cài hoặc cập nhật</b> ứng dụng “Speech Recognition &amp; Synthesis” của Google trên CH Play.',
      '<b>Tải tiếng '+n+':</b> trong Cài đặt máy, tìm “Chuyển văn bản sang lời nói”, chọn công cụ của Google rồi tải dữ liệu giọng tiếng '+n+'.');
    else li.push('Mở trang bằng <b>Chrome</b> hoặc <b>Edge</b> và bật mạng: hai trình duyệt này có sẵn giọng đọc.','Trên Windows có thể thêm giọng ở Settings, Time &amp; language, Speech.');
    li.push('Đóng hẳn trang rồi mở lại sau khi chỉnh.');
    const d=document.createElement('dialog');d.className='ask voice-help';
    d.innerHTML='<form method="dialog"><h2>Chưa nghe được tiếng '+n+'?</h2><p>Trang dùng giọng đọc có sẵn của máy. Thử lần lượt:</p><ol>'+li.map(x=>'<li>'+x+'</li>').join('')+'</ol><div class="row end"><button class="btn">Đã hiểu</button></div></form>';
    document.body.appendChild(d);d.addEventListener('close',()=>d.remove());d.addEventListener('click',e=>{if(e.target===d)d.close()});d.showModal()}
  if(S){try{S.getVoices();const f=()=>document.dispatchEvent(new Event('voices'));if(S.addEventListener)S.addEventListener('voiceschanged',f);else S.onvoiceschanged=f}catch(e){}
    /* iPhone: cú chạm đầu tiên mở khoá tiếng, để về sau bài nghe tự chạy câu kế tiếp được */
    if(IOS)document.addEventListener('click',()=>{if(used||busy())return;used=true;try{const u=new SpeechSynthesisUtterance(' ');u.volume=0;S.speak(u)}catch(e){}},{once:true});
    addEventListener('pagehide',stop)}
  /* giữ màn hình sáng khi nghe bài dài: điện thoại tắt màn hình là ngừng đọc */
  let lock=null;const awake=async on=>{try{if(on){if(!lock)lock=await navigator.wakeLock.request('screen')}else if(lock){const x=lock;lock=null;await x.release()}}catch(e){lock=null}};
  return{speak,stop,list,busy,mic,help,awake,ios:IOS,ok:!!S}})();
window.Voice=Voice;

/* ---------- đọc tiếng Anh ---------- */
const Say=(()=>{
  let run=0;
  const voices=()=>Voice.list(/^en\b/i);
  const GOOD=/Google|Natural|Online|Aria|Jenny|Samantha|Daniel/i;
  function main(){const v=voices(),want=LS.get('envoice','');
    return v.find(x=>x.name===want)||v.find(x=>/en[-_]US/i.test(x.lang)&&GOOD.test(x.name))||v.find(x=>/en[-_](US|GB)/i.test(x.lang))||v[0]||null}
  const rate=()=>LS.get('enrate',.92);
  function stop(){run++;$$('.speaking').forEach(b=>b.classList.remove('speaking'));Voice.stop();if(window.Track&&Track.on)Track.stop()}
  /* đọc lần lượt nhiều lượt lời: [{t:'câu', who:0|1}] · who khác nhau thì đổi giọng (hoặc đổi cao độ nếu máy chỉ có 1 giọng) */
  async function lines(list,btn,o={}){
    /* câu đã thu sẵn thì phát bản thu, không có hoặc chưa tải được mới dùng giọng máy */
    if(list.length===1&&window.Track&&Track.find(list[0].t)){const on=btn&&btn.classList.contains('speaking');stop();Track.stop();if(on)return false;const me=run;if(btn)btn.classList.add('speaking');
      const r=await Track.word(list[0].t,o.rate||Math.min(1.1,rate()/.92));if(me===run&&btn)btn.classList.remove('speaking');if(r!==null||me!==run)return r===true}
    if(!Voice.ok){Voice.help('en',true);return false}
    const wasOn=btn&&btn.classList.contains('speaking');stop();if(wasOn)return false; /* bấm lần nữa = dừng */
    const me=run,a=main(),b=voices().find(v=>a&&v.name!==a.name&&/en[-_](US|GB)/i.test(v.lang)&&GOOD.test(v.name));
    let ok=true;if(btn)btn.classList.add('speaking');
    for(const l of list){if(me!==run)return false;
      if(!await Voice.speak(l.t,{lang:'en-US',voice:l.who&&b?b:a,rate:o.rate||rate(),pitch:l.who&&!b?1.35:0})){ok=false;break}}
    if(me===run&&btn)btn.classList.remove('speaking');return ok&&me===run}
  const say=(t,btn,o)=>lines([{t:String(t),who:0}],btn,o);
  return{say,lines,stop,voices,main,ok:true}})();
/* nút loa cho một câu tiếng Anh */
const sayBtn=(t,label)=>Say.ok?'<button type="button" class="say" data-en="'+esc(t)+'" aria-label="Nghe: '+esc(label||t)+'">'+icon('volume')+'</button>':'';
document.addEventListener('click',e=>{const b=e.target.closest('[data-en]');if(b){e.preventDefault();e.stopPropagation();Say.say(b.dataset.en,b)}},true);

/* ---------- 4 thứ tiếng và cây mục lục ----------
   Mỗi mục: [mã, biểu tượng, tên, mô tả ngắn] · mã 'game' mở trò chơi, 'hub' là trang chính của thứ tiếng đó */
const LANGS={
  en:{n:'Tiếng Anh',s:'Anh',g:'Aa',goal:'IELTS 7.0 trở lên'},
  zh:{n:'Tiếng Trung',s:'Trung',g:'中',goal:'HSK 3, giao tiếp công việc',attr:'zv',root:'zh-main',plan:'zh'},
  jp:{n:'Tiếng Nhật',s:'Nhật',g:'あ',goal:'JLPT N4, công việc IT',attr:'jv',root:'jp-main',plan:'jp'},
  ko:{n:'Tiếng Hàn',s:'Hàn',g:'한',goal:'TOPIK I và II, công việc',attr:'kv',root:'ko-main',plan:'ko'}};
/* 5 môn để chọn. IELTS và VSTEP cùng là tiếng Anh: chung ngữ pháp, từ vựng, phát âm, phòng bài tập, thẻ nhớ (địa chỉ #en/…);
   mục lục, lộ trình và trang chính thì riêng. Nav.home = môn đang học, Nav.lang = thứ tiếng (cả hai là 'en') */
const SUBJ={en:{n:'IELTS',s:'IELTS',g:'Aa',goal:'Band 7.0 trở lên'},vstep:{n:'VSTEP',s:'VSTEP',g:'B2',goal:'Bậc 3–5 (B1, B2, C1)'},zh:LANGS.zh,jp:LANGS.jp,ko:LANGS.ko};
const isEn=l=>l==='en'||l==='vstep',langOf=l=>l==='vstep'?'en':l;
const NAV={
en:[
 ['Bắt đầu',[['hub','home','Trang chính',''],['home','target','Mục tiêu & tính band','Hiểu đúng 7.0, bảng quy đổi điểm, máy tính band'],
  ['plan','route','Lộ trình 24 tuần','120 việc, bấm là mở đúng bài'],['daily','clock','Nhịp học mỗi ngày','Chia 120 phút hoặc 60 phút thế nào']]],
 ['Kỹ năng thi',[['lis','headphones','Listening','Cấu trúc đề, bẫy đổi ý, chính tả'],['rea','book','Reading','True/False/Not Given, headings, chia giờ'],
  ['wt1','chart','Writing Task 1','Mô tả biểu đồ, bộ xương 4 đoạn'],['wt2','pen','Writing Task 2','5 dạng đề, bài mẫu, vở viết có đồng hồ'],
  ['spk','mic','Speaking','Câu hỏi 3 phần, cue card, máy ghi âm'],['pro','volume','Phát âm','Âm cuối, phụ âm kép, nhịp câu']]],
 ['Ngữ pháp & từ vựng',[['ngp','abc','Ngữ pháp A–Z','39 bài từ gốc, mỗi bài 6 câu kiểm tra'],['gra','spell','Ngữ pháp cho band 7','4 lỗi mất điểm, 5 cấu trúc nên dùng'],
  ['voc','library','Từ vựng & collocation','Cụm từ theo chủ đề, kho paraphrase']]],
 ['Luyện tập',[['drill','clipboard','Phòng bài tập','Bộ câu hỏi theo kỹ năng, có giải thích'],['lib','bookmark','Bài đọc và nghe','Bài ngắn có giọng đọc, từ mới và câu hỏi'],
  ['flash','layers','Thẻ nhớ','Cụm từ theo chủ đề, có giọng đọc'],['game','flame','Trò chơi Chuỗi từ','Gõ đúng để giữ chuỗi']]],
 ['Thi thử & theo dõi',[['test','timer','Đề thi IELTS','4 đề đủ 4 kỹ năng: luyện từng phần hoặc thi bấm giờ'],
  ['track','trend','Điểm thi thử & sổ lỗi','Biểu đồ band, thống kê loại lỗi'],['tools','calc','Đồng hồ & công cụ','Đếm giờ thi, checklist ngày thi']]]],
vstep:[
 ['Bắt đầu',[['hub','home','Trang chính',''],['vs','flag','Đề thi & tính điểm','Cấu trúc đề, điểm nào ra B1, B2, C1'],
  ['vsplan','route','Lộ trình 4 tuần','Bấm là mở đúng bài'],['vstest','timer','Đề VSTEP','4 đề đủ 4 kỹ năng: ôn từng câu hoặc thi thử bấm giờ']]],
 ['4 kỹ năng',[['vslis','headphones','VSTEP Nghe','3 phần, 4 cái bẫy, quy trình nghe một lần'],['vsrea','book','VSTEP Đọc','8 dạng câu hỏi, chia 60 phút cho 4 bài'],
  ['vswri','pen','VSTEP Viết','Thư và bài luận, bài mẫu, vở viết bấm giờ'],['vsspk','mic','VSTEP Nói','Khung nói 3 phần, đề ngẫu nhiên, ghi âm']]],
 ['Nền tảng tiếng Anh',[['ngp','abc','Ngữ pháp A–Z','39 bài từ gốc, mỗi bài 6 câu kiểm tra'],['voc','library','Từ vựng & collocation','Cụm từ theo chủ đề, kho paraphrase'],
  ['pro','volume','Phát âm','Âm cuối, phụ âm kép, nhịp câu']]],
 ['Luyện tập',[['drill','clipboard','Phòng bài tập','Bộ câu hỏi VSTEP và ngữ pháp, có giải thích'],['lib','bookmark','Bài đọc và nghe','Bài ngắn có giọng đọc, từ mới và câu hỏi'],['flash','layers','Thẻ nhớ','Cụm từ theo chủ đề, có giọng đọc'],
  ['game','flame','Trò chơi Chuỗi từ','Gõ đúng để giữ chuỗi'],['tools','calc','Đồng hồ & công cụ','Đếm giờ thi, checklist ngày thi']]]],
zh:[
 ['Bắt đầu',[['hub','home','Trang chính',''],['tongquan','target','Cần học những gì','Các kỹ năng, các cấp HSK, cách tự học'],['lotrinh','route','Lộ trình 12 tuần','Bấm là mở đúng bài']]],
 ['Nền tảng',[['phatam','volume','Phát âm & pinyin','4 thanh, thanh mẫu, vận mẫu, biến điệu'],['chuhan','brush','Chữ Hán & bộ thủ','Xem thứ tự nét, tập tô, bộ thủ']]],
 ['Kiến thức',[['tuvung','library','Từ vựng HSK','HSK 1–2, công việc, xuất nhập khẩu'],['nguphap','abc','Ngữ pháp','Mỗi điểm có ví dụ nghe được và bài tập'],['hoithoai','chat','Hội thoại','Nghe cả bài, nói nhại theo']]],
 ['Luyện tập',[['luyentap','clipboard','Luyện tập','Nghe, chọn nghĩa, thanh điệu, xếp câu'],['the','layers','Thẻ nhớ','Theo bộ, mỗi nhóm 25 thẻ'],['game','flame','Trò chơi Chuỗi từ','Gõ đúng để giữ chuỗi']]]],
jp:[
 ['Bắt đầu',[['hub','home','Trang chính',''],['tongquan','target','Cần học những gì','Các kỹ năng, các cấp JLPT, cách tự học'],['lotrinh','route','Lộ trình 12 tuần','Bấm là mở đúng bài']]],
 ['Nền tảng',[['kana','grid','Hiragana & Katakana','Nghe, xem cách viết, tập tô'],['phatam','volume','Phát âm','Nhịp, trường âm, âm ngắt, cao độ'],['kanji','brush','Kanji N5','Hán Việt, On/Kun, thứ tự nét']]],
 ['Kiến thức',[['tuvung','library','Từ vựng','N5, công việc IT, xuất nhập khẩu'],['nguphap','abc','Ngữ pháp','28 điểm N5 có ví dụ và bài tập'],['hoithoai','chat','Hội thoại','8 tình huống, nói nhại theo']]],
 ['Luyện tập',[['luyentap','clipboard','Luyện tập','Kana, kanji, nghe, trợ từ, xếp câu'],['the','layers','Thẻ nhớ','Theo bộ, mỗi nhóm 25 thẻ'],['game','flame','Trò chơi Chuỗi từ','Gõ đúng để giữ chuỗi']]]],
ko:[
 ['Bắt đầu',[['hub','home','Trang chính',''],['tongquan','target','Cần học những gì','Các kỹ năng, các cấp TOPIK, cách tự học'],['lotrinh','route','Lộ trình 12 tuần','Bấm là mở đúng bài']]],
 ['Nền tảng',[['hangul','grid','Bảng chữ Hangul','Nghe, tập tô, tự ghép âm tiết'],['phatam','volume','Phát âm & biến âm','3 loại phụ âm, quy tắc nối âm']]],
 ['Kiến thức',[['tuvung','library','Từ vựng','TOPIK I, công việc IT, xuất nhập khẩu'],['nguphap','abc','Ngữ pháp','Mỗi điểm có ví dụ nghe được và bài tập'],['hoithoai','chat','Hội thoại','Nghe cả bài, nói nhại theo']]],
 ['Luyện tập',[['luyentap','clipboard','Luyện tập','Hangul, nghe, tiểu từ, xếp câu'],['the','layers','Thẻ nhớ','Theo bộ, mỗi nhóm 25 thẻ'],['game','flame','Trò chơi Chuỗi từ','Gõ đúng để giữ chuỗi']]]]};

/* tem của từng mục (img/tem-*.webp) · trang đề thi của từng môn */
const TEM={home:'en-gioi',plan:'lotrinh',daily:'h-hen',lis:'nghe',rea:'doc',wt1:'h-hop',wt2:'viet',spk:'noi',pro:'phatam',ngp:'nguphap',gra:'en-tim',voc:'tuvung',drill:'baitap',lib:'truyen',flash:'the',game:'tro',test:'thi',track:'sodiem',tools:'congcu',
 vs:'en-gioi',vsplan:'lotrinh',vstest:'thi',vslis:'nghe',vsrea:'doc',vswri:'viet',vsspk:'noi',
 tongquan:'en-gioi',lotrinh:'lotrinh',phatam:'phatam',chuhan:'tapviet',kana:'bangchu',kanji:'tapviet',hangul:'bangchu',tuvung:'tuvung',nguphap:'nguphap',hoithoai:'hoithoai',doc:'truyen',luyentap:'baitap',the:'the',thithu:'thi'};
const testPage=l=>l==='vstep'?'en/vstest':l==='en'?'en/test':l+'/luyentap';

/* dựng mục lục bên trái. Các file sau tìm nút bằng .nb[data-t] / [data-zv] / [data-jv] / [data-kv] */
const navGrp=g=>'<div class="navgrp">'+g+'</div>';
const navBtn=(l,[id,ic,name])=>{
    if(id==='game')return '<button type="button" class="nbx" data-game="'+l+'">'+icon(ic)+'<span>'+name+'</span></button>';
    const at=id==='hub'?'data-t="hub" data-hub="'+l+'"':isEn(l)?'data-t="'+id+'"':'data-t="'+l+'" data-'+LANGS[l].attr+'="'+id+'"';
    return '<button type="button" class="nb" '+at+'>'+icon(ic)+'<span>'+name+'</span></button>'};
$('#navlist').innerHTML=Object.keys(LANGS).map(l=>'<div class="navset" data-l="'+l+'">'+(l==='en'?'':NAV[l].map(([g,xs])=>navGrp(g)+xs.map(x=>navBtn(l,x)).join('')).join(''))+'</div>').join('')+'<div id="navrest" hidden></div>';
/* tiếng Anh: mỗi nút chỉ tạo một lần rồi xếp lại theo môn đang học, nên sự kiện đã gắn vào nút vẫn còn */
const enNav=(()=>{
  const key=(l,id)=>id==='hub'?'hub-'+l:id,html={};['en','vstep'].forEach(l=>NAV[l].forEach(([,xs])=>xs.forEach(x=>{html[key(l,x[0])]=html[key(l,x[0])]||navBtn(l,x)})));
  const rest=$('#navrest'),box=$('.navset[data-l="en"]'),node={};rest.innerHTML=Object.values(html).join('');Object.keys(html).forEach((k,i)=>{node[k]=rest.children[i]});
  let now='';
  return t=>{if(now===t)return;now=t;rest.append(...Object.values(node));box.textContent='';
    NAV[t].forEach(([g,xs])=>{box.insertAdjacentHTML('beforeend',navGrp(g));box.append(...xs.map(x=>node[key(t,x[0])]))})}})();

/* ---------- điều hướng ----------
   Mở mục = bấm nút .nb tương ứng. Mỗi mục có địa chỉ riêng (#en/lis, #zh/tuvung, #en/ngp/articles…) nên nút Back
   của trình duyệt và điện thoại quay lại đúng mục và đúng chỗ đang đọc. */
const Nav=(()=>{
  let quiet=false,cur='',from='',track=LS.get('entrack','en')==='vstep'?'vstep':'en';const subs={};enNav(track);
  /* một mục tiếng Anh thuộc môn nào: có ở môn đang học thì giữ nguyên, không thì sang môn kia */
  const has=(t,v)=>NAV[t].some(([,xs])=>xs.some(x=>x[0]===v)),subj=v=>!v||has(track,v)?track:track==='en'?'vstep':'en';
  const routeOf=b=>b.dataset.hub?b.dataset.hub:b.dataset.zv?'zh/'+b.dataset.zv:b.dataset.jv?'jp/'+b.dataset.jv:b.dataset.kv?'ko/'+b.dataset.kv:'en/'+b.dataset.t;
  function btn(r){const [l,v]=String(r).split('/');if(!SUBJ[l]||(v&&!/^[a-z0-9]+$/.test(v)))return null;
    return !v?$('.nb[data-hub="'+l+'"]'):isEn(l)?$('.nb[data-t="'+v+'"]:not([data-zv],[data-jv],[data-kv])'):$('.nb[data-'+LANGS[l].attr+'="'+v+'"]')}
  function push(r){cur=r;if(quiet)return;
    try{const h='#'+r;if(location.hash===h)return;history.pushState({y:0},'',h)}catch(e){}}
  const keepY=()=>{const y=Math.round(scrollY);if(quiet||(history.state&&history.state.y===y))return;try{history.replaceState({y},'',location.href)}catch(e){}};
  function show(b){
    keepY();from=cur;const r=routeOf(b),[h,v]=r.split('/'),l=langOf(h);
    if(l==='en'){track=v?subj(v):h;LS.set('entrack',track);enNav(track)}
    const home=l==='en'?track:l;
    $$('.nb.on').forEach(x=>{x.classList.remove('on');x.removeAttribute('aria-current')});b.classList.add('on');b.setAttribute('aria-current','page');
    $$('main>section.on').forEach(s=>s.classList.remove('on'));
    const t=$('#s-'+b.dataset.t);if(t)t.classList.add('on');
    document.body.dataset.lang=l;document.body.dataset.home=document.documentElement.dataset.home=home;document.body.classList.remove('navopen','down');
    LS.set('tab',b.dataset.t);LS.set('lang',home);if(l==='en'&&!b.dataset.hub)store.set('hn_entab',b.dataset.t);
    push(r);scrollTo({top:0});
    /* báo cho phần khác sau khi mục đã vẽ xong nội dung */
    setTimeout(()=>document.dispatchEvent(new CustomEvent('nav',{detail:{route:cur,lang:l,home,btn:b}})),0)}
  $$('.nb').forEach(b=>b.onclick=()=>show(b));
  /* mở theo địa chỉ, kể cả mục con */
  function open(r,o={}){const b=btn(r);if(!b)return false;const sub=r.split('/').slice(2).join('/'),v=r.split('/')[1];
    quiet=!!o.quiet;b.click();if(sub&&subs[v]){let x=sub;try{x=decodeURIComponent(sub)}catch(e){}subs[v](x);push(r)}quiet=false;return true}
  /* mục con đang mở (bài ngữ pháp, bộ bài tập): ghi thêm vào địa chỉ */
  function sub(v,s){const r='en/'+v+(s?'/'+encodeURIComponent(s):'');if(r!==cur){if(!quiet)keepY();push(r)}document.dispatchEvent(new Event('redraw'))}
  addEventListener('popstate',e=>{const y=(e.state&&e.state.y)||0;open(location.hash.slice(1)||LS.get('lang','en'),{quiet:true});setTimeout(()=>scrollTo(0,y),0)});
  /* điện thoại hay tải lại trang khi vừa chuyển qua ứng dụng khác: nhớ chỗ đang đọc để mở lại đúng chỗ */
  const AT='i7_at',stay=()=>{try{sessionStorage.setItem(AT,JSON.stringify([cur,Math.round(scrollY)]))}catch(e){}};
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stay()});addEventListener('pagehide',stay);
  function start(){try{history.scrollRestoration='manual'}catch(e){}
    const h=location.hash.slice(1);if(h&&btn(h)){let y=0;try{const a=JSON.parse(sessionStorage.getItem(AT));if(a&&a[0]===h)y=a[1]}catch(e){}
      open(h,{quiet:true});if(y)setTimeout(()=>scrollTo(0,y),0);return}
    const t=LS.get('tab','');const l=LS.get('lang',['zh','jp','ko'].includes(t)?t:'en');
    try{history.replaceState({y:0},'','#'+l)}catch(e){}open(l,{quiet:true})}
  const item=r=>{const [l,v]=r.split('/');for(const [,xs] of NAV[v&&isEn(l)?subj(v):l]||[])for(const x of xs)if(x[0]===(v||'hub'))return x;return null};
  return{open,sub,subs,subj,start,btn,routeOf,item,get route(){return cur},/* địa chỉ ngay trước lần bấm này */get from(){return from},get lang(){return langOf(cur.split('/')[0]||'en')},get home(){const l=this.lang;return l==='en'?track:l}}})();

/* lối tắt trong bài: data-go="mục tiếng Anh" · data-ga="bài ngữ pháp" · data-route="địa chỉ bất kỳ" · data-game="thứ tiếng" */
document.addEventListener('click',e=>{
  const a=e.target.closest('[data-go],[data-ga],[data-route],[data-game]');if(!a||(a.dataset.go&&a.closest('#s-zh,#s-jp,#s-ko')))return;e.preventDefault();
  if(a.dataset.game){document.body.classList.remove('navopen');window.gameOpen(a.dataset.game);return}
  if(a.dataset.ga){window.gaOpen(a.dataset.ga);return}
  Nav.open(a.dataset.route||'en/'+a.dataset.go)});

/* cuộn tới một chỗ trong bài rồi nháy sáng chỗ đó */
function reveal(el){
  if(!el)return;for(let p=el;p;p=p.parentElement)if(p.tagName==='DETAILS')p.open=true;
  requestAnimationFrame(()=>{el.scrollIntoView({block:'start'});el.classList.remove('flash-at');void el.offsetWidth;el.classList.add('flash-at');
    setTimeout(()=>el.classList.remove('flash-at'),2400)})}
/* tìm tiêu đề / mục gập / dòng bảng chứa một đoạn chữ */
function findText(sec,txt,sels=['h1,h2,h3,h4','details>summary','tr','b,strong']){
  const n=txt.toLowerCase();if(!sec)return null;
  for(const s of sels){const el=$$(s,sec).find(e=>e.textContent.replace(/\s+/g,' ').toLowerCase().includes(n));if(el)return el}return null}

/* bảng ≥3 cột trên điện thoại. Vừa màn (mỗi ô nhiều nhất 2 dòng) thì giữ dạng bảng; không vừa thì mỗi hàng thành một khối,
   nhãn cột lấy từ hàng tiêu đề, các cột ngắn liền nhau đứng chung một hàng. Tính theo số chữ vì bảng có thể đang ẩn. */
function tableFits(rows,n){
  const min=Array(n).fill(0),max=Array(n).fill(0);
  rows.forEach((r,k)=>[...r.cells].forEach((c,i)=>{const s=c.textContent.trim();min[i]=Math.max(min[i],...s.split(/\s+/).map(w=>w.length));if(k)max[i]=Math.max(max[i],s.length)}));
  const free=46-2*(n-1)-min.reduce((a,b)=>a+b,0);if(free<0)return false;
  const want=max.map((x,i)=>Math.max(0,x-min[i])),sum=want.reduce((a,b)=>a+b,0)||1;
  return max.every((x,i)=>x<=2*(min[i]+free*want[i]/sum))}
function stackTables(scope){
  $$('table:not(.stk,.fit,.pair)',scope).forEach(tb=>{
    if(tb.querySelector('[rowspan],[colspan],input,select,textarea')||tb.closest('#s-zh,#s-jp,#s-ko')&&!tb.closest('.levels'))return;
    const rows=[...tb.rows];if(rows.length<2)return;
    const hd=rows[0];if(hd.querySelector('td')||!hd.querySelector('th'))return;
    const labels=[...hd.cells].map(c=>c.textContent.trim()),n=labels.length;if(n<3)return;
    if(!tb.id&&tableFits(rows,n)){tb.classList.add('fit');return}
    /* tiêu đề lặp lại thành từng cặp (Trực tiếp, Tường thuật, Trực tiếp, Tường thuật): mỗi cặp một hàng */
    if(n===4&&labels[0]===labels[2]&&labels[1]===labels[3]){tb.classList.add('pair');return}
    const len=labels.map((l,i)=>Math.max(l.length*.8,...rows.slice(1).map(r=>r.cells[i]?r.cells[i].textContent.trim().length:0))),short=i=>i>0&&i<n&&len[i]<=14,run=labels.map((l,i)=>short(i)&&(short(i-1)||short(i+1)));
    rows.slice(1).forEach(r=>[...r.cells].forEach((c,i)=>{if(labels[i])c.setAttribute('data-l',labels[i]);if(run[i])c.classList.add('fl');
      if(i===0&&labels[0]&&c.textContent.trim().length<=3)c.classList.add('k1');
      const sp=document.createElement('span');sp.className='cv';while(c.firstChild)sp.appendChild(c.firstChild);c.appendChild(sp)}));
    rows.forEach(r=>[...r.cells].forEach(c=>{if(c.textContent.trim().length<10)c.classList.add('nw')}));
    hd.classList.add('hd');tb.classList.add('stk')})}
window.uiStack=stackTables;

/* tải dữ liệu nặng khi cần (nét chữ). Dùng thẻ <script> nên mở bằng file:// vẫn chạy */
const loadOnce=(()=>{const m={};return src=>m[src]||(m[src]=new Promise((ok,no)=>{const s=document.createElement('script'),v=(window.VER||{})[src];s.src=src+(v?'?v='+v:'');s.onload=ok;
  s.onerror=()=>{delete m[src];s.remove();no(new Error('Không tải được '+src))};document.head.appendChild(s)}))})();
window.loadOnce=loadOnce;
