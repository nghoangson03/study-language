/* ===== dict.js · chạm vào từ nào hiện nghĩa từ đó =====
   Dùng được ở mọi khung có data-look (bài đọc, đề đọc, lời thoại). Từ điển nhỏ ở data/dict-en.js, chỉ tải khi tra lần đầu.
   DICT[từ] = [phiên âm, nghĩa]. Từ lưu lại nằm trong bộ thẻ "Từ đã lưu" (Mine, js/en.js). */
const Dict=(()=>{
  let box=null,last=null;
  const IR=('was:be were:be been:be am:be is:be are:be being:be had:have has:have having:have did:do done:do does:do went:go gone:go made:make said:say saw:see seen:see took:take taken:take came:come got:get gotten:get gave:give given:give knew:know known:know thought:think told:tell found:find felt:feel left:leave kept:keep held:hold brought:bring bought:buy built:build began:begin begun:begin wrote:write written:write ran:run stood:stand lost:lose met:meet paid:pay spent:spend sent:send sold:sell taught:teach caught:catch fought:fight sought:seek grew:grow grown:grow drew:draw drawn:draw flew:fly flown:fly threw:throw thrown:throw blew:blow blown:blow broke:break broken:break chose:choose chosen:choose spoke:speak spoken:speak stole:steal stolen:steal woke:wake woken:wake wore:wear worn:wear tore:tear torn:tear bore:bear borne:bear froze:freeze frozen:freeze drove:drive driven:drive rode:ride ridden:ride rose:rise risen:rise ate:eat eaten:eat fell:fall fallen:fall forgot:forget forgotten:forget hid:hide hidden:hide bit:bite bitten:bite shook:shake shaken:shake sang:sing sung:sing sank:sink sunk:sink swam:swim swum:swim rang:ring rung:ring drank:drink drunk:drink led:lead read:read slept:sleep swept:sweep dealt:deal meant:mean lent:lend bent:bend burnt:burn learnt:learn dug:dig hung:hang stuck:stick struck:strike won:win shot:shoot lit:light sat:sit laid:lay lay:lie lain:lie lying:lie dying:die tying:tie understood:understand became:become overtook:overtake shone:shine wound:wind bound:bind ground:grind fed:feed bred:breed fled:flee sprang:spring swore:swear sworn:swear beaten:beat men:man women:woman children:child people:person feet:foot teeth:tooth mice:mouse geese:goose lives:life wives:wife knives:knife leaves:leaf shelves:shelf halves:half wolves:wolf thieves:thief better:good best:good worse:bad worst:bad further:far farther:far less:little least:little more:much most:much criteria:criterion phenomena:phenomenon data:data these:this those:that me:I him:he them:they us:we its:it dropped:drop').split(' ');
  const IRR=Object.fromEntries(IR.map(x=>x.split(':')));
  /* các dạng gốc có thể có của một từ, thử lần lượt */
  function forms(w){const o=[w],p=(re,...r)=>{if(re.test(w))r.forEach(x=>o.push(w.replace(re,x)))};if(IRR[w])o.push(IRR[w]);
    p(/'s$|s'$/,'');p(/ies$/,'y','ie');p(/(s|x|z|ch|sh|o)es$/,'$1');p(/s$/,'');p(/ied$/,'y','ie');p(/([^aeiou])\1ed$/,'$1');p(/ed$/,'','e');p(/([^aeiou])\1ing$/,'$1');p(/ing$/,'','e');p(/ier$/,'y');p(/iest$/,'y');p(/([^aeiou])\1(er|est)$/,'$1');p(/er$/,'','e');p(/est$/,'','e');p(/ily$/,'y');p(/ably$/,'able');p(/ibly$/,'ible');p(/ally$/,'al','');p(/ly$/,'','le');p(/ness$/,'');p(/iness$/,'y');return o}
  const NEG=/^(un|in|im|ir|dis|non-?)(?=[a-z]{4})/;
  function find(w){const D=window.DICT||{};w=w.toLowerCase().replace(/[’‘]/g,"'");
    for(const x of forms(w))if(D[x])return[x,...D[x]];
    if(/-/.test(w)){const p=w.split('-').map(x=>find(x)).filter(Boolean);if(p.length)return[w,'',p.map(x=>x[0]+': '+x[2]).join('; ')]}
    const m=NEG.exec(w);if(m){const r=find(w.slice(m[0].length));if(r)return[w,'','không '+r[2]]}return null}
  const load=()=>loadOnce('data/dict-en.js');
  /* từ nằm dưới ngón tay */
  function at(e){let n,i;if(document.caretPositionFromPoint){const p=document.caretPositionFromPoint(e.clientX,e.clientY);if(p){n=p.offsetNode;i=p.offset}}else if(document.caretRangeFromPoint){const r=document.caretRangeFromPoint(e.clientX,e.clientY);if(r){n=r.startContainer;i=r.startOffset}}
    if(!n||n.nodeType!==3)return null;const s=n.data,ok=c=>/[A-Za-zÀ-ỹ'’-]/.test(c||'');let a=i,b=i;while(a>0&&ok(s[a-1]))a--;while(b<s.length&&ok(s[b]))b++;
    while(a<b&&/['’-]/.test(s[a]))a++;while(b>a&&/['’-]/.test(s[b-1]))b--;if(a>=b)return null;const r=document.createRange();r.setStart(n,a);r.setEnd(n,b);
    const q=r.getBoundingClientRect();if(e.clientX<q.left-6||e.clientX>q.right+6||e.clientY<q.top-6||e.clientY>q.bottom+6)return null;return{w:s.slice(a,b),r}}
  function close(){if(box){box.remove();box=null;last=null}if(window.CSS&&CSS.highlights)CSS.highlights.delete('look')}
  /* câu chứa từ, để lưu làm ví dụ và để nghe */
  const sent=el=>{const l=el&&el.closest('.ln');return l?textOf(l.innerHTML):''};
  function sentAt(x){const p=x.r.startContainer.parentElement.closest('p,li,.qs');if(!p)return'';const l=sent(x.r.startContainer.parentElement);if(l)return l;const pre=document.createRange();pre.selectNodeContents(p);pre.setEnd(x.r.startContainer,x.r.startOffset);const n=pre.toString().length,t=p.textContent;let c=0;for(const s of LIB.cut(t)){c+=s.length+1;if(n<c)return s.trim()}return t.trim()}
  function pop(rect,h,on){close();box=document.createElement('div');box.className='look';box.setAttribute('role','dialog');box.setAttribute('aria-label','Nghĩa của từ');box.innerHTML=h;document.body.appendChild(box);
    const w=box.offsetWidth,H=box.offsetHeight,x=Math.max(12,Math.min(document.documentElement.clientWidth-w-12,rect.left+rect.width/2-w/2)),top=$('#topbar').getBoundingClientRect().bottom+6,low=innerHeight-(PHONE.matches?84:12);
    let y=rect.bottom+10;if(y+H>low&&rect.top-H-10>top)y=rect.top-H-10;box.style.left=x+'px';box.style.top=Math.max(top,Math.min(y,innerHeight-H-12))+'px';box.onclick=on}
  async function look(x,look,gl){
    const el=x.r.startContainer.parentElement,ln=el.closest('.ln'),ex=sentAt(x),rect=x.r.getBoundingClientRect();
    if(window.Highlight&&CSS.highlights)try{CSS.highlights.set('look',new Highlight(x.r))}catch(e){}
    if(!window.DICT){pop(rect,'<p class="mini">Đang mở từ điển…</p>',null);try{await load()}catch(e){}if(!box)return}
    const g=gl&&Lib.gloss(+gl.dataset.gl),f=find(x.w),w=g?g[0]:f?f[0]:x.w.toLowerCase(),vi=g?g[1]:f?f[2]:'',ipa=!g&&f?f[1]:'';
    pop(rect,'<p class="look-w"><b lang="en">'+esc(w)+'</b>'+(ipa?'<span>/'+esc(ipa)+'/</span>':'')+'</p><p class="look-v">'+(vi?esc(vi):'Từ này chưa có trong từ điển của trang.')+'</p>'+(g&&f&&f[0]!==w?'<p class="mini"><b lang="en">'+esc(f[0])+'</b>: '+esc(f[2])+'</p>':'')+
      '<div class="row"><button type="button" class="btn gh sm" data-l="say">'+icon('volume')+'Nghe</button>'+(ln&&ln.dataset.id?'<button type="button" class="btn gh sm" data-l="line">'+icon('play')+'Cả câu</button>':'')+(vi?'<button type="button" class="btn gh sm" data-l="keep"'+(Mine.has(w)?' disabled':'')+'>'+icon('bookmark')+(Mine.has(w)?'Đã lưu':'Lưu')+'</button>':'')+'</div>',
      e=>{const b=e.target.closest('[data-l]');if(!b)return;const k=b.dataset.l;if(k==='say'){Track.stop();Say.say(w)}else if(k==='line'){const d=ln.dataset;Track.line(d.id,+d.g,+d.i)}else{Mine.add(w,vi,ex);b.disabled=true;b.innerHTML=icon('bookmark')+'Đã lưu';toast('Đã lưu vào bộ “'+Mine.name+'” trong Thẻ nhớ.')}});last=x.w}
  document.addEventListener('click',e=>{
    if(box&&box.contains(e.target))return;const host=e.target.closest('[data-look]');if(!host||e.target.closest('button,a,input,select')||String(getSelection()).trim()){close();return}
    const x=at(e);if(!x||(box&&last===x.w)){close();return}look(x,host.dataset.look,e.target.closest('.gl'))});
  addEventListener('scroll',()=>{if(box)close()},{passive:true});document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});document.addEventListener('nav',close);
  return{find,load,close}})();
window.Dict=Dict;
