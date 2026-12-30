/* ===== track.js · bài nghe thu sẵn (đề nghe, bài đọc, hội thoại) =====
   Mỗi bài một tệp audio/<mã>.mp3. Mốc giờ nằm ở CUES[mã] = [tổng giây, [[đầu, cuối, [mốc từng câu], lúc báo phần], …], bản] (data/cues.js, do tools/tieng.py tạo).
   Tệp chưa tải được (mất mạng, mở bằng file://) thì đọc từng câu bằng giọng của máy. Nạp sau core.js. */
window.CUES=window.CUES||{};
const Track=(()=>{
  const a=new Audio();a.preload='none';a.preservesPitch=true;
  const RATES=[1,.9,.8,.7,1.15],REG={},clock=s=>(s/60|0)+':'+String(Math.floor(s%60)).padStart(2,'0');
  let now=null,t=0,run=0,rate=LS.get('trate',1);
  /* reg: lời của bài, để hiện chữ và để đọc bằng giọng máy khi không có tệp. {l:'en', n:'tên bài', seg:[[[người nói, câu],…],…]} */
  const reg=(id,o)=>{REG[id]=o},has=id=>!!CUES[id]&&!bad[id],bad={};
  const cues=()=>loadOnce('data/cues.js').catch(()=>{});
  function end(ok){clearInterval(t);t=0;const n=now;now=null;if(!a.paused)a.pause();if(n)n.res(ok)}
  /* phát từ giây from tới giây to; trả về true khi phát hết đoạn, false khi bị dừng, null khi không tải được tệp */
  function play(id,o={}){
    stop();const from=o.from||0,src='audio/'+id+'.mp3?v='+CUES[id][2];
    try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}
    if('mediaSession' in navigator)try{navigator.mediaSession.metadata=new MediaMetadata({title:o.title||(REG[id]||{}).n||'Bài nghe',artist:'Học Ngoại Ngữ',artwork:[{src:'img/icon-192.png',sizes:'192x192',type:'image/png'}]})}catch(e){}
    return new Promise(res=>{
      const me=now={id,res,to:o.to||1e9},seek=()=>{if(now===me&&Math.abs(a.currentTime-from)>.04)try{a.currentTime=from}catch(e){}};
      if(a.getAttribute('src')!==src){a.src=src;a.addEventListener('loadedmetadata',seek,{once:true})}else seek();
      a.playbackRate=o.rate||1;
      a.play().catch(e=>{if(now!==me)return;if(e&&e.name==='NotAllowedError'){end(false);toast('Chạm lại nút phát một lần nữa để nghe.')}else{bad[id]=1;end(null)}});
      t=setInterval(()=>{if(now!==me)return;const c=a.currentTime;if(a.readyState&&c>=from-.3&&o.tick)o.tick(c);if(c>=me.to-.03&&c>from)end(true)},60)})}
  a.addEventListener('ended',()=>end(true));
  a.addEventListener('pause',()=>{if(now&&!a.ended)end(false)}); /* cuộc gọi đến, rút tai nghe */
  function stop(){run++;end(false);Voice.stop();$$('.trk.on').forEach(x=>paint(x,false));$$('.ln.on').forEach(x=>x.classList.remove('on'))}
  /* ---- giọng máy, dùng khi không có tệp ---- */
  const CODE={en:'en-US',zh:'zh-CN',jp:'ja-JP',ko:'ko-KR'};
  function sayLine(l,x,who){return l==='en'?Say.lines([{t:x,who}]):window.__X[l].speak(x)}
  const whoOf=L=>{const w=[...new Set(L.map(x=>x[0]))];return x=>w.indexOf(x[0])%2};
  async function tts(id,seg,i0,one,on){const r=REG[id];if(!r)return false;const L=r.seg[seg],w=whoOf(L),me=++run;
    for(let i=i0;i<(one?i0+1:L.length);i++){on(i);if(!await sayLine(r.l,L[i][1],w(L[i]))||me!==run)return false}return true}

  /* ---- thanh nghe: phát, lùi 5 giây, kéo, đổi tốc độ ---- */
  function bar(id,seg=0){
    if(!has(id))return '<div class="trk no" data-id="'+id+'" data-g="'+seg+'"><button type="button" class="btn gh sm" data-trk="tts">'+icon('volume')+'<span>Nghe</span></button></div>';
    const [s,e]=CUES[id][1][seg];
    return '<div class="trk" data-id="'+id+'" data-g="'+seg+'" data-s="'+s+'" data-e="'+e+'" data-at="'+s+'"><button type="button" class="trk-p" data-trk="play" aria-label="Phát">'+icon('play')+'</button>'+
      '<button type="button" class="trk-b" data-trk="back" aria-label="Lùi 5 giây">'+icon('back')+'5s</button><input type="range" min="'+s+'" max="'+e+'" step=".1" value="'+s+'" aria-label="Kéo để nghe chỗ khác"><span class="trk-t">'+clock(e-s)+'</span>'+
      '<button type="button" class="trk-r" data-trk="rate" aria-label="Tốc độ đọc">'+String(rate).replace('.',',')+'×</button></div>'}
  const paint=(x,on)=>{x.classList.toggle('on',on);const b=$('.trk-p',x);if(b){b.innerHTML=icon(on?'pause':'play');b.setAttribute('aria-label',on?'Dừng':'Phát')}else{const s=$('[data-trk="tts"] span',x);if(s)s.textContent=on?'Dừng':'Nghe'}};
  const put=(x,c)=>{x.dataset.at=c;const r=$('input',x),s=+x.dataset.s,e=+x.dataset.e;r.value=c;r.style.setProperty('--p',(c-s)/(e-s)*100+'%');$('.trk-t',x).textContent=clock(Math.max(0,e-c))};
  /* lời thoại của đoạn: chạm câu nào nghe câu đó, đang phát tới đâu sáng tới đó */
  const lines=(id,seg)=>$$('.ln[data-id="'+id+'"][data-g="'+seg+'"]');
  /* bài dài: chữ chạy theo tiếng, trừ khi người học vừa tự cuộn */
  let hand=0;['wheel','touchmove'].forEach(k=>addEventListener(k,()=>hand=Date.now(),{passive:true}));
  const lit=(id,seg,i)=>lines(id,seg).forEach(x=>{const on=+x.dataset.i===i;x.classList.toggle('on',on);
    if(on&&x.closest('[data-look]')&&Date.now()-hand>4000){const r=x.getBoundingClientRect(),h=innerHeight;if(r.height&&(r.bottom>h*.78||r.top<h*.16))scrollBy({top:r.top-h*.34,behavior:calm.matches?'auto':'smooth'})}});
  const at=(id,seg,c)=>{const m=CUES[id][1][seg][2];let k=-1;m.forEach((s,i)=>{if(c>=s-.05)k=i});return k};
  async function start(x){
    const id=x.dataset.id,seg=+x.dataset.g;if(x.classList.contains('on')){stop();return}
    if(!has(id)){stop();paint(x,true);const ok=await tts(id,seg,0,false,i=>lit(id,seg,i));if(x.isConnected)paint(x,false);lit(id,seg,-1);return ok}
    const e=+x.dataset.e;let c=+x.dataset.at;if(c>=e-.3)c=+x.dataset.s;let last=-2;
    const p=play(id,{from:c,to:e,rate,tick:c=>{put(x,c);const k=at(id,seg,c);if(k!==last){last=k;lit(id,seg,k)}}});paint(x,true);Voice.awake(true);
    const ok=await p;if(x.isConnected){paint(x,false);if(ok)put(x,+x.dataset.s)}if(ok!==false||!now)Voice.awake(false);
    if(ok===null&&x.isConnected){const n=document.createElement('div');n.innerHTML=bar(id,seg);x.replaceWith(n.firstChild);toast('Chưa tải được bài thu sẵn, đang đọc bằng giọng của máy.');start($('.trk[data-id="'+id+'"][data-g="'+seg+'"]'))}
    if(ok)lit(id,seg,-1)}
  /* nghe đúng một câu */
  async function line(id,seg,i){
    if(!has(id)){stop();lit(id,seg,i);await tts(id,seg,i,true,()=>{});lit(id,seg,-1);return}
    const c=CUES[id][1][seg],p=play(id,{from:c[2][i],to:c[2][i+1]||c[1],rate});lit(id,seg,i);
    if(await p===null)return line(id,seg,i);if(!now)lit(id,seg,-1)}
  document.addEventListener('click',e=>{
    const b=e.target.closest('[data-trk]');
    if(b){const x=b.closest('.trk'),k=b.dataset.trk;
      if(k==='play'||k==='tts')start(x);
      else if(k==='back'){const c=Math.max(+x.dataset.s,+x.dataset.at-5);if(x.classList.contains('on')){try{a.currentTime=c}catch(z){}}put(x,c)}
      else if(k==='rate'){rate=RATES[(RATES.indexOf(rate)+1)%RATES.length];LS.set('trate',rate);$$('.trk-r').forEach(r=>r.textContent=String(rate).replace('.',',')+'×');if(now)a.playbackRate=rate}
      return}
    const l=e.target.closest('.ln[data-id]');if(l&&!l.closest('[data-look]')&&!e.target.closest('button,a')&&!String(getSelection()).trim()){const d=l.dataset;if(l.classList.contains('on')&&now){stop();return}line(d.id,+d.g,+d.i)}});
  document.addEventListener('input',e=>{const x=e.target.closest('.trk');if(!x)return;const c=+e.target.value;if(x.classList.contains('on'))try{a.currentTime=c}catch(z){}put(x,c)});
  /* lời của một đoạn. tr: hàm trả về phần chữ của từng câu */
  const script=(id,seg,L,tr)=>{const many=new Set(L.map(x=>x[0])).size>1;return L.map((x,i)=>'<p class="ln" data-id="'+id+'" data-g="'+seg+'" data-i="'+i+'">'+(many?'<b>'+esc(x[0])+':</b> ':'')+(tr?tr(x,i):x[1])+'</p>').join('')};
  /* câu lẻ đã thu sẵn (cụm từ, câu mẫu): SND[mã tệp] = 'mã câu mã câu …' (data/tieng-tu.js). word trả về true, false như play, null khi không có bản thu */
  let IDX=null;const ma=t=>{let h=5381;for(const c of t.toLowerCase().replace(/[’‘]/g,"'").trim())h=(h*33^c.codePointAt(0))>>>0;return h.toString(36)};
  const words=()=>Promise.all([cues(),loadOnce('data/tieng-tu.js')]).then(()=>{if(IDX)return;IDX=new Map();for(const id in SND)SND[id].split(' ').forEach((k,i)=>IDX.has(k)||IDX.set(k,[id,i]))}).catch(()=>{});
  const find=t=>{const x=IDX&&IDX.get(ma(String(t)));return x&&has(x[0])?x:null};
  function word(t,r){const x=find(t);if(!x)return Promise.resolve(null);const c=CUES[x[0]][1][0];return play(x[0],{from:c[2][x[1]],to:c[2][x[1]+1]||c[1],rate:r||1})}
  document.addEventListener('nav',stop);
  return{reg,has,play,stop,bar,line,script,cues,tts,at,words,find,word,get on(){return !!now},get time(){return a.currentTime}}})();
window.Track=Track;

/* ---------- ghi âm giọng mình: nút [data-rec] trong khung .recb, ghi xong nghe lại ngay tại chỗ. Bản ghi chỉ nằm trong trang ---------- */
const Rec=(()=>{
  let mr=null,st=null,box=null,t=0;
  async function open(){Say.stop();Track.stop();try{Voice.mic(true);st=await navigator.mediaDevices.getUserMedia({audio:true});return true}
    catch(e){Voice.mic(false);st=null;toast('Không dùng được micro. Hãy cho phép micro ở thanh địa chỉ rồi bấm lại.');return false}}
  const shut=()=>{if(st)st.getTracks().forEach(x=>x.stop());st=null;Voice.mic(false)};
  /* ghi một đoạn, trả về hàm dừng → Promise<địa chỉ bản ghi> */
  function take(){const ch=[];let m;try{m=new MediaRecorder(st)}catch(e){return null}m.ondataavailable=e=>ch.push(e.data);m.start();
    return()=>new Promise(r=>{m.onstop=()=>r(ch.length?URL.createObjectURL(new Blob(ch,{type:ch[0].type||'audio/webm'})):'');if(m.state==='inactive')r('');else m.stop()})}
  const btn='<span class="recb"><button type="button" class="btn gh sm" data-rec>'+icon('mic')+'<span>Ghi âm</span></button></span>';
  async function stop(){if(!mr)return;const f=mr,b=box;mr=box=null;clearInterval(t);const u=await f();shut();const x=$('[data-rec]',b);x.classList.remove('on');$('span',x).textContent='Ghi lại';
    if(u){let a=$('audio',b);if(!a){a=document.createElement('audio');a.controls=true;b.append(a)}a.src=u}}
  document.addEventListener('click',async e=>{const x=e.target.closest('[data-rec]');if(!x)return;const b=x.closest('.recb');
    if(mr){const same=box===b;await stop();if(same)return}
    if(!await open())return;mr=take();if(!mr){shut();return}box=b;x.classList.add('on');const t0=Date.now(),f=()=>{$('span',x).textContent='Dừng '+((Date.now()-t0)/60000|0)+':'+String(((Date.now()-t0)/1000|0)%60).padStart(2,'0')};f();t=setInterval(()=>{if(!x.isConnected)stop();else f()},500)});
  document.addEventListener('nav',stop);
  return{btn,open,shut,take,stop}})();
window.Rec=Rec;
