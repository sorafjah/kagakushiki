// ── 反応式の実験台：玉の図・係数・原子の数の表・組みかえ ──
class Board{
 // o: {c:係数, edit, balls, table, onChange}
 constructor(el,r,o){Object.assign(this,{el,r,o});this.c=[...(o.c||r.a.map(()=>1))];this.ks=spc(r);this.prev=this.ks.map(()=>0);
  const sp=i=>{const k=this.ks[i];return`<div class="sp" data-i="${i}">${o.balls===false?'':`<div class="tray ${SUB[k].mol?'mo':'la'}"><svg aria-hidden="true"><g class="gl"></g><g class="ul"></g></svg></div>`}<div class="spn">${R(SUB[k].n)}</div><div class="fx">${o.edit?`<div class="step"><button type="button" class="up" data-b="up" aria-label="${plain(SUB[k].n)}の係数を増やす">${ic('up')}</button><button type="button" class="num" data-b="num" aria-label="係数を選ぶ"></button><button type="button" class="dn" data-b="dn" aria-label="${plain(SUB[k].n)}の係数を減らす">${ic('down')}</button></div><button type="button" class="fm" data-b="fm">${F(k)}</button>`:`<span class="fm"></span>`}</div></div>`};
  const side=(a,b,c,t)=>`<div class="side ${c}" style="flex-grow:${b-a}"><div class="sl">${R(t)}</div><div class="sr">${Array.from({length:b-a},(_,j)=>sp(a+j)).join('<i class="plus">+</i>')}</div></div>`;
  const n=r.l.length;
  el.innerHTML=`<div class="board n${this.ks.length} ${o.balls===false?'nob':''} ${o.edit?'ed':''}"><div class="eqr">${side(0,n,'L','左（反応の前）')}<i class="arr" aria-label="矢印"><svg viewBox="0 0 60 40"><path d="M4 20H50M36 6L52 20L36 34" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg></i>${side(n,this.ks.length,'R','右（反応の後）')}</div>${o.table===false?'':'<div class="cnt"></div>'}<svg class="fly" aria-hidden="true"></svg></div>`;
  this.root=el.firstElementChild;this.sps=[...this.root.querySelectorAll('.sp')];
  this.root.addEventListener('click',e=>{const b=e.target.closest('[data-b]');if(!b||this.lock)return;const i=+b.closest('.sp').dataset.i;const a=b.dataset.b;if(a==='up')this.set(i,this.c[i]+1);else if(a==='dn')this.set(i,this.c[i]-1);else if(a==='num')this.pad(i,b);else{Sound.soft();toast('右下の小さい数字は変えないよ。変えると、ちがう物質になるよ。')}});
  this.ro=new ResizeObserver(()=>{if(!this.root.isConnected)return this.ro.disconnect();if(!this.flying)this.draw()});this.ro.observe(this.root);this.draw();
 }
 set(i,v){if(v<1||v>MAXC){Sound.soft();toast(v<1?'係数は1より小さくできないよ。':`ここでは${MAXC}まで使えるよ。`);return}if(v===this.c[i])return;Sound.tick(v>this.c[i]);this.c[i]=v;this.draw();this.o.onChange&&this.o.onChange(this.c)}
 setAll(c){this.c=[...c];this.draw()}
 pad(i,b){const old=document.querySelector('.pad');if(old)old.remove();const p=document.createElement('div');p.className='pad';p.innerHTML=Array.from({length:MAXC},(_,k)=>`<button type="button" class="${this.c[i]===k+1?'on':''}">${k+1}</button>`).join('');document.body.append(p);const r=b.getBoundingClientRect(),w=p.offsetWidth,h=p.offsetHeight;p.style.left=Math.max(8,Math.min(innerWidth-w-8,r.left+r.width/2-w/2))+'px';p.style.top=(r.top-h-8>8?r.top-h-8:r.bottom+8)+'px';
  const off=e=>{const t=e.target.closest('.pad button');if(t)this.set(i,+t.textContent);p.remove();document.removeEventListener('click',off,true);if(e.target!==b&&!t)return;e.stopPropagation()};setTimeout(()=>document.addEventListener('click',off,true),0)}
 draw(){
  const {o}=this;this.geo=[];
  if(o.balls!==false){const trays=this.sps.map(s=>s.querySelector('.tray')),dim=trays.map(t=>[Math.max(30,t.clientWidth),Math.max(30,t.clientHeight)]);if(!trays[0].clientWidth)return;
   const fits=this.ks.map((k,i)=>fit(k,this.c[i],dim[i][0]-14,dim[i][1]-14)),sc=Math.min(1.7,...fits.map(f=>f.s));
   this.ks.forEach((k,i)=>{const[w,h]=dim[i],f0=fits[i];// 同じ大きさの玉で、いちばん正方形に近く並べる
    let f=f0,bs=1e9;const b=box(k);for(let c=1;c<=this.c[i];c++){const rows=Math.ceil(this.c[i]/c),tw=b.w*c+(rows>1&&SUB[k].lat?SUB[k].lat.shift:0),th=b.h*rows;if(tw*sc<=w-13&&th*sc<=h-13){const q=Math.max(tw/w,th/h)+(rows*c-this.c[i])*.02;if(q<bs){bs=q;f={cols:c,rows,tw,th}}}}
    const ps=place(k,this.c[i],w,h,sc,f);this.geo[i]={ps,sc};const S=trays[i].firstElementChild;S.setAttribute('viewBox',`0 0 ${w} ${h}`);S.querySelector('.gl').innerHTML=ghosts(k,this.c[i],w,h,sc,f);const ul=S.querySelector('.ul');
    while(ul.children.length>ps.length)ul.lastChild.remove();
    ps.forEach((p,j)=>{let g=ul.children[j],nw=!g;if(nw){g=document.createElementNS('http://www.w3.org/2000/svg','g');ul.append(g);g.setAttribute('class','un'+(this.prev[i]&&!this.quiet?' pop':''))}const vk=p.c%(SUB[k].lat?SUB[k].lat.v.length:1)+'';if(g.dataset.v!==vk){g.dataset.v=vk;g.innerHTML=`<g class="in">${unit(k,p.v)}</g>`}g.style.transform=`translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px) scale(${sc.toFixed(3)})`});
    this.prev[i]=ps.length})}
  this.sps.forEach((s,i)=>{const v=this.c[i];if(o.edit){const n=s.querySelector('.num');n.textContent=v;n.classList.toggle('one',v===1);s.querySelector('.up').classList.toggle('dim',v>=MAXC);s.querySelector('.dn').classList.toggle('dim',v<=1)}else s.querySelector('.fm').innerHTML=F((v>1?v:'')+this.ks[i])});
  const t=this.root.querySelector('.cnt');if(t)t.innerHTML=`<div class="ch">${R('原子の数')}</div>`+count(this.r,this.c).map(x=>{const ok=x.l===x.r;return`<div class="cc ${ok?'ok':''}"><span class="cb">${atomPic(x.e,x.e==='H'?2.1:1.7)}</span><span class="cv"><small>${R('左')}</small><b>${x.l}</b></span><span class="cs">${ok?'＝':'≠'}</span><span class="cv"><small>${R('右')}</small><b>${x.r}</b></span><span class="ct">${ok?ic('ok')+R('そろった'):R(`${x.l<x.r?'左':'右'}が${Math.abs(x.l-x.r)}こ足りない`)}</span></div>`}).join('')}
 // 原子の場所（実験台の左上が原点）
 spots(a,b){const R0=this.root.getBoundingClientRect(),o=[];for(let i=a;i<b;i++){const t=this.sps[i].querySelector('.tray').getBoundingClientRect(),g=this.geo[i];g.ps.forEach((p,u)=>p.v.forEach(([e,x,y])=>o.push({e,u:i+'-'+u,x:t.left-R0.left+p.x+x*g.sc,y:t.top-R0.top+p.y+y*g.sc,s:g.sc})))}return o}
 // 組みかえ：左の原子が、そのまま右の物質になる。1つも増えず、1つも減らない
 play(done){if(this.flying||this.o.balls===false||!this.geo.length)return;const n=this.r.l.length,A=this.spots(0,n),B=this.spots(n,this.ks.length);const pool={};A.forEach(a=>(pool[a.e]=pool[a.e]||[]).push(a));
  const us=[...new Set(B.map(b=>b.u))],mv=B.map(b=>({a:pool[b.e].shift(),b,d:us.indexOf(b.u)}));
  const f=this.root.querySelector('.fly'),W=this.root.clientWidth,H=this.root.clientHeight;f.setAttribute('viewBox',`0 0 ${W} ${H}`);f.innerHTML=mv.map(m=>`<g>${ball(m.b.e,0,0)}</g>`).join('');const gs=[...f.children];
  this.flying=true;this.root.classList.add('fl');const cx=W/2,cy=mv.reduce((s,m)=>s+m.a.y+m.b.y,0)/mv.length/2,port=H>W,span=Math.min(1500,us.length*420),T1=700,T2=1300,tot=T1+span+T2;
  const ez=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;mv.forEach((m,i)=>{const an=i*2.4,q=26+(i%4)*9;m.px=m.a.x+Math.cos(an)*q*m.a.s;m.py=m.a.y+Math.sin(an)*q*m.a.s;m.k=us.length>1?m.d/(us.length-1)*span:0});
  let t0=0;const step=now=>{if(!this.root.isConnected)return;t0=t0||now;const t=now-t0;mv.forEach((m,i)=>{const p=ez(Math.min(1,t/T1)),q=ez(Math.max(0,Math.min(1,(t-T1-m.k)/T2)));const x1=m.a.x+(m.px-m.a.x)*p,y1=m.a.y+(m.py-m.a.y)*p,bend=Math.sin(q*Math.PI)*(port?40:-50);const x=x1+(m.b.x-x1)*q+(port?bend:0),y=y1+(m.b.y-y1)*q+(port?0:bend),s=m.a.s+(m.b.s-m.a.s)*q;gs[i].setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s.toFixed(3)})`)});
   if(t<tot+150)requestAnimationFrame(step);else{this.root.classList.remove('fl');this.root.classList.add('ld');f.innerHTML='';this.flying=false;setTimeout(()=>this.root.classList.remove('ld'),700);Sound.good();done&&done()}};requestAnimationFrame(step)}
}
