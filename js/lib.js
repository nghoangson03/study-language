/* ===== lib.js · bài đọc và nghe thêm =====
   Mỗi bài: nghe và đọc, câu hỏi, từ mới, chép câu, nói. Nội dung ở data/lib-en1.js, lib-en2.js, chỉ tải khi mở bài.
   Nhớ trong máy (i7_lib): {mã bài: {v: thẻ đang mở, c/n: số câu đúng, d: % chép đúng, h: 1 là đang ẩn chữ}} */
window.LIB=window.LIB||{};
const Lib=(()=>{
  const root=$('#libRoom'),LV=['','Dễ','Vừa','Khó'],CEFR=['','B1','B2','C1'];
  /* [mã, mức, n: nghe | d: đọc, tem, tên tiếng Anh, tên tiếng Việt, phút] */
  const IT=[
    ['phone',1,'n','v-congnghe','A week without my phone','Một tuần không điện thoại',2],['flat',1,'n','v-nhao','A room to rent','Đi xem phòng cho thuê',2],['breakfast',1,'d','v-doan','What the world eats for breakfast','Thế giới ăn sáng thế nào',2],
    ['back',1,'n','v-suckhoe','A bad back','Đi khám vì đau lưng',2],['books',1,'d','v-giaoduc','Books on the move','Thư viện trên lưng lừa',2],['kitchen',1,'n','v-giadinh','My grandmother’s kitchen','Căn bếp của bà',2],
    ['walk',2,'d','v-giaothong','The city that sent the cars away','Thành phố đuổi xe hơi đi',2],['fourday',2,'n','v-congviec','Four days a week','Làm việc bốn ngày một tuần',3],['forest',2,'d','v-moitruong','The forest that came back','Khu rừng quay trở lại',3],
    ['sleep',2,'d','v-khoahoc','What your brain does at night','Não làm gì ban đêm',3],['bins',2,'d','v-nhanuoc','The town with forty-five bins','Thị trấn có 45 thùng rác',3],['interview',2,'n','h-phongvan','A job interview','Phỏng vấn xin việc',3],
    ['sad',2,'d','v-nghethuat','Why sad songs make us feel better','Vì sao nhạc buồn làm ta dễ chịu',3],['memory',2,'n','en-gioi','How to remember almost anything','Nhớ được gần như mọi thứ',3],
    ['free',3,'d','v-truyenthong','The price of free','Cái giá của đồ miễn phí',3],['tongue',3,'d','v-vanhoa','The last speaker','Người cuối cùng nói một thứ tiếng',3],['meat',3,'d','h-an','Meat without animals','Thịt không cần giết mổ',3],
    ['multi',3,'n','h-dienthoai','You can’t do two things at once','Không ai làm được hai việc một lúc',3],['sky',3,'d','en-ba','Who owns the night sky?','Bầu trời đêm của ai',3],['tourist',3,'n','v-dulich','Loved to death','Du lịch và những nơi quá đông',3]];
  const by=Object.fromEntries(IT.map(x=>[x[0],x])),FILE=id=>IT.findIndex(x=>x[0]===id)<12?1:2,TID=id=>'lib-'+id;
  let S=LS.get('lib',{}),now='',X=null,ask0=0,kind=LS.get('libk',''),chep=null;
  /* cắt đoạn văn thành câu; tools/tieng.js dùng đúng cách cắt này để đánh mốc giờ */
  const cut=LIB.cut=s=>s.replace(/([.!?]["”’)]?)\s+(?=["“‘(]?[A-Z0-9])/g,'$1\n').split('\n');
  const st=id=>S[id]=S[id]||{},save=()=>{LS.set('lib',S);changed()},done=id=>!!(S[id]&&S[id].n);
  const who=p=>Array.isArray(p)?p:['',p],all=x=>x.t.flatMap(p=>{const [w,s]=who(p);return cut(s).map(c=>[w,c])});

  /* ---------- danh sách ---------- */
  const card=([id,lv,k,t,h,v,m])=>'<button type="button" class="lb-c" data-id="'+id+'"><span class="tem'+(done(id)?' ok':'')+'"><img src="img/tem-'+t+'.webp" alt="" width="300" height="300" loading="lazy" decoding="async"></span><span><b lang="en">'+h+'</b><i>'+v+'</i><small>'+icon(k==='n'?'headphones':'book')+(k==='n'?'Nghe':'Đọc')+', '+m+' phút'+(done(id)?'<em>đúng '+S[id].c+'/'+S[id].n+' câu</em>':S[id]?'<em class="w">đang học</em>':'')+'</small></span></button>';
  function home(){now='';X=null;S=LS.get('lib',{});const L=IT.filter(x=>!kind||x[2]===kind),n=IT.filter(x=>done(x[0])).length;
    root.innerHTML='<div class="top"><h1>Bài đọc và nghe</h1></div><p class="sub">'+IT.length+' bài có giọng đọc. Chạm vào từ nào hiện nghĩa từ đó, mỗi bài kèm câu hỏi, từ mới, phần chép câu và câu hỏi nói.'+(n?' Bạn đã xong '+n+' bài.':'')+'</p>'+
      '<div class="seg lb-k" role="group" aria-label="Lọc bài">'+[['','Tất cả'],['n','Bài nghe'],['d','Bài đọc']].map(([k,t])=>'<button type="button" data-kind="'+k+'" aria-pressed="'+(k===kind)+'">'+t+'</button>').join('')+'</div>'+
      [1,2,3].map(l=>'<h2>'+LV[l]+' <small class="lb-lv">'+CEFR[l]+', '+['','IELTS 4.5–5.5','IELTS 6.0–6.5','IELTS 7.0 trở lên'][l]+'</small></h2><div class="lb-l">'+L.filter(x=>x[1]===l).map(card).join('')+'</div>').join('')}

  /* ---------- một bài ---------- */
  const TAB=[['Bài','book'],['Câu hỏi','clipboard'],['Từ mới','library'],['Chép câu','pen'],['Nói','mic']];
  async function show(id){
    if(!by[id]){home();return}if(now===id&&X)return;const my=++ask0;now=id;X=null;chep=null;
    const [,lv,k,,h,v,m]=by[id];
    const head='<div class="crumb"><button type="button" class="lk" data-a="home">'+icon('back')+'Bài đọc và nghe</button></div><div class="top"><h1 lang="en">'+h+'</h1></div><p class="facts"><span>'+v+'</span><span>'+LV[lv]+', '+CEFR[lv]+'</span><span>'+m+' phút</span></p>';
    root.innerHTML=head+'<p class="ex-load">Đang mở bài…</p>';
    try{await Promise.all([loadOnce('data/lib-en'+FILE(id)+'.js'),Track.cues()])}catch(e){}
    if(my!==ask0||now!==id)return;X=(LIB.en||{})[id];
    if(!X){root.innerHTML=head+'<div class="note r">Chưa tải được bài này. Kiểm tra mạng rồi <button type="button" class="lk" data-a="retry">thử lại</button>.</div>';return}
    Track.reg(TID(id),{l:'en',n:h,seg:[all(X)]});const s=st(id);if(s.h==null&&k==='n')s.h=1;
    root.innerHTML=head+'<div class="seg lb-tabs" role="group" aria-label="Phần của bài">'+TAB.map(([t,i],j)=>'<button type="button" data-tab="'+j+'">'+t+'</button>').join('')+'</div><div class="lb-b"></div>';
    tab(s.v||0);document.dispatchEvent(new Event('redraw'))}
  function tab(j,top){const s=st(now),b=$('.lb-b',root);s.v=j;LS.set('lib',S);Track.stop();Say.stop();
    $$('[data-tab]',root).forEach(x=>x.setAttribute('aria-pressed',+x.dataset.tab===j));into($('.lb-tabs',root),$('[data-tab="'+j+'"]',root));
    [text,quiz,words,copy,talk][j](b);
    if(top){const t=$('.lb-tabs',root);scrollTo(0,Math.max(0,t.getBoundingClientRect().top+scrollY-$('#topbar').offsetHeight-12))}}
  const next=(j,t)=>'<p class="lb-n"><button type="button" class="btn" data-tab="'+j+'">'+t+icon('next')+'</button></p>';

  /* bài: nghe, đọc, chạm từ để tra */
  const rx=w=>new RegExp('(^|[^\\w])('+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')(?![\\w])','i');
  function text(b){const s=st(now),left=X.g.map(x=>x[0]);let k=0;
    const line=c=>{let h=c;left.forEach((w,i)=>{if(!w)return;const m=rx(w).exec(h);if(m&&!/<[^>]*$/.test(h.slice(0,m.index+m[1].length))){const a=m.index+m[1].length;h=h.slice(0,a)+'<span class="gl" data-gl="'+i+'">'+m[2]+'</span>'+h.slice(a+m[2].length);left[i]=''}});return '<span class="ln" data-id="'+TID(now)+'" data-g="0" data-i="'+(k++)+'">'+h+'</span>'};
    b.innerHTML='<div class="lb-bar">'+Track.bar(TID(now),0)+'<button type="button" class="btn gh sm" data-a="hide" aria-pressed="'+!!s.h+'">'+icon('eye')+'<span>'+(s.h?'Hiện chữ':'Ẩn chữ')+'</span></button></div>'+
      (s.h?'<div class="note lb-tip"><b>Nghe một lượt trước khi mở chữ.</b> Nghe xong thử nhớ lại ý chính, rồi mở chữ nghe lần hai.</div>':'')+
      '<div class="psg eng lb-t"'+(s.h?' hidden':'')+' lang="en" data-look="'+TID(now)+'">'+X.t.map(p=>{const [w,t]=who(p);return '<p>'+(w?'<b class="lb-w">'+w+':</b> ':'')+cut(t).map(line).join(' ')+'</p>'}).join('')+'</div>'+next(1,'Làm '+X.q.length+' câu hỏi')}

  /* câu hỏi: vị trí đáp án trộn cố định theo bài */
  function quiz(b){let r=0;for(const c of now)r=(r*31+c.charCodeAt(0))>>>0;const rnd=()=>(r=(r*1103515245+12345)>>>0)/4294967296;
    const items=X.q.map(([q,o,a,e])=>{const p=o.map((_,i)=>i);for(let i=p.length-1;i>0;i--){const j=rnd()*(i+1)|0;[p[i],p[j]]=[p[j],p[i]]}return{q:'<span lang="en">'+q+'</span>',o:p.map(i=>'<span lang="en">'+o[i]+'</span>'),a:p.indexOf(a),e}});
    b.innerHTML='<p class="mini">Quên chỗ nào cứ quay lại thẻ Bài để đọc, câu đang làm vẫn giữ nguyên.</p><div class="lb-q"></div>';
    Quiz.run($('.lb-q',b),{items,keep:TID(now),onDone:(ok,n)=>{const s=st(now);s.n=n;s.c=Math.max(ok,s.c||0);save();if(!$('.lb-n',b))b.insertAdjacentHTML('beforeend',next(2,'Học từ mới của bài'))}})}

  /* từ mới, kèm câu trong bài */
  function words(b){const T=all(X),ex=w=>(T.find(x=>rx(w).test(x[1]))||['',''])[1];
    b.innerHTML='<p>'+X.g.length+' cụm trong bài, câu mẫu lấy nguyên từ bài. Lưu vào thẻ nhớ để ôn sau.</p><div class="tw"><table class="voc stk0"><tr><th></th><th>Cụm từ</th><th>Nghĩa</th><th>Trong bài</th></tr>'+
      X.g.map(([w,vi])=>{const e=ex(w);return '<tr><td>'+sayBtn(w)+'</td><td class="eng"><b>'+esc(w)+'</b></td><td>'+vi+'</td><td class="eng ex">'+markIn(e,w)+' '+sayBtn(e,'câu này')+'</td></tr>'}).join('')+'</table></div>'+
      '<p class="row"><button type="button" class="btn gh" data-a="keep">'+icon('bookmark')+'<span></span></button><button type="button" class="btn" data-tab="3">Sang phần chép câu'+icon('next')+'</button></p>';kept()}
  const kept=()=>{const b=$('[data-a="keep"]',root);if(!b)return;const n=X.g.filter(x=>Mine.has(x[0])).length;b.disabled=n===X.g.length;$('span',b).textContent=n===X.g.length?'Đã lưu cả '+n+' cụm':'Lưu '+(X.g.length-n)+' cụm vào thẻ nhớ'};

  /* chép câu: nghe, gõ lại, so từng từ */
  const tok=s=>s.toLowerCase().replace(/[’‘]/g,"'").replace(/[^a-z0-9' -]/g,' ').replace(/-/g,' ').replace(/'/g,'').split(/\s+/).filter(Boolean);
  function pickLines(){const A=all(X).map((x,i)=>[x[1],i]).filter(([t])=>{const n=tok(t).length;return n>=5&&n<=13&&!/\d/.test(t)});if(A.length<=6)return A;return Array.from({length:6},(_,i)=>A[Math.floor((i+.5)*A.length/6)])}
  /* so hai câu theo từ: mỗi từ của câu gốc là đúng, gần đúng (sai chính tả) hoặc thiếu */
  function match(want,got){const n=want.length,m=got.length,d=Array.from({length:n+1},()=>Array(m+1).fill(0)),near=(a,b)=>a===b?1:a.length>3&&Math.abs(a.length-b.length)<2&&[...a].filter((c,i)=>c!==b[i]&&c!==b[i+1]&&c!==b[i-1]).length<2?.6:0;
    for(let i=1;i<=n;i++)for(let j=1;j<=m;j++)d[i][j]=Math.max(d[i-1][j],d[i][j-1],d[i-1][j-1]+near(want[i-1],got[j-1]));
    const r=want.map(()=>['no','']);let i=n,j=m;while(i&&j){const k=near(want[i-1],got[j-1]);if(k&&Math.abs(d[i][j]-d[i-1][j-1]-k)<1e-9){r[i-1]=[k===1?'ok':'near',got[j-1]];i--;j--}else if(d[i-1][j]>=d[i][j-1])i--;else j--}return r}
  function copy(b){chep=chep||{L:pickLines(),i:0,r:[]};const c=chep;
    if(c.i>=c.L.length){const p=Math.round(c.r.reduce((a,x)=>a+x,0)/c.r.length*100),s=st(now);s.d=Math.max(p,s.d||0);save();
      b.innerHTML=gradeBox(Math.round(p/10),10,'Đúng '+p+'% số từ.',p>=90?'Tai rất tốt. Thử một bài khó hơn.':p>=70?'Khá. Từ hay sót thường là từ ngắn: a, the, to, of, đuôi s và ed.':'Nghe lại cả bài một lượt, vừa nghe vừa nhìn chữ, rồi chép lại.')+'<p class="row"><button type="button" class="btn gh" data-a="again">'+icon('refresh')+'Chép lại</button><button type="button" class="btn" data-tab="4">Sang phần nói'+icon('next')+'</button></p>';return}
    b.innerHTML='<p class="mini">Nghe rồi gõ lại cả câu. Không cần dấu câu và chữ hoa.</p><div class="lb-d"><p class="lb-dn">Câu '+(c.i+1)+'/'+c.L.length+'</p><div class="row"><button type="button" class="btn" data-a="hear">'+icon('volume')+'Nghe câu này</button></div>'+
      '<form><textarea rows="2" lang="en" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="go" placeholder="Gõ câu bạn nghe được" aria-label="Câu bạn nghe được"></textarea><div class="row"><button class="btn">Kiểm tra</button><button type="button" class="lk" data-a="skip">Xem đáp án</button></div></form><div class="lb-r" aria-live="polite"></div></div>'}
  function check(){const c=chep,box=$('.lb-d',root),v=$('textarea',box).value,[t]=c.L[c.i],W=t.split(/\s+/),r=match(tok(t),tok(v)),ok=r.filter(x=>x[0]==='ok').length+r.filter(x=>x[0]==='near').length*.5;c.r[c.i]=ok/r.length;
    let k=0;const h=W.map(w=>{const n=tok(w).length,g=r.slice(k,k+n);k+=n;const cl=!n||g.every(x=>x[0]==='ok')?'':g.some(x=>x[0]==='no')?'no':'near';return cl?'<b class="'+cl+'">'+esc(w)+'</b>':esc(w)}).join(' ');
    const bad=r.some(x=>x[0]!=='ok');$('form',box).hidden=true;
    $('.lb-r',box).innerHTML='<div class="exp'+(bad?' no':'')+'"><p class="exp-h">'+icon(bad?'x':'check')+'<span>'+(bad?'Đúng '+Math.round(ok)+'/'+r.length+' từ':'Đúng cả câu')+'</span></p><div class="exp-t"><p class="lb-ok eng" lang="en">'+h+'</p>'+(bad&&v.trim()?'<p class="mini">Bạn gõ: '+esc(v.trim())+'</p>':'')+(r.some(x=>x[0]==='near')?'<p class="mini">Chữ màu vàng: nghe đúng nhưng sai chính tả.</p>':'')+'</div></div><p class="row"><button type="button" class="btn gh" data-a="hear">'+icon('volume')+'Nghe lại</button><button type="button" class="btn" data-a="nxt">'+(c.i<c.L.length-1?'Câu tiếp':'Xem kết quả')+icon('next')+'</button></p>';
    const nx=$('[data-a="nxt"]',box);if(!TOUCH)nx.focus({preventScroll:true});nx.scrollIntoView({block:'nearest'})}

  /* nói theo chủ đề của bài */
  function talk(b){const i=IT.findIndex(x=>x[0]===now),nx=IT.slice(i+1).concat(IT).find(x=>!done(x[0])&&x[0]!==now);
    b.innerHTML='<p>Nghe câu hỏi, trả lời 4–6 câu, ghi âm rồi nghe lại. Dùng được ít nhất hai cụm gợi ý là đạt.</p>'+X.s.map(([q,p])=>'<div class="ex-sq"><p class="ex-sqq" lang="en">'+sayBtn(q.replace(/\s*\(.*\)/,''))+'<b>'+q+'</b></p><ul class="lb-ph" lang="en">'+p.split(' · ').map(x=>'<li>'+x+'</li>').join('')+'</ul>'+Rec.btn+'</div>').join('')+
      (nx?'<p class="lb-n"><button type="button" class="btn" data-id="'+nx[0]+'">Bài tiếp: '+nx[5]+icon('next')+'</button></p>':'')}

  root.addEventListener('submit',e=>{e.preventDefault();check()});
  root.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&e.target.matches('.lb-d textarea')){e.preventDefault();check()}});
  root.addEventListener('click',e=>{const t=e.target,k=t.closest('[data-kind]'),id=t.closest('[data-id].lb-c,[data-id].btn'),tb=t.closest('[data-tab]'),g=t.closest('.gl'),a=t.closest('[data-a]');
    if(k){kind=k.dataset.kind;LS.set('libk',kind);home();$('[data-kind="'+kind+'"]',root).focus({preventScroll:true})}
    else if(id)Nav.open('en/lib/'+id.dataset.id);
    else if(tb)tab(+tb.dataset.tab,1);
    else if(a){const x=a.dataset.a,s=now&&st(now);
      if(x==='home')Nav.open('en/lib');else if(x==='retry'){const y=now;now='';show(y)}
      else if(x==='hide'){s.h=s.h?0:1;save();const pb=$('.trk',root),on=pb&&pb.classList.contains('on');const y=$('.lb-t',root),tip=$('.lb-tip',root);y.hidden=!!s.h;if(tip)tip.remove();$('span',a).textContent=s.h?'Hiện chữ':'Ẩn chữ';a.setAttribute('aria-pressed',!!s.h)}
      else if(x==='keep'){X.g.forEach(([w,vi])=>Mine.add(w,vi,(all(X).find(y=>rx(w).test(y[1]))||['',''])[1]));kept();toast('Đã lưu vào bộ “'+Mine.name+'” trong Thẻ nhớ.')}
      else if(x==='hear')Track.line(TID(now),0,chep.L[chep.i][1]);
      else if(x==='skip')check();else if(x==='nxt'){chep.i++;copy($('.lb-b',root));const q=$('.lb-d textarea',root);if(q){if(!TOUCH)q.focus();Track.line(TID(now),0,chep.L[chep.i][1])}}
      else if(x==='again'){chep=null;copy($('.lb-b',root))}}});
  Nav.subs.lib=show;$('.nb[data-t="lib"]').addEventListener('click',home);
  document.addEventListener('nav',()=>{if(now&&!/\/lib\//.test(Nav.route)){now='';ask0++}else if(/\/lib$/.test(Nav.route)&&!now)home()});
  home();
  return{stat:l=>l==='en'?{d:IT.filter(x=>done(x[0])).length,n:IT.length}:{d:0,n:0},name:id=>by[id]&&by[id][5],pic:id=>by[id]&&by[id][3],items:IT,gloss:i=>X&&X.g[i]}})();
window.Lib=Lib;
