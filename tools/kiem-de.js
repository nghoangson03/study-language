/* Kiểm đề thi và bài đọc: node tools/kiem-de.js data/de-en1.js …
   Đủ 40 câu, đáp án nằm trong khoảng, trích dẫn “…” khớp nguyên văn, từ cần điền có trong bài, đáp án rải đều A B C. */
const fs=require('fs'),vm=require('vm');let bad=0;
const plain=h=>String(h).replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/[’‘]/g,"'").replace(/\s+/g,' ').trim();
for(const f of process.argv.slice(2)){
  const c={window:{}};vm.createContext(c);vm.runInContext('var EXD=window.EXD={};'+fs.readFileSync(f,'utf8').replace(/window\.EXD=window\.EXD\|\|\{\};/,''),c);
  for(const [id,D] of Object.entries(c.EXD)){
    const err=(...x)=>{bad++;console.log(id,...x)};
    for(const k of ['lis','rea']){let n=0;const dist={};
      D[k].forEach((b,bi)=>{const src=(k==='lis'?b.t.map(l=>l[1]):b.p).map(plain),a0=n;
        const quote=(e,w)=>{const m=/^“([^”]+)”/.exec(e||'');if(!e)err(k,bi+1,'thiếu giải thích:',w);else if(m&&!src.some(s=>s.includes(plain(m[1]))))err(k,bi+1,'trích dẫn không khớp:',m[1])};
        if(k==='lis')b.t.forEach(l=>{if(!b.vo[l[0]])err('chưa có giọng cho',l[0])});
        b.g.forEach(g=>{
          if(g.k==='gap'||g.k==='bank'){const m=[...g.h.matchAll(/\[\[(.+?)(?:::(.*?))?\]\]/g)];m.forEach(([,a,e])=>{n++;quote(e,a);
              if(g.k==='gap'){const w=a.split('|');if(!w.some(x=>src.some(s=>s.toLowerCase().includes(x.toLowerCase())))&&!/\d/.test(a))err(k,bi+1,'đáp án không có trong bài:',a)}
              else if(!g.o[+a])err(k,bi+1,'bank sai số',a)});
            if(g.k==='bank'&&new Set(m.map(x=>x[1])).size!==m.length)err(k,bi+1,'bank trùng đáp án')}
          else if(g.k==='two'){n+=2;quote(g.e,g.q);if(g.a.length!==2||g.a.some(j=>!g.o[j]))err(k,'two sai')}
          else g.q.forEach(q=>{n++;const [a,e,N]=g.k==='mc'?[q[2],q[3],q[1].length]:[q[1],q[2],g.k==='tf'?3:g.o?g.o.length:g.n];quote(e,q[0]);if(!(a>=0&&a<N))err(k,bi+1,'đáp án ngoài khoảng',q[0]);const y=g.k+(g.yn?'y':'');(dist[y]=dist[y]||[])[a]=(dist[y][a]||0)+1});
          if(g.k==='pick'&&!g.n&&g.y==='Tiêu đề đoạn'&&g.q.length!==b.p.length)err('số đoạn khác số tiêu đề')});
        console.log(' ',id,k,bi+1,'câu',a0+1+'–'+n,'·',src.join(' ').split(/\s+/).length,'từ')});
      if(n!==40)err(k,'có',n,'câu, cần 40');console.log('  ',id,k,JSON.stringify(dist))}
    D.wri.forEach((w,i)=>{const n=plain(w.s.replace(/\n/g,' ')).split(' ').length;console.log(' ',id,'bài mẫu Task',i+1,n,'từ');if(n<w.min||n>w.min*1.35)err('bài mẫu dài',n)});
    const s=D.spk;console.log(' ',id,'nói:',s.p1.map(x=>x.length-1).join('+'),'·',plain(s.p2.s).split(' ').length,'từ ·',s.p3.map(x=>x.length-1).join('+'))}}
console.log(bad?bad+' lỗi':'Đạt');process.exitCode=bad?1:0;
