/* ===== soat.js · soát bài viết tiếng Anh ngay trong trang =====
   Soat.html(chữ, {min: số từ tối thiểu, task: 1|2|'thu'}) → danh sách lỗi và nhận xét. Chỉ bắt lỗi chắc chắn theo mẫu, không chấm điểm thay người. */
window.Soat=(()=>{
  /* [mẫu, nên viết, vì sao] */
  const R=[
  [/\b(informations|advices|equipments|furnitures|homeworks|knowledges|researches (?:show|shows|have|has)|evidences|luggages|softwares|staffs|traffics|pollutions|feedbacks|accommodations|housings|transportations|damages to health|sceneries)\b/gi,'bỏ s','danh từ không đếm được, không có số nhiều'],
  [/\b(peoples|childrens|mans|womans|mens|womens|persons)\b/gi,'people, children, men, women','danh từ có số nhiều đặc biệt'],
  [/\b(many|few|several|a number of|these|those|numerous) (information|advice|equipment|furniture|homework|knowledge|research|evidence|traffic|pollution|money|time)\b/gi,'much / little / a large amount of','danh từ không đếm được không đi với many, few, these'],
  [/\b(much|a large amount of|amount of|less) (people|children|students|cars|countries|jobs|problems|companies|workers|cities|schools|families|tourists|vehicles|products)\b/gi,'many / a large number of / fewer','danh từ đếm được số nhiều đi với many, number of, fewer'],
  [/\b(discuss|discusses|discussed|discussing|mention|mentions|mentioned|emphasi[sz]e|emphasi[sz]es|emphasi[sz]ed) about\b/gi,'bỏ about','discuss, mention, emphasise đi thẳng với tân ngữ'],
  [/\b(although|though|even though)\b[^.!?]{4,140}, but\b/gi,'bỏ but','đã có although thì không dùng but'],
  [/\bbecause\b[^.!?]{4,140}, so\b/gi,'bỏ so','đã có because thì không dùng so'],
  [/\bdespite of\b/gi,'despite / in spite of','despite không đi với of'],
  [/\b(despite|in spite of) (?:the )?\w+ (?:is|are|was|were|have|has) /gi,'although + mệnh đề','sau despite là danh từ hoặc V-ing, không phải mệnh đề'],
  [/\b(more|most) (better|worse|easier|harder|cheaper|faster|bigger|smaller|higher|lower|larger|safer|healthier|happier|stronger|busier|cleaner)\b/gi,'bỏ more','tính từ đã ở dạng so sánh'],
  [/\b(can|could|will|would|should|must|may|might) (to|be able)\b(?! to be)/gi,'bỏ to','sau động từ khuyết thiếu là động từ nguyên mẫu'],
  [/\b(can|could|will|would|should|must|may|might) (\w+s)\b(?<!\b(?:always|perhaps|sometimes|has|is|focus|pass|access|address|discuss|process|possess|progress|stress|miss|cross|express|assess|witness|harness|guess|dress|press|thus|us|this|its|his|surpass|bypass|encompass|canvas))/gi,'động từ nguyên mẫu','sau động từ khuyết thiếu không thêm s'],
  [/\b(he|she|it) (have|do|are|were not|go|make|need|want|help|cause|lead|show|become|seem|mean)\b/gi,'has, does, is, goes, makes…','chủ ngữ số ít cần động từ thêm s'],
  [/(?<!\b(?:of|for|to|with|by|among|about) (?:the |these |those |many |most |some |young |old )?)\b(they|we|you|people|children|students) (has|does|is|was|goes|makes|needs|wants|helps|causes)\b/gi,'have, do, are, go, make…','chủ ngữ số nhiều, động từ không thêm s'],
  [/(?<!\b(?:of|for|to|with|by|among|about) (?:the |these |those |many |most |some |young |old )?)\b(?:people|children|students|parents|teachers|governments|companies|countries|cities|they|we) (thinks|believes|says|feels|uses|spends|lives|works|likes|prefers|argues|becomes|learns|gets|takes|tends)\b/gi,'bỏ s ở động từ','chủ ngữ số nhiều, động từ không thêm s'],
  [/\b(?:the government|the internet|society|everyone|everybody|someone|nobody|technology|education|pollution) (think|believe|have|make|help|need|cause|play|provide|become|bring|allow|lead|affect|give|take)\b(?<!\b(?:does|did|do|to|can|will|should|must|may|could|would|might|help|helps|make|makes|let|lets|not|\w+ing) [\w ]+)/gi,'thêm s ở động từ','chủ ngữ số ít cần động từ thêm s'],
  [/\b(?:am|is|are|was|were) (?:totally |completely |strongly |partly |not )?(agree|disagree)\b/gi,'I agree / I disagree','agree là động từ, không đi với am, is, are'],
  [/\bmore (easy|cheap|fast|big|small|high|low|large|safe|healthy|happy|strong|busy|clean|hard|long|short|old|young|rich|poor|good|bad)\b(?!-)/gi,'easier, cheaper, healthier, better, worse…','tính từ ngắn thêm -er; good, bad thành better, worse'],
  [/\balot\b/gi,'a lot','viết rời hai chữ'],
  [/\b(there is) (many|several|some \w+s\b|two|three|four|various|numerous)/gi,'there are','danh từ phía sau là số nhiều'],
  [/\b(every|each) (countries|students|people|children|cities|companies|years|days|things)\b/gi,'every + số ít','every, each đi với danh từ số ít'],
  [/\bone of the (?:most |best |biggest |main |major |important |greatest |key )?(?:\w+ )?(reason|problem|way|factor|cause|benefit|issue|solution|city|country|advantage|disadvantage|example|effect)\b(?!s)/gi,'one of the + số nhiều','one of the phải theo sau bằng danh từ số nhiều'],
  [/\b(in the other hand|in other hand|on the other side)\b/gi,'on the other hand','cụm cố định'],
  [/\b(in my opinion|from my point of view|according to me),? i (think|believe|feel)\b/gi,'chọn một trong hai','in my opinion và I think trùng ý'],
  [/\baccording to me\b/gi,'in my opinion','according to dùng cho nguồn khác, không dùng cho chính mình'],
  [/\bin the recent years\b/gi,'in recent years','không có the'],
  [/\b(nowadays|today),? (?:the )?(?:\w+ ){0,3}was\b/gi,'thì hiện tại','nowadays đi với thì hiện tại'],
  [/\b(increase|increased|rise|rose|decrease|decreased|fall|fell|drop|dropped) (strong|sharp|slight|steady|gradual|rapid|significant|dramatic|slow|quick)\b/gi,'thêm -ly','bổ nghĩa cho động từ cần trạng từ'],
  [/\b(lead|leads|led) to (reduce|increase|make|have|become|improve|cause|be|create|lose|get)\b/gi,'lead to + V-ing hoặc danh từ','to ở đây là giới từ'],
  [/\b(look forward to|be used to|contribute to|object to|devoted to|dedicated to) (reduce|increase|make|have|become|improve|see|meet|hear|create|build|develop|protect|be)\b/gi,'V-ing','to ở đây là giới từ'],
  [/\b(help|helps|helped) (?:\w+ )?(?:to )?(\w+ing)\b/gi,'help + (to) V','help không đi với V-ing'],
  [/\b(avoid|enjoy|consider|suggest|finish|practise|practice|mind|risk|deny|postpone) to \w+/gi,'V-ing','các động từ này theo sau bằng V-ing'],
  [/\b(effect on) (?=people|children|students|society|the environment)(?:\w+ )+positively\b/gi,'affect … positively','effect là danh từ, affect là động từ'],
  [/\b(it|this|that|which|and|also|can|will|may|could|directly|badly|negatively|seriously) effects? (?=the|our|their|people|children|us|them|on)/gi,'affect(s)','động từ là affect'],
  [/\b(have|has) (?:a )?(?:\w+ )?(affects?) on\b/gi,'effect on','danh từ là effect'],
  [/\b(economic) (growth|development)s\b/gi,'growth, development','không đếm được'],
  [/\b(very|so|too) (essential|crucial|vital|excellent|perfect|unique|enormous|impossible)\b/gi,'bỏ very','tính từ này đã ở mức cao nhất'],
  [/\b(a) ([aeio]\w+)\b(?<!\ba (?:one|once|european|university|uniform|union|unique|unit|useful|usual|user|euro))/gi,'an','trước nguyên âm dùng an'],
  [/\b(an) ([bcdfgjklmnpqrstvwxyz]\w+)\b/gi,'a','trước phụ âm dùng a'],
  [/\b(\w+) \1\b(?<!\b(?:that that|had had))/gi,'viết một lần','lặp từ'],
  [/\b(a lot of|lots of|kids|stuff|gonna|wanna|gotta|a bit|pretty much|awesome|super|guys|cool)\b/gi,'many / a great deal of / children…','từ thân mật, bài luận nên trang trọng hơn',1],
  [/\b(\w+n['’]t|I['’]m|it['’]s|they['’]re|we['’]re|there['’]s|I['’]ve|they['’]ve|we['’]ve|that['’]s|let['’]s|you['’]re)\b/gi,'viết đầy đủ','văn học thuật không viết tắt',1],
  [/\b(etc\.?|and so on)\b/gi,'kể 2–3 ví dụ cụ thể rồi dừng','etc. làm ý mơ hồ',1],
  [/\bit is (undeniable|obvious|crystal clear|widely known|a well-known fact) that\b/gi,'vào thẳng ý','câu mẫu, giám khảo không tính điểm',1],
  [/\bevery coin has two sides\b|\bdouble[- ]edged sword\b|\bhot (?:debate|topic|issue)\b|\bin this day and age\b|\bsince the dawn of\b/gi,'nói thẳng điều muốn nói','câu sáo, dễ bị xem là học thuộc',1],
  [/(?:^|[.!?]\s+)(And|But|So|Also)\b/g,'In addition / However / Therefore','không nên mở câu bằng And, But, So trong bài luận',1]];
  const words=t=>t.match(/[A-Za-z][A-Za-z'’-]*|\d[\d.,%]*/g)||[],LINK=/\b(however|therefore|moreover|furthermore|in addition|consequently|as a result|for example|for instance|on the other hand|in contrast|whereas|while|although|nevertheless|similarly|meanwhile|overall|in conclusion|to conclude|firstly|secondly|finally|thus|hence|besides)\b/gi;
  const COMMON=new Set('the a an of to in and or for on with is are was were be been it its this that these those as by at from their there they them he she his her we our you your i my me not no but if so than then which who whom whose what when where how can could will would should may might must have has had do does did more most many much some any all also such other one two into about over between because while although however people very only even just through both each during after before up out'.split(' '));
  function check(t,o){
    const L=[],seen={};
    for(const [re,fix,why,soft] of R){re.lastIndex=0;let m,k=0;while((m=re.exec(t))&&k<4){if(!m[0]){re.lastIndex++;continue}k++;const at=m.index+(m[0].length-m[0].trimStart().length);L.push({at,x:m[0].trim(),fix,why,soft:!!soft})}}
    /* cùng một lỗi lặp lại thì gom thành một dòng */
    {const M={};for(let i=0;i<L.length;i++){const k=L[i].x.toLowerCase()+L[i].fix;if(M[k]){M[k].n++;L.splice(i--,1)}else{M[k]=L[i];L[i].n=1}}}
    L.sort((a,b)=>a.soft-b.soft||a.at-b.at);
    const W=words(t),n=W.length,P=t.split(/\n+/).filter(x=>x.trim()).length,S=t.split(/[.!?]+(?=\s|$)/).filter(x=>words(x).length>2),long=S.map(x=>[words(x).length,x.trim()]).sort((a,b)=>b[0]-a[0])[0],low=(t.match(/(?:^|[.!?]\s+)[a-z]/g)||[]).length+(t.match(/\bi\b(?!['’.]?e)/g)||[]).length;
    W.forEach(w=>{const k=w.toLowerCase();if(k.length>3&&!COMMON.has(k)&&!/^\d/.test(k))seen[k]=(seen[k]||0)+1});
    const rep=Object.entries(seen).filter(([,c])=>c>=Math.max(5,n/50)).sort((a,b)=>b[1]-a[1]).slice(0,4),links=[...new Set((t.match(LINK)||[]).map(x=>x.toLowerCase()))],N=[];
    const add=(ok,x)=>N.push([ok,x]);
    add(n>=o.min,n+' từ'+(n<o.min?', còn thiếu '+(o.min-n)+' từ. Thiếu từ bị trừ điểm.':n>o.min*1.35?', hơi dài. Dài quá dễ hết giờ soát lỗi.':', đủ.'));
    if(o.task!=='thu')add(P>=4&&P<=5,P+' đoạn'+(P<4?'. Nên có 4: mở bài, '+(o.task===1?'tổng quan, 2 đoạn chi tiết.':'2 đoạn thân bài, kết bài.'):P>5?'. Hơi vụn, nên gộp lại còn 4–5 đoạn.':'.'));
    if(S.length)add(n/S.length>=11&&n/S.length<=26,'Trung bình '+Math.round(n/S.length)+' từ mỗi câu'+(n/S.length<11?'. Câu ngắn quá, hãy nối vài câu bằng which, while, although.':n/S.length>26?'. Câu dài quá, dễ sai ngữ pháp, nên cắt bớt.':'.'));
    if(long&&long[0]>40)add(false,'Câu dài nhất có '+long[0]+' từ: <span lang="en">“'+esc(long[1].slice(0,90))+'…”</span>. Nên cắt làm hai.');
    if(n>80)add(links.length>=4&&links.length<=n/18,links.length?'Từ nối: <span lang="en">'+links.join(', ')+'</span>.'+(links.length<4?' Nên thêm.':links.length>n/18?' Hơi nhiều, bỏ bớt những từ không cần.':''):'Chưa thấy từ nối nào.');
    if(rep.length)add(false,'Từ lặp nhiều: <span lang="en">'+rep.map(([w,c])=>w+' ('+c+' lần)').join(', ')+'</span>. Thử thay bằng từ đồng nghĩa hoặc it, this, such.');
    if(low)add(false,low+' chỗ quên viết hoa đầu câu hoặc chữ I.');
    if(o.task===1&&n>60)add(/\b(overall|in general|generally|it is (?:clear|noticeable|evident)|to summari[sz]e)\b/i.test(t),/\b(overall|in general|generally|it is (?:clear|noticeable|evident)|to summari[sz]e)\b/i.test(t)?'Có câu tổng quan.':'Chưa thấy câu tổng quan (Overall, …). Thiếu câu này khó lên band 6.');
    return{L,N}}
  function html(t,o={}){
    if(words(t).length<20)return '<p class="mini">Viết ít nhất vài câu rồi hãy soát.</p>';
    const {L,N}=check(t,{min:250,...o});
    return '<div class="card soat"><ul class="soat-n">'+N.map(([ok,x])=>'<li class="'+(ok?'ok':'no')+'">'+icon(ok?'check':'warn')+'<span>'+x+'</span></li>').join('')+'</ul>'+
      (L.length?'<h4>'+L.length+' chỗ nên xem lại</h4><ul class="soat-l">'+L.slice(0,30).map(x=>'<li'+(x.soft?' class="soft"':'')+'><p lang="en">'+esc(t.slice(Math.max(0,x.at-24),x.at).replace(/^\S*\s/,''))+'<mark>'+esc(t.substr(x.at,x.x.length))+'</mark>'+esc(t.slice(x.at+x.x.length,x.at+x.x.length+20).replace(/\s\S*$/,''))+'</p><p><b lang="en">'+x.fix+'</b> · '+x.why+(x.n>1?' <b>('+x.n+' chỗ)</b>':'')+'</p></li>').join('')+'</ul>':'<p>Không thấy lỗi quen thuộc nào.</p>')+
      '<p class="mini">Máy chỉ bắt các lỗi hay gặp của người Việt. Lỗi diễn đạt và lập luận thì so với bài mẫu và bảng tiêu chí.</p></div>'}
  return{check,html}})();
