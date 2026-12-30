/* ===== fig.js · vẽ biểu đồ cho đề Writing Task 1 =====
   Fig({k:'line'|'bar', t:'tên', x:[mốc], u:'%', max, s:[[tên,[số…]],…]}) · {k:'pie', t, p:[[tên,[[nhãn,số],…]],…]} · {k:'table', t, h:[…], r:[[…],…]} · {k:'flow', t, s:[[bước, việc],…]} · chuỗi HTML thì trả nguyên */
window.Fig=(()=>{
  const W=440,H=300,L=40,T=14,B=34,mk=[(x,y)=>'<circle cx="'+x+'" cy="'+y+'" r="4"/>',(x,y)=>'<rect x="'+(x-3.8)+'" y="'+(y-3.8)+'" width="7.6" height="7.6"/>',(x,y)=>'<path d="M'+x+' '+(y-5)+'l5 8.6h-10z"/>',(x,y)=>'<path d="M'+x+' '+(y-5.4)+'l5.4 5.4-5.4 5.4-5.4-5.4z"/>'];
  const wrap=(f,h)=>'<figure class="figc"><figcaption>'+f.t+'</figcaption>'+h+'</figure>',nice=m=>{const p=10**Math.floor(Math.log10(m));return [.1,.2,.25,.5,1].map(x=>x*p).find(s=>m/s<=6)||p};
  const axis=(f,R)=>{const m=f.max,st=nice(m),y=v=>T+(H-T-B)*(1-v/m);let g='';for(let v=0;v<=m+1e-9;v+=st)g+='<line class="gr'+(v?'':' z')+'" x1="'+L+'" x2="'+(W-R)+'" y1="'+y(v)+'" y2="'+y(v)+'"/><text class="ax" x="'+(L-6)+'" y="'+(y(v)+4)+'" text-anchor="end">'+(+v.toFixed(2))+(f.u==='%'?'%':'')+'</text>';return{y,g}};
  const key=s=>'<div class="fig-k">'+s.map((x,i)=>'<span><i class="c'+(i+1)+'"></i>'+x[0]+'</span>').join('')+'</div>',lab=f=>f.t+'. '+(f.s||[]).map(s=>s[0]+': '+s[1].map((v,i)=>f.x[i]+' '+v+(f.u||'')).join(', ')).join('; ');
  const unit=f=>f.u&&f.u!=='%'?'<p class="fig-u">'+f.u+'</p>':'';
  function line(f){const R=88,{y,g}=axis(f,R),n=f.x.length,x=i=>L+14+(W-L-R-28)*i/(n-1),ends=f.s.map((s,i)=>({i,y:y(s[1][n-1])})).sort((a,b)=>a.y-b.y);
    ends.forEach((e,k)=>{if(k&&e.y-ends[k-1].y<15)e.y=ends[k-1].y+15});
    return unit(f)+'<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+esc(lab(f))+'">'+g+f.x.map((t,i)=>'<text class="ax" x="'+x(i)+'" y="'+(H-12)+'" text-anchor="middle">'+t+'</text>').join('')+
      f.s.map((s,i)=>'<g class="c'+(i+1)+'"><path class="ln-p" d="'+s[1].map((v,j)=>(j?'L':'M')+x(j).toFixed(1)+' '+y(v).toFixed(1)).join('')+'"/>'+s[1].map((v,j)=>mk[i%4](+x(j).toFixed(1),+y(v).toFixed(1))).join('')+'</g>').join('')+
      ends.map(e=>'<text class="lb c'+(e.i+1)+'" x="'+(W-R-4)+'" y="'+(e.y+4)+'">'+f.s[e.i][0]+'</text>').join('')+'</svg>'}
  function bars(f){const {y,g}=axis(f,8),n=f.x.length,gw=(W-L-8)/n,k=f.s.length,bw=Math.min(34,(gw-14)/k);
    return key(f.s)+unit(f)+'<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+esc(lab(f))+'">'+g+f.x.map((t,i)=>{const c=L+gw*(i+.5),two=String(t).split('|');return two.map((z,q)=>'<text class="ax" x="'+c+'" y="'+(H-B+15+q*13)+'" text-anchor="middle">'+z+'</text>').join('')+f.s.map((s,j)=>{const v=s[1][i],X=c-bw*k/2+j*bw;return '<g class="c'+(j+1)+'"><rect x="'+(X+1).toFixed(1)+'" y="'+y(v).toFixed(1)+'" width="'+(bw-2).toFixed(1)+'" height="'+(y(0)-y(v)).toFixed(1)+'" rx="2"/><text class="vl" x="'+(X+bw/2).toFixed(1)+'" y="'+(y(v)-4).toFixed(1)+'" text-anchor="middle">'+v+'</text></g>'}).join('')}).join('')+'</svg>'}
  function pie(f){const names=f.p[0][1].map(x=>[x[0]]);
    return key(names)+'<div class="fig-p">'+f.p.map(([t,d])=>{const sum=d.reduce((a,b)=>a+b[1],0);let a=-Math.PI/2;return '<div><svg viewBox="0 0 200 200" role="img" aria-label="'+esc(t+': '+d.map(x=>x.join(' ')).join(', '))+'">'+d.map(([n,v],i)=>{const b=a+v/sum*2*Math.PI,m=(a+b)/2,P=(r,q)=>(100+r*Math.cos(q)).toFixed(1)+' '+(100+r*Math.sin(q)).toFixed(1),h='<g class="c'+(i+1)+'"><path d="M100 100L'+P(92,a)+'A92 92 0 '+(v/sum>.5?1:0)+' 1 '+P(92,b)+'Z"/><text class="in" x="'+P(v/sum>.09?62:80,m).split(' ')[0]+'" y="'+(+P(v/sum>.09?62:80,m).split(' ')[1]+5)+'" text-anchor="middle">'+v+'%</text></g>';a=b;return h}).join('')+'</svg><p>'+t+'</p></div>'}).join('')+'</div>'}
  const table=f=>'<div class="tw"><table class="fit"><thead><tr>'+f.h.map(x=>'<th>'+x+'</th>').join('')+'</tr></thead><tbody>'+f.r.map(r=>'<tr>'+r.map((x,i)=>i?'<td class="num">'+x+'</td>':'<td>'+x+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
  /* các bước của một quy trình */
  const flow=f=>'<ol class="fig-f">'+f.s.map(([a,b])=>'<li><b>'+a+'</b><span>'+b+'</span></li>').join('')+'</ol>';
  return f=>!f?'':typeof f==='string'?f:Array.isArray(f)?f.map(window.Fig).join(''):wrap(f,{line,bar:bars,pie,table,flow}[f.k](f))})();
