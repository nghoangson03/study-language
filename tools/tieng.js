/* Liệt kê các bài cần thu tiếng, in ra JSON cho tools/tieng.py.
   node tools/tieng.js de       → 4 đề nghe IELTS
   node tools/tieng.js lib      → bài đọc và nghe
   node tools/tieng.js tu       → cụm từ và câu mẫu của phần từ vựng, cụm mới trong 20 bài; ghi luôn data/tieng-tu.js
   Một bài: {id, segs:[{pre:[…], lines:[…], post:[…]}]}; mỗi mục là số giây im lặng hoặc [giọng, câu, tốc độ, ngắt sau câu] */
const fs=require('fs'),vm=require('vm'),path=require('path'),R=path.join(__dirname,'..'),what=process.argv[2]||'de';
const box={window:{}};box.window=box;vm.createContext(box);const load=f=>vm.runInContext(fs.readFileSync(path.join(R,f),'utf8'),box);
const plain=h=>h.replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/&nbsp;/g,' ').replace(/&[a-z]+;/g,' ');
const out=[],MC='af_heart';
if(what==='de')for(const id of ['en1','en2','en3','en4']){load('data/de-'+id+'.js');let q=0;
  out.push({id:id+'-lis',segs:box.EXD[id].lis.map((b,i)=>{const a=q+1;q+=10;const talk=new Set(b.t.map(x=>x[0])).size>1;
    return{pre:[...(i?[]:[[MC,'This is a listening test in four parts. You will hear each recording once only.',.95,.9]]),[MC,'Part '+(i+1)+'.',.95,.7],[MC,b.s,.95,.7],[MC,'You have some time to look at questions '+a+' to '+q+'.',.95,0],30,[MC,'Now listen carefully, and answer questions '+a+' to '+q+'.',.95,1.4]],
      lines:b.t.map(([w,x])=>[b.vo[w],plain(x),i<2?.94:.98,talk?.38:.75]),
      post:[1.4,[MC,'That is the end of part '+(i+1)+'.',.95,.4],...(i<3?[[MC,'You have half a minute to check your answers.',.95,0],26]:[[MC,'You now have two minutes to check all your answers.',.95,1]])]}})})}
if(what==='lib'){for(const f of ['data/lib-en1.js','data/lib-en2.js'])load(f);
  /* cắt câu y như js/lib.js */
  const cut=s=>s.replace(/([.!?]["”’)]?)\s+(?=["“‘(]?[A-Z0-9])/g,'$1\n').split('\n'),H=Object.fromEntries([...fs.readFileSync(path.join(R,'js/lib.js'),'utf8').matchAll(/\['(\w+)',([123]),'([nd])','[\w-]+','([^']+)'/g)].map(m=>[m[1],{lv:+m[2],k:m[3],h:m[4]}]));
  for(const [id,x] of Object.entries(box.LIB.en)){const v=Object.values(x.vo)[0],sp=[0,.86,.92,.97][H[id].lv],L=[];
    x.t.forEach(p=>{const [w,s]=Array.isArray(p)?p:['',p],c=cut(s);c.forEach((t,i)=>L.push([x.vo[w],plain(t),sp,i<c.length-1?.22:x.talk?.42:.75]))});
    out.push({id:'lib-'+id,segs:[{pre:[.2,[x.talk?'af_heart':v,H[id].h.replace(/’/g,"'").replace(/[^?]$/,'$&.'),.9,1]],lines:L,post:[.5]}]})}}
if(what==='tu'){for(const f of ['js/en-data.js','data/tu-en.js','data/vstep-en.js','data/lib-en1.js','data/lib-en2.js'])vm.runInContext(fs.readFileSync(path.join(R,f),'utf8').replace(/^const (VOC|VSVOC)\b/gm,'var $1'),box);
  /* mã ngắn của câu, giống hàm ma trong js/track.js */
  const ma=t=>{let h=5381;for(const c of t.toLowerCase().replace(/[’‘]/g,"'").trim())h=(h*33^c.codePointAt(0))>>>0;return h.toString(36)};
  const doc=t=>t.replace(/’/g,"'").replace(/\(.*?\)/g,' ').replace(/\bsb\b/g,'somebody').replace(/\bsth\b/g,'something').replace(/…/g,', ').replace(/\s+/g,' ').trim(),V=['bf_emma','bm_george'],SND={};let n=0;
  /* bản thu máy nghe lại không ra đúng từ: bỏ khỏi mục lục (ghi '-') để trang đọc bằng giọng của máy người học */
  const BO=new Set(["climb the career ladder", "impose a tax on", "peer pressure", "culture shock", "suitable for", "got told off", "a homeowner", "sympathetic", "slaughtered", "came across", "censorship", "fair trade", "specialist", "categories", "tenderness", "recognised", "residents", "cancelled", "farmland", "peak at", "serious", "compact", "sillier", "donkey", "drawer", "degree", "fooled", "fluent", "brewed", "wheat", "reach", "mayor", "steep", "weigh", "guess", "trick", "route", "fussy", "fast", "harm", "cure", "joke", "tent", "sour", "shut"]);
  const add=(id,L,v)=>{SND[id]=L.map(t=>BO.has(doc(t))?'-':ma(t)).join(' ');out.push({id,segs:[{pre:[.1],lines:L.map(t=>[v,/[.!?]$/.test(t)?doc(t):doc(t)+'.',.9,.35]),post:[.3]}]})};
  for(const [k,a] of Object.entries({...box.VOC,...box.VSVOC}))add('tu-'+(++n),a.flatMap(r=>[r[0],r[2]]),V[n%2]);
  add('tu-lib',[...new Set(Object.values(box.LIB.en).flatMap(x=>x.g.map(g=>g[0])))],V[0]);
  if(!process.argv.includes('--xem'))fs.writeFileSync(path.join(R,'data/tieng-tu.js'),'/* câu nào nằm ở tệp tiếng nào, do tools/tieng.js tu tạo ra */\nwindow.SND='+JSON.stringify(SND)+';\n')}
process.stdout.write(JSON.stringify(out));
