/* ===== plans.js · lộ trình của 4 thứ tiếng: mỗi việc có nút mở thẳng bài học hoặc bài tập =====
   Việc của tiếng Anh nằm ở PLAN (en-data.js), liên kết ở MAP dưới đây (khoá = 'tuần-việc', đếm từ 0).
   Việc của Trung · Nhật · Hàn nằm ở GXP.zh / jp / ko (data/figures-*.js): [{t:'Tuần 1 · …', x:[['việc', ['liên kết|nhãn', …]], …]}, …]

   Cú pháp liên kết, thêm '|Nhãn' ở cuối để tự đặt chữ trên nút:
   Tiếng Anh            'lis>Bẫy #2' mở mục lis, cuộn tới tiêu đề/dòng bảng chứa chữ đó
                        'g:articles' bài Ngữ pháp A–Z · 'd:dist' bộ bài tập · 'f:Environment' bộ thẻ nhớ (f:ALL = tất cả)
                        't:20' đồng hồ 20 phút · 'w:2' vở viết Task 2 · 's:drill' mở một mục
                        'r:lib/sleep' bài đọc và nghe · 'r:test/en1-lis' thi thử, thêm '-on' là luyện · 'r:vstest/1-rea' đề VSTEP
   Trung · Nhật · Hàn   v:mục · v:mục>chữ · g:i điểm ngữ pháp · gf:i bài tập của điểm đó · q:dạng[/bộ từ] luyện tập
                        dl:i hội thoại · c:bộ thẻ nhớ · w:bộ từ vựng · b:mục@bộ_chọn bấm hộ một nút */
const Plans=(()=>{
const MOCK='track>Sổ điểm mock test|Ghi điểm vào sổ';
const ERR='track>Sổ lỗi|Mở sổ lỗi';
const CLOCK='tools>Đồng hồ thi thật|Đồng hồ thi';
const MAP={
'0-0':['r:test/en1-lis','r:test/en1-rea','r:test/en1-wri','r:test/en1-spk',MOCK],
'0-1':['wt2>Bảng tiêu chí Task 2','wt1>Bảng tiêu chí Task 1','spk>Bảng tiêu chí Speaking'],
'0-2':['g:present','g:past','g:countable','g:articles'],
'0-3':['f:Education','voc>Education|20 cụm Education'],
'0-4':['r:lib/phone','r:lib/flat','r:lib/back','r:lib/kitchen'],
'1-0':['lis>Cấu trúc đề|Các dạng Part 1–4','d:lisnum','r:test/en1-lis-on'],
'1-1':['r:lib/phone','r:lib/flat','r:lib/back','r:lib/kitchen'],
'1-2':['lis>Bẫy #2|Chính tả & số nhiều','d:spell'],
'1-3':['rea>Quản lý thời gian|Đọc lướt, đọc quét','r:lib/breakfast','r:lib/books','r:lib/walk','d:para'],
'1-4':['f:Environment','voc>Environment|20 cụm Environment'],
'2-0':['wt1>Bộ xương 4 đoạn|Bộ xương 4 đoạn','wt1>Ngôn ngữ mô tả xu hướng|Ngôn ngữ xu hướng'],
'2-1':['wt1>Bài mẫu band 7.5|Bài mẫu line graph','w:1'],
'2-2':['wt1>Bộ xương 4 đoạn|Cách viết overview','d:t1'],
'2-3':['lis>Cấu trúc đề|Part 3–4 là gì','r:lib/fourday','r:lib/memory','d:dist'],
'2-4':['f:Technology','voc>Technology|20 cụm Technology'],
'3-0':['spk>Bộ câu hỏi Part 1|Câu hỏi Part 1','spk>Máy ghi âm|Máy ghi âm'],
'3-1':['pro>Vấn đề 1|Rơi âm cuối'],
'3-2':['wt1>Các loại đề khác|Pie, bar, table','w:1'],
'3-3':['r:test/en2-lis','r:test/en2-rea',MOCK],
'3-4':[ERR],
'4-0':['rea>Dạng 1|Quy trình TFNG','d:tfng','d:ynng'],
'4-1':['voc>Kho paraphrase|Kho paraphrase','d:para'],
'4-2':['lis>Bẫy #1|Bẫy đổi ý','d:dist','r:vstest/1-lis'],
'4-3':['t:20','wt1>Bộ xương 4 đoạn|Bộ xương Task 1'],
'4-4':['spk>Bộ câu hỏi Part 1|Câu hỏi Part 1','spk>Máy ghi âm|Máy ghi âm'],
'5-0':['rea>Dạng 2|Cách làm Headings','d:head'],
'5-1':['rea>Quản lý thời gian|Chia giờ Reading','r:vstest/1-rea'],
'5-2':['lis>Map/plan labelling|Map & plan ở Part 2'],
'5-3':['wt1>Process diagram|Process & map','g:passive'],
'5-4':['f:Health','voc>Health|20 cụm Health'],
'6-0':['wt2>5 dạng đề|5 dạng đề Task 2'],
'6-1':['wt2>1 · Opinion|Bộ xương Opinion','w:2'],
'6-2':['wt2>5 dạng đề|Mở bài & topic sentence','wt2>Cohesion thật sự|Câu chủ đề mạch lạc'],
'6-3':['lis>Cấu trúc đề|Part 4 là gì','r:test/en2-lis-on','d:lisnum'],
'6-4':['g:relative','g:conditionals','d:cond'],
'7-0':['wt2>Cách nghĩ ra ý|6 góc nhìn sinh ý'],
'7-1':['wt2>2 · Discussion|Bộ xương Discussion','w:2'],
'7-2':['rea>Sentence / Summary completion|Cách làm completion'],
'7-3':['spk>Part 2 — khung|Khung 2 phút','spk>Luyện Part 2|Cue card + đồng hồ'],
'7-4':['f:Work & Career','voc>Work & Career|20 cụm Work'],
'8-0':['wt2>Cohesion thật sự|Cohesion band 7','d:link'],
'8-1':['w:2','t:40'],
'8-2':['w:2|Vở viết, nút Soát lỗi','wt2>Bảng tiêu chí Task 2','wt2>Tự chấm bài|Rubric 12 câu'],
'8-3':['rea>Matching information|Cách làm matching info'],
'8-4':['pro>Vấn đề 3|Âm θ ð l r'],
'9-0':['r:test/en2-lis-on','lis>Bẫy #2|Chính tả & số nhiều','d:spell'],
'9-1':['r:vstest/2-rea','rea>Quản lý thời gian|Chia giờ Reading'],
'9-2':['wt2>Tự chấm bài|Rubric 12 câu','w:2'],
'9-3':['spk>Part 3 — nơi phân định|4 mẫu lập luận','spk>Bộ câu hỏi Part 3|Câu hỏi Part 3'],
'9-4':['f:Crime & Law','voc>Crime & Law|20 cụm Crime & Law'],
'10-0':['r:vstest/2-lis',ERR],
'10-1':['r:test/en2-wri'],
'10-2':['spk>Luyện Part 2|Cue card + đồng hồ'],
'10-3':['rea>Multiple choice|Multiple choice','rea>Diagram / flow-chart|Diagram labelling'],
'10-4':['f:Government & City','voc>Government & City|20 cụm Government'],
'11-0':['r:test/en3-lis','r:test/en3-rea','r:test/en3-wri','r:test/en3-spk',MOCK],
'11-1':['wt2>Tự chấm bài|Rubric 12 câu','gra>Phần A|4 lỗi mất điểm nhất','d:gram'],
'11-2':['w:2|Vở viết, nút Soát lỗi','wt2>Bảng tiêu chí Task 2'],
'11-3':['daily>Khung 120 phút|Chia lại giờ học'],
'11-4':[ERR],
'12-0':['r:vstest/3-lis',MOCK],
'12-1':['w:2','wt2>Tự chấm bài|Rubric 12 câu'],
'12-2':['r:test/en1-spk','spk>Bộ câu hỏi Part 3|Câu hỏi để luyện'],
'12-3':['r:lib/multi','r:lib/tourist'],
'12-4':['f:Media & Culture','voc>Media & Culture|20 cụm Media'],
'13-0':[ERR,'s:drill|Phòng bài tập'],
'13-1':['w:2|Vở viết Task 2','w:1|Vở viết Task 1'],
'13-2':['t:16|Passage 1 · 16′','t:19|Passage 2 · 19′','t:22|Passage 3 · 22′'],
'13-3':['spk>Bộ câu hỏi Part 3|Câu hỏi Part 3','spk>Máy ghi âm|Máy ghi âm'],
'13-4':['g:participle','g:cleft','d:pass'],
'14-0':['voc>Cách học một cụm|Cách học một cụm','f:ALL'],
'14-1':['voc>50 cụm|50 cụm Task 2','w:2'],
'14-2':['r:vstest/3-rea'],
'14-3':['r:lib/interview','r:lib/multi','r:lib/tourist','d:spell'],
'14-4':['f:ALL|Ôn thẻ nhớ'],
'15-0':['wt1>Các loại đề khác|5 loại biểu đồ','w:1'],
'15-1':['w:2'],
'15-2':['w:1|Vở viết Task 1','w:2|Vở viết Task 2','wt1>Bảng tiêu chí Task 1','wt2>Bảng tiêu chí Task 2'],
'15-3':['r:vstest/4-lis'],
'15-4':['spk>Part 3 — nơi phân định|Trả lời câu khó','spk>Máy ghi âm|Máy ghi âm'],
'16-0':['r:lib/free','r:lib/tongue','r:lib/meat','r:lib/sky'],
'16-1':['voc>Kho paraphrase|Kho paraphrase','d:para'],
'16-2':['w:2'],
'16-3':['r:vstest/4-rea'],
'16-4':['pro>Vấn đề 4|Nhịp & ngữ điệu','r:lib/interview'],
'17-0':['r:test/en1-lis-on','r:test/en2-lis-on','r:test/en3-lis-on',ERR],
'17-1':['w:2'],
'17-2':['r:test/en1-rea'],
'17-3':['spk>Luyện Part 2|Cue card + đồng hồ','spk>4 tiêu chí|4 tiêu chí chấm'],
'17-4':['gra>Phần A|4 lỗi kinh điển','d:viet'],
'18-0':['r:test/en2-lis','r:test/en2-rea',MOCK],
'18-1':['w:2','t:40'],
'18-2':['r:test/en2-spk','r:test/en3-spk','spk>Bảng tiêu chí Speaking'],
'18-3':['r:test/en3-rea'],
'18-4':[ERR],
'19-0':['r:test/en4-lis','r:test/en4-rea','r:test/en4-wri','r:test/en4-spk',MOCK],
'19-1':['tools>Trước ngày thi'],
'19-2':['wt2>5 dạng đề|5 dạng đề','w:2'],
'19-3':['voc>50 cụm|50 cụm Task 2','d:coll'],
'19-4':['spk>Part 2 — khung|Khung 2 phút','spk>Luyện Part 2|Cue card + đồng hồ'],
'20-0':['r:test/en1-lis','r:test/en1-rea','r:test/en1-wri',MOCK],
'20-1':['r:test/en1-spk','spk>Bảng tiêu chí Speaking'],
'20-2':['w:2|Vở viết Task 2','w:1|Vở viết Task 1'],
'20-3':['f:ALL|Ôn thẻ nhớ cũ'],
'20-4':['lis>Bẫy #2|Chính tả & số nhiều','d:spell'],
'21-0':['r:test/en3-lis','r:test/en3-rea','r:test/en3-wri',MOCK],
'21-1':['r:test/en3-spk'],
'21-2':['w:2'],
'21-3':['w:2|Mở vở viết (bài đã lưu)'],
'21-4':['r:test/en4-wri'],
'22-0':['r:test/en4-lis','r:test/en4-rea',MOCK],
'22-1':[ERR,'s:drill|Phòng bài tập'],
'22-2':['w:2|Vở viết Task 2','w:1|Vở viết Task 1'],
'22-3':['spk>Máy ghi âm|Máy ghi âm','spk>Cách luyện Speaking|Luyện một mình'],
'22-4':['tools>Checklist ngày thi|Checklist ngày thi'],
'23-0':['tools>Trước ngày thi'],
'23-1':['s:lib|Bài đọc và nghe'],
'23-2':[ERR],
'23-3':['tools>Checklist ngày thi|Checklist ngày thi'],
'23-4':['tools>Checklist ngày thi|Checklist ngày thi']
};
const PHASE={1:['Nền','Tuần 1–4. Ngữ pháp lõi, 500 từ, làm quen dạng đề. Chưa quan tâm điểm.'],
  2:['Kỹ thuật','Tuần 5–12. Đánh từng dạng câu hỏi. Writing Task 1 xong, Task 2 vào form. Speaking Part 1–2.'],
  3:['Cường độ','Tuần 13–20. Mỗi tuần một phần thi bấm giờ và sổ lỗi. 3 bài Writing Task 2 mỗi tuần. Speaking Part 3.'],
  4:['Mô phỏng','Tuần 21–24. Thi lại các đề đúng giờ, xem điểm lên bao nhiêu. Tuần 24 giảm tải, giữ phong độ.']};

/* ---------- dữ liệu: đưa 4 lộ trình về một dạng ---------- */
const name=t=>{const m=t.match(/^Tuần \d+ · ([\s\S]+)$/);return m?m[1]:t};
const W={en:PLAN.map((w,i)=>({n:name(w.t),p:w.p,x:w.x.map((t,j)=>({t:t.replace(/^⭐\s*/,''),star:/^⭐/.test(t),l:MAP[i+'-'+j]||[]}))}))};
/* VSTEP: 4 tuần, mỗi việc [chữ, liên kết…] */
W.vstep=[
 ['Hiểu đề và biết mình đang ở đâu',[
  ['Đọc cấu trúc đề, xem cần bao nhiêu điểm để ra bậc bạn muốn','s:vs'],
  ['Học 3 phần và 4 cái bẫy của bài Nghe','vslis>Ba phần, ba cách nghe|Nghe: 3 phần','vslis>Bốn cái bẫy hay gặp|Nghe: 4 cái bẫy'],
  ['Học cách chia 60 phút và các dạng câu hỏi bài Đọc','vsrea>Chia giờ|Đọc: chia giờ','vsrea>Các dạng câu hỏi|Đọc: dạng câu hỏi'],
  ['Đọc qua khung bài Viết và bài Nói','vswri>Task 1: thư hoặc email|Viết: Task 1','vsspk>Ba phần|Nói: ba phần'],
  ['*Thi thử phần Nghe và Đọc của đề 1, ghi lại điểm','s:vstest|Mở đề VSTEP']]],
 ['Nghe, Đọc và viết thư',[
  ['Bộ bài tập VSTEP Nghe, làm tới khi đúng từ 80%','d:vsl1|Nghe Part 1','d:vsl2|Nghe Part 2 và 3'],
  ['Bộ bài tập VSTEP Đọc, làm tới khi đúng từ 80%','d:vsr|Bộ Đọc'],
  ['Học cụm từ viết thư bằng thẻ nhớ','f:VSTEP: viết thư và email|Thẻ nhớ viết thư'],
  ['*Viết 3 lá thư, mỗi lá trong 20 phút','vswri>Đề và bài mẫu Task 1|Đề Task 1','vswri>Vở viết có đếm từ|Vở viết bấm giờ']]],
 ['Bài luận và phần Nói',[
  ['Học khung bài luận, làm bộ bài tập Viết','vswri>Task 2: bài luận|Khung bài luận','d:vsw|Bộ Viết'],
  ['*Viết 3 bài luận, mỗi bài 250 từ trong 40 phút','vswri>Đề và bài mẫu Task 2|Đề Task 2','vswri>Vở viết có đếm từ|Vở viết bấm giờ'],
  ['Học câu nói theo từng phần','d:vss|Bộ Nói','f:VSTEP: chọn giải pháp khi nói|Thẻ nhớ phần 2'],
  ['*Ghi âm phần 2 và phần 3 với 5 đề khác nhau, nghe lại từng bài','vsspk>Phòng nói|Phòng nói, ghi âm']]],
 ['Thi thử đủ 4 kỹ năng',[
  ['*Thi thử trọn một đề mới, bấm giờ cả 4 kỹ năng','s:vstest|Mở đề VSTEP'],
  ['Làm lại mọi câu sai ở các đề đã làm','s:vstest|Mở đề VSTEP'],
  ['Đọc lại bài mẫu Viết và khung nói','vswri>Đề và bài mẫu Task 2|Bài mẫu','vsspk>Phần 3|Khung nói phần 3'],
  ['Thi thử thêm một đề, điểm nên cao hơn mục tiêu 0,5','s:vstest|Mở đề VSTEP','vs>tính điểm|Cách tính điểm']]]
].map(([n,x])=>({n,x:x.map(([t,...l])=>({t:t.replace(/^\*/,''),star:t[0]==='*',l}))}));
['zh','jp','ko'].forEach(l=>{W[l]=(window.GXP[l]||[]).map(w=>({n:esc(name(w.t)),x:w.x.map(t=>({t:esc(t[0]),l:t[1]}))}))});
const KEY={en:'plan',vstep:'plan_vs',zh:'cplan_zh',jp:'cplan_jp',ko:'cplan_ko'};
const load=l=>LS.get(KEY[l],{}),page=l=>l==='en'?'en/plan':l==='vstep'?'en/vsplan':l+'/lotrinh';
const split=k=>k.split('-').map(Number),at=(l,k)=>{const [i,j]=split(k);return W[l][i].x[j]};
function stat(l){
  const d=load(l);let total=0,done=0,next=null;
  const weeks=W[l].map((w,i)=>{let n=0;w.x.forEach((t,j)=>{total++;if(d[i+'-'+j]){n++;done++}else if(!next)next=i+'-'+j});return{n,of:w.x.length}});
  return{total,done,next,weeks,week:next?split(next)[0]:W[l].length-1}}
function set(l,k,v){const d=load(l);if(v)d[k]=true;else delete d[k];LS.set(KEY[l],d);document.dispatchEvent(new CustomEvent('progress',{detail:{plan:l}}))}

/* ---------- đọc cú pháp liên kết ---------- */
const navIcon=(r,d)=>{const x=Nav.item(r);return x?x[1]:d},navName=r=>{const x=Nav.item(r);return x?x[2]:r};
function parseEN(body){
  if(body.startsWith('r:')){const v=body.slice(2),[a,b]=v.split('/');if(a==='lib')return{k:'r',v,label:Lib.name(b)||b,ic:Lib.items.some(x=>x[0]===b&&x[2]==='n')?'headphones':'book'};
    const [n,q,o]=b.split('-'),N={lis:['Listening','headphones'],rea:['Reading','book'],wri:['Writing','pen'],spk:['Speaking','mic']}[q];return{k:'r',v,label:(a==='vstest'?'VSTEP đề '+n:'Đề '+n.slice(2))+': '+N[0]+(o?' (luyện)':''),ic:N[1]}}
  const m=body.match(/^([gdftws]):(.*)$/);
  if(m){const k=m[1],v=m[2];
    if(k==='g'){const g=GA.find(x=>x.id===v);return{k,v,label:g?g.t:v,ic:'abc'}}
    if(k==='d')return{k,v,label:DRILLS[v]?DRILLS[v].n:v,ic:'clipboard'};
    if(k==='f')return{k,v,label:'Thẻ nhớ '+(v==='ALL'?'mọi chủ đề':v),ic:'layers'};
    if(k==='t')return{k,v,label:'Đồng hồ '+v+' phút',ic:'timer'};
    if(k==='w')return{k,v,label:'Vở viết Task '+v,ic:'pen'};
    return{k,v,label:navName('en/'+v),ic:navIcon('en/'+v,'book')}}
  const [sec,txt]=body.split('>');return{k:'h',v:sec,txt,label:navName('en/'+sec)+': '+txt,ic:navIcon('en/'+sec,'book')}}
function parseCJK(l,body){let m;
  if((m=body.match(/^v:([a-z]+)(?:>(.+))?$/)))return{k:'v',v:m[1],txt:m[2],label:m[2]||navName(l+'/'+m[1]),ic:navIcon(l+'/'+m[1],'book')};
  if((m=body.match(/^g:(\d+)$/)))return{k:'g',i:+m[1],label:'Ngữ pháp, điểm '+(+m[1]+1),ic:'abc'};
  if((m=body.match(/^gf:(\d+)$/)))return{k:'gf',i:+m[1],label:'Bài tập điểm '+(+m[1]+1),ic:'clipboard'};
  if((m=body.match(/^q:(\w+)(?:\/(\w+))?$/)))return{k:'q',mode:m[1],deck:m[2],label:'Luyện tập',ic:'clipboard'};
  if((m=body.match(/^dl:(\d+)$/)))return{k:'dl',i:+m[1],label:'Hội thoại '+(+m[1]+1),ic:'chat'};
  if((m=body.match(/^c:(\w+)$/)))return{k:'c',deck:m[1],label:'Thẻ nhớ',ic:'layers'};
  if((m=body.match(/^w:(\w+)$/)))return{k:'w',deck:m[1],label:'Từ vựng',ic:'library'};
  if((m=body.match(/^b:([a-z]+)@(.+)$/)))return{k:'b',v:m[1],sel:m[2],label:navName(l+'/'+m[1]),ic:'clipboard'};
  return{k:'v',v:'tongquan',label:body,ic:'book'}}
function parse(l,spec){const [body,label]=spec.split('|'),p=isEn(l)?parseEN(body):parseCJK(l,body);if(label)p.label=label;return p}

/* ---------- mở một liên kết ---------- */
function go(l,spec){
  const p=typeof spec==='string'?parse(l,spec):spec,sec=$('#s-'+(isEn(l)?p.v:l));
  if(isEn(l)){
    if(p.k==='r')Nav.open('en/'+p.v);else if(p.k==='g')gaOpen(p.v);else if(p.k==='d')Drill.open(p.v);else if(p.k==='f')Flash.open(p.v);
    else if(p.k==='t'){Nav.open('en/tools');Clock.set(+p.v);reveal($('#clockBox'))}
    else if(p.k==='w'){Nav.open('en/wt2');const s=$('#wtTask');s.value=p.v;s.dispatchEvent(new Event('change'));reveal($('#wt-pad'))}
    else{Nav.open('en/'+p.v);if(p.k==='h')reveal(findText(sec,p.txt))}
    return true}
  const X=window.__X[l];
  if(p.k==='gf')X.quiz('fill',{g:p.i});else if(p.k==='q')X.quiz(p.mode,{},p.deck);else if(p.k==='dl')X.dialog(p.i);else if(p.k==='c')X.cards(p.deck);else if(p.k==='w')X.words(p.deck);
  else if(p.k==='g'){Nav.open(l+'/nguphap');reveal($$('.gram>details',sec)[p.i])}
  else{Nav.open(l+'/'+p.v);if(p.k==='b'){const b=$(p.sel,sec);if(b)b.click()}else if(p.txt)reveal(findText(sec,p.txt))}
  return true}
function run(l,k,q){if(go(l,at(l,k).l[q]))bar(l,k)}

/* ---------- vẽ ---------- */
function task(l,k){
  const t=at(l,k),d=!!load(l)[k];
  return '<li class="task'+(d?' done':'')+'" data-k="'+k+'"><label class="chk"><input type="checkbox" data-pk="'+k+'"'+(d?' checked':'')+'><span>'+t.t+(t.star?' <span class="tag w">quan trọng</span>':'')+'</span></label>'+
    (t.l.length?'<div class="chips">'+t.l.map((s,q)=>{const p=parse(l,s);return '<button type="button" class="chip" data-pq="'+q+'">'+icon(p.ic)+'<span>'+esc(p.label)+'</span></button>'}).join('')+'</div>':'')+'</li>'}
const week=(l,i)=>'<ul class="tasks" data-plan="'+l+'">'+W[l][i].x.map((t,j)=>task(l,i+'-'+j)).join('')+'</ul>';
const strip=(l,s)=>W[l].map((w,i)=>{const n=s.weeks[i];return '<button type="button" data-w="'+i+'" class="'+(n.n===n.of?'full':'')+(i===s.week?' cur':'')+'" style="--p:'+Math.round(n.n/n.of*100)+'%" aria-label="Tuần '+(i+1)+': xong '+n.n+' trên '+n.of+' việc"><span>'+(i+1)+'</span></button>'}).join('');
const sum=(l,s)=>'<b>'+s.done+'/'+s.total+' việc đã xong</b><span>'+(s.done===s.total?'Hoàn thành cả lộ trình.':'Đang ở tuần '+(s.week+1)+': '+W[l][s.week].n)+'</span>';
function mount(host){
  const l=host.dataset.plan,s=stat(l);let ph=0;
  host.innerHTML='<div class="pl-top"><p class="pl-sum">'+sum(l,s)+'</p><div class="pl-strip" role="group" aria-label="Chọn tuần">'+strip(l,s)+'</div></div>'+
    W[l].map((w,i)=>{let h='';if(w.p&&w.p!==ph){ph=w.p;h='<h2>Giai đoạn '+ph+': '+PHASE[ph][0]+'</h2><p class="pl-ph">'+PHASE[ph][1]+'</p>'}
      return h+'<details class="wk" data-w="'+i+'"'+(i===s.week?' open':'')+'><summary><span class="wk-i">Tuần '+(i+1)+'</span><span class="wk-t">'+w.n+'</span><em>'+s.weeks[i].n+'/'+s.weeks[i].of+'</em></summary>'+week(l,i)+'</details>'}).join('')+
    '<p class="room-end"><button type="button" class="lk" data-a="preset">Bỏ hết đánh dấu của lộ trình này</button></p>'}
/* chỉ cập nhật con số, không vẽ lại (đỡ nhảy trang) */
function refresh(l){
  const s=stat(l);
  $$('.plan-host[data-plan="'+l+'"]').forEach(h=>{if(!h.firstChild)return;$('.pl-sum',h).innerHTML=sum(l,s);$('.pl-strip',h).innerHTML=strip(l,s);
    $$('.wk',h).forEach(w=>{const n=s.weeks[+w.dataset.w];$('summary em',w).textContent=n.n+'/'+n.of})});
  const d=load(l);$$('[data-plan="'+l+'"] .task').forEach(t=>{const v=!!d[t.dataset.k];t.classList.toggle('done',v);$('input',t).checked=v})}
document.addEventListener('progress',e=>{if(e.detail&&e.detail.plan)refresh(e.detail.plan)});
document.addEventListener('change',e=>{const c=e.target.closest('input[data-pk]');if(c)set(c.closest('[data-plan]').dataset.plan,c.dataset.pk,c.checked)});
document.addEventListener('click',async e=>{
  const c=e.target.closest('.chip[data-pq]');if(c){run(c.closest('[data-plan]').dataset.plan,c.closest('.task').dataset.k,+c.dataset.pq);return}
  const w=e.target.closest('.pl-strip [data-w]');if(w){reveal($('.wk[data-w="'+w.dataset.w+'"]',w.closest('.plan-host')));return}
  const r=e.target.closest('[data-a="preset"]');if(!r)return;const l=r.closest('.plan-host').dataset.plan;
  if(await ask({title:'Bỏ hết đánh dấu?',text:'Lộ trình '+SUBJ[l].n.replace(/^T/,'t')+' sẽ về 0/'+stat(l).total+' việc.',yes:'Bỏ đánh dấu',danger:1})){LS.set(KEY[l],{});document.dispatchEvent(new CustomEvent('progress',{detail:{plan:l}}));toast('Lộ trình đã về đầu.')}});

/* ---------- thanh "đang làm": quay về lộ trình hoặc đánh dấu xong ngay tại bài ---------- */
const tb=$('#taskbar');let cur=null;
function bar(l,k,after){
  cur={l,k};const [i]=split(k),t=at(l,k);
  tb.innerHTML='<p><small>'+(after?'Đã xong. Việc tiếp theo, tuần ':'Đang làm, tuần ')+(i+1)+'</small><span>'+t.t+'</span></p>'+
    (after?(t.l.length?'<button type="button" class="btn sm" data-b="go">Mở</button>':''):'<button type="button" class="btn sm" data-b="ok">'+icon('check')+'Xong</button>')+
    '<button type="button" class="btn gh sm" data-b="back">'+icon('route')+'<span class="lg">Về lộ trình</span></button><button type="button" class="ib" data-b="x" aria-label="Ẩn thanh này">'+icon('x')+'</button>';
  tb.hidden=false}
const hide=()=>{tb.hidden=true;cur=null};
/* số tuần của việc đang làm (0 = không có) · quay về đúng việc đó trong lộ trình */
const host=l=>'#s-'+(l==='en'?'plan':l==='vstep'?'vsplan':l);
const doing=()=>cur?split(cur.k)[0]+1:0,back=()=>{const {l,k}=cur;Nav.open(page(l));reveal($(host(l)+' .task[data-k="'+k+'"]'))};
tb.addEventListener('click',e=>{const b=e.target.closest('[data-b]');if(!b||!cur)return;const {l,k}=cur,a=b.dataset.b;
  if(a==='x')hide();
  else if(a==='go')run(l,k,0);
  else if(a==='back')back();
  else if(a==='ok'){set(l,k,true);const n=stat(l).next;if(n)bar(l,n,true);else{hide();toast('Xong cả lộ trình.')}}});
document.addEventListener('nav',e=>{const {route,home}=e.detail;if(cur&&(home!==cur.l||!route.includes('/')||route===page(home)))hide();
  if(route===page(home)){const h=$(host(home)+' .plan-host');if(h&&!h.firstChild)mount(h);else if(h)refresh(home)}});

/* ---------- cho kiểm tra: liệt kê liên kết không tìm thấy đích ---------- */
window.plCheck=(l='en')=>{const bad=[],miss=[];W[l].forEach((w,i)=>w.x.forEach((t,j)=>{const k=i+'-'+j;if(!t.l.length)miss.push(k);t.l.forEach(s=>{const p=parse('en',s);
  const ok=p.k==='h'?findText($('#s-'+p.v),p.txt):p.k==='d'?DRILLS[p.v]:p.k==='g'?GA.some(x=>x.id===p.v):p.k==='f'?Flash.has(p.v):p.k==='t'?$('#clockBox .tmr[data-m="'+p.v+'"]'):p.k==='s'?Nav.btn('en/'+p.v):p.k==='w'?$('#wt-pad'):p.k==='r'?(/^lib/.test(p.v)?Lib.name(p.v.slice(4)):/^(test\/en[1-4]|vstest\/[1-4])-(lis|rea|wri|spk)(-on)?$/.test(p.v)):0;
  if(!ok)bad.push(k+' '+s)})}));return{bad,missing:miss}};
window.cpCheck=l=>{const bad=[],sec=$('#s-'+l);W[l].forEach((w,i)=>w.x.forEach((t,j)=>t.l.forEach(s=>{const p=parse(l,s);
  Nav.open(l+'/'+(p.v||{g:'nguphap',gf:'nguphap',q:'luyentap',dl:'hoithoai',c:'the',w:'tuvung'}[p.k]),{quiet:true});
  const ok=p.k==='v'?!p.txt||findText(sec,p.txt):p.k==='g'?$$('.gram>details',sec)[p.i]:p.k==='gf'?$('[data-gfill="'+p.i+'"]',sec):
    p.k==='q'?$('[data-mode="'+p.mode+'"]',sec)&&(!p.deck||$('[data-d="'+p.deck+'"]',sec)):p.k==='dl'?$('#d-list [data-i="'+p.i+'"]',sec):p.k==='b'?$(p.sel,sec):$('[data-d="'+p.deck+'"]',sec);
  if(!ok)bad.push((i+1)+'.'+(j+1)+' '+s)})));return bad};
return{W,stat,at,set,week,go,run,parse,page,mount,doing,back}})();
window.Plans=Plans;
