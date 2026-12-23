// ── 画面 ──
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const KEY='kagakushiki-v1';
const S0={ruby:true,snd:true,intro:false,lv:1,num:5,weak:{},ok:{},made:{},bal:{},seen:{}};
let S={...S0};try{S={...S0,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
// 音（画面にさわったときに用意する）
const Sound={cx:null,wake(){try{this.cx=this.cx||new(window.AudioContext||window.webkitAudioContext)();if(this.cx.state!=='running')this.cx.resume()}catch(e){}},
 n(f,t=0,d=.12,v=.12,ty='sine'){if(!S.snd||!this.cx)return;try{const c=this.cx,o=c.createOscillator(),g=c.createGain(),a=c.currentTime+t;o.type=ty;o.frequency.value=f;g.gain.setValueAtTime(0,a);g.gain.linearRampToValueAtTime(v,a+.012);g.gain.exponentialRampToValueAtTime(.0008,a+d);o.connect(g).connect(c.destination);o.start(a);o.stop(a+d+.03)}catch(e){}},
 tap(){this.n(620,0,.07,.06)},tick(u){this.n(u?740:560,0,.09,.09,'triangle')},soft(){this.n(300,0,.16,.07)},pop(){this.n(520,0,.08,.1);this.n(780,.05,.1,.08)},good(){[523,659,784,1047].forEach((f,i)=>this.n(f,i*.09,.28,.1,'triangle'))},near(){this.n(392,0,.16,.07);this.n(349,.13,.22,.07)}};
let act={},cur=home,toastT=0;
function toast(t){const e=$('#toast');e.innerHTML=R(t);e.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove('on'),3200)}
const now=t=>{const e=$('#now span');if(e.dataset.t===t)return;e.dataset.t=t;e.innerHTML=R(t);const b=$('#now');b.classList.remove('chg');void b.offsetWidth;b.classList.add('chg')};
function screen(html,{now:n,back,on={},cls=''}){$$('.pad').forEach(p=>p.remove());$('#toast').classList.remove('on');act=on;const m=$('#main');m.className=cls;m.innerHTML=html;$('#back').hidden=!back;$('#back').onclick=()=>{Sound.tap();back()};now(n)}
const B=(a,arg,t,cls='sub',icon='',after=1)=>`<button type="button" class="b ${cls}" data-act="${a}" data-arg="${arg}">${icon&&!after?ic(icon):''}<span>${R(t)}</span>${icon&&after?ic(icon):''}</button>`;
const dots=(n,i)=>`<div class="dots" aria-hidden="true">${Array.from({length:n},(_,k)=>`<i class="${k===i?'on':k<i?'was':''}"></i>`).join('')}</div>`;
const ST={el:['元素記号',1],fm:['化学式',2],eq:['化学反応式',3]};
const tag=c=>`<em class="stg s${ST[c][1]}">${ST[c][1]}<i>${R('段階目')}</i></em>`;

// ── はじめの画面 ──
const heroEq=()=>`<div class="hero" aria-hidden="true"><span>${still('H2',2,150,120,1.25,'h2')}<b>${F('2H2')}</b></span><i class="op">+</i><span>${still('O2',1,110,120,1.25)}<b>${F('O2')}</b></span><i class="op">→</i><span>${still('H2O',2,170,120,1.25,'h2')}<b>${F('2H2O')}</b></span></div>`;
function home(){cur=home;const wk=Object.keys(S.weak).length;
 screen(`<div class="scroll wrap"><h1>${R('化学式と化学反応式')}</h1>${heroEq()}
 <div class="gates"><button class="gate" data-act="watch"><span class="gp">${svg(240,150,`<rect x="26" y="12" width="188" height="112" rx="10" fill="#fff" ${st}/><g transform="translate(120 66) scale(1.3)">${unit('H2O',SUB.H2O.m)}</g><path d="M80 142H160M120 124V142" ${st}/>`)}</span><strong>${R('見るだけ')}</strong><small>${R('図で説明を見るよ')}</small></button>
 <button class="gate" data-act="play"><span class="gp">${svg(240,150,`<g transform="translate(76 84) scale(1.35)">${ball('O',0,0)}</g><g transform="translate(176 44) scale(1.35)">${ball('H',0,0)}</g><path d="M150 58L116 74" ${st} stroke-dasharray="2 10"/>${HAND(176,58)}`)}</span><strong>${R('さわって試す')}</strong><small>${R('原子や係数を動かすよ')}</small></button>
 <button class="gate" data-act="quiz"><span class="gp">${svg(240,150,`<rect x="44" y="12" width="152" height="126" rx="10" fill="#fff" ${st}/><circle cx="72" cy="46" r="11" fill="#fff" ${st}/><circle cx="72" cy="80" r="11" fill="#2a7a57" ${st}/><circle cx="72" cy="114" r="11" fill="#fff" ${st}/><path d="M98 46H170M98 80H156M98 114H164" stroke="#b9c7cf" stroke-width="10" stroke-linecap="round"/>`)}</span><strong>${R('問題')}</strong><small>${R(wk?`苦手が${wk}こあるよ`:'覚えたか、確かめるよ')}</small></button></div>
 <div class="homef"><button class="lnk" data-act="adult">${R('先生・家の人へ')}</button></div></div>`,
 {now:'やりたいものを選んでね',cls:'home',on:{watch:watchMenu,play:playMenu,quiz:quizMenu,adult}})}
const menuCard=(a,arg,pic,cat,t,s,done)=>`<button class="card" data-act="${a}" data-arg="${arg}"><span class="cp">${pic}</span><span class="cx">${cat?tag(cat):''}<strong>${R(t)}</strong><small>${R(s)}</small></span>${done?`<em class="dnb">${ic('ok')}${R(done)}</em>`:''}</button>`;
const picEl=()=>`<span class="trio">${['H','O','Cu'].map(e=>atomPic(e,1.7)).join('')}</span>`,picFm=()=>`<span class="bigf">${F('H2O')}</span>${still('H2O',1,150,100,1.7)}`,picEq=()=>`<span class="bigf">${EQ('2Cu+O2→2CuO')}</span>`;

// ── 見るだけ ──
const row=a=>`<div class="fig row">${a.map(([p,c])=>`<figure>${p}<figcaption>${c}</figcaption></figure>`).join('')}</div>`;
const big=h=>`<div class="fig">${h}</div>`;
const tile=(k,n,t,w=250,h=190)=>[`<span class="tl ${SUB[k].mol?'mo':'la'}">${still(k,n,w,h,1.9)}</span>`,`${F(k)}<small>${R(t||SUB[k].n)}</small>`];
const bd=(c,o={})=>({b:RX[0],c,o});
const CH=[
 {cat:'el',n:'元素記号',s:'原子の種類を表す記号',pic:picEl,p:[
  {t:'物質は、原子という、とても小さい粒が集まってできているよ。',v:()=>big(svg(560,330,`<ellipse cx="120" cy="96" rx="58" ry="74" fill="#eb9150" ${st}/>`+P('M110 168L130 168 144 306 96 306Z','#eb9150')+P('M96 60Q104 40 122 38')+`<path d="M140 120L300 40M140 132L300 292" stroke="${INK}" stroke-width="3" stroke-dasharray="4 9"/><circle cx="140" cy="126" r="9" fill="none" ${st}/><clipPath id="cp1"><circle cx="400" cy="166" r="142"/></clipPath><circle cx="400" cy="166" r="142" fill="#fff"/><g clip-path="url(#cp1)">${Array.from({length:42},(_,i)=>ball('Cu',+(262+(i%7)*47+(Math.floor(i/7)%2?23:0)).toFixed(1),+(30+Math.floor(i/7)*54).toFixed(1),0,24)).join('')}</g><circle cx="400" cy="166" r="142" fill="none" stroke="${INK}" stroke-width="7"/>`))},
  {t:'原子の種類のことを、元素というよ。約120種類あるよ。',v:()=>big(`<div class="egrid">${ELS.map(e=>atomPic(e,1.7)).join('')}<b>…</b></div>`)},
  {t:'元素は、元素記号で表すよ。世界中で同じ記号を使うよ。',v:()=>row(['H','O','C','Fe'].map(e=>[atomPic(e,1.75),`${F(e)}<small>${R(EL[e][0])}</small>`]))},
  {t:'2文字の記号は、1文字目を大文字、2文字目を小文字で書くよ。',v:()=>big(`<div class="spell"><div class="yes"><b>C<u>u</u></b><span>${ic('ok')}${R('銅')}</span></div><div class="no"><b>CU</b><span>${ic('close')}${R('違うよ')}</span></div><div class="no"><b>cu</b><span>${ic('close')}${R('違うよ')}</span></div></div>`)},
  {t:'玉の色や大きさは、見分けるための図だよ。本物の原子に、この色はついていないよ。',v:()=>row([[atomPic('O',1.75),R('このアプリの酸素原子')],[atomPic('H',1.75),R('このアプリの水素原子')]])}]},
 {cat:'fm',n:'化学式',s:'物質を元素記号と数字で表す',pic:picFm,p:[
  {t:'原子がいくつか結びついた粒を、分子というよ。',v:()=>row([tile('H2',1,'水素の分子'),tile('O2',1,'酸素の分子'),tile('H2O',1,'水の分子')])},
  {t:'物質を元素記号と数字で表した式を、化学式というよ。右下の小さい数字は、原子の数だよ。',v:()=>big(`<div class="anno">${still('H2O',1,260,170,2.4)}<div class="af"><span class="f"><i class="k1">H<sub>2</sub></i><i class="k2">O</i></span><p class="k1">${R('[H]が2こ')}</p><p class="k2">${R('[O]が1こ（1は書かないよ）')}</p></div></div>`)},
  {t:'水素や酸素の気体は、原子が2こ結びついた分子だよ。だから[H2]、[O2]と書くよ。',v:()=>row([tile('H2',3,'水素（気体）'),tile('O2',3,'酸素（気体）')])},
  {t:'銅や鉄は、分子をつくらないよ。同じ原子がたくさん並んでいるよ。元素記号1つで表すよ。',v:()=>row([tile('Cu',6,'銅'),tile('Fe',6,'鉄')])},
  {t:'塩化ナトリウムや酸化銅も、分子をつくらないよ。2種類の原子が1：1の比で並んでいるよ。',v:()=>row([tile('NaCl',4),tile('CuO',4)])},
  {t:'1種類の元素でできた物質を単体、2種類以上の元素でできた物質を化合物というよ。',v:()=>big(`<div class="two"><div><h3>${R('単体')}</h3>${row([tile('O2',1),tile('Cu',4)])}</div><div><h3>${R('化合物')}</h3>${row([tile('H2O',1),tile('NaCl',2)])}</div></div>`)},
  {t:'右下の数字を変えると、ちがう物質になるよ。',v:()=>row([tile('H2O',1,'水'),tile('H2O2',1,'過酸化水素')])}]},
 {cat:'eq',n:'化学反応式のつくり方',s:'水素と酸素から水ができる反応',pic:picEq,p:[
  {t:'水素と酸素が反応すると、水ができるよ。反応の前と後を、矢印でつなぐよ。',v:()=>big(`<div class="words">${R('水素')}<i class="op">+</i>${R('酸素')}<i class="op">→</i>${R('水')}</div>`)},
  {t:'それぞれの物質を、化学式で書くよ。',...bd([1,1,1],{table:false})},
  {t:'左と右の、原子の数を比べるよ。[O]が、右に1こ足りないね。',...bd([1,1,1])},
  {t:'水の分子を2こにするよ。[O]がそろったよ。でも、[H]が左に2こ足りないね。',...bd([1,1,2])},
  {t:'水素の分子も2こにするよ。左右の原子の数が、全部そろったよ。',...bd([2,1,2])},
  {t:'化学式の前につけた数字を、係数というよ。分子の数を表すよ。係数の1は書かないよ。',v:()=>big(`<div class="anno co2">${still('H2O',2,300,170,2)}<div class="af"><span class="f"><b class="co k1">2</b>H<sub>2</sub>O</span><p class="k1">${R('係数：水の分子が2こ')}</p></div></div>`)},
  {t:'数を合わせるときに変えるのは、係数だけだよ。右下の小さい数字は変えないよ。',v:()=>big(`<div class="spell col"><div class="yes"><b class="eq">${EQ('2H2+O2→2H2O')}</b><span>${ic('ok')}${R('係数を変えた')}</span></div><div class="no"><b class="eq">${EQ('H2+O2→H2O2')}</b><span>${ic('close')}${R('水ではなく、過酸化水素になってしまうよ')}</span></div></div>`)},
  {t:'化学変化では、原子の組み合わせが変わるよ。原子の種類と数は変わらないよ。',...bd([2,1,2]),fly:1}]}
];
function watchMenu(){cur=watchMenu;screen(`<div class="scroll wrap"><div class="cards c2">${CH.map((c,i)=>menuCard('go',i,c.pic(),c.cat,c.n,c.s,S.seen[i]&&'見たよ')).join('')}${menuCard('fly','',still('CuO',2,440,150,1.5,'still sl'),null,'原子の組みかえを見る','いろいろな反応を動く図で見る',S.seen.fly&&'見たよ')}</div></div>`,{now:'見たい説明を選んでね',back:home,on:{go:i=>watch(+i,0),fly:()=>flyMenu()}})}
function watch(i,p){cur=()=>watch(i,p);const c=CH[i],g=c.p[p],end=p===c.p.length-1;if(end){S.seen[i]=1;save()}
 screen(`<div class="show"><div class="vis">${g.b?'<div class="bh"></div>':g.v()}</div><div class="say">${dots(c.p.length,p)}<p class="big">${R(g.t)}</p><div class="foot">${g.fly?B('fly','','もう一度見る','sub','undo',0):''}${p?B('p',p-1,'前へ','sub','back',0):''}${end?(i<2?B('w',i+1,'次の説明','main','next'):B('m','','説明を選ぶ','main')):B('p',p+1,'次へ','main','next')}</div></div></div>`,
 {now:`「${c.n}」の説明を見ているよ`,back:watchMenu,cls:'watch',on:{p:x=>watch(i,+x),w:x=>watch(+x,0),m:watchMenu,fly:()=>bb&&bb.play()}});
 let bb=null;if(g.b){bb=new Board($('.bh'),g.b,{c:g.c,...g.o});if(g.fly)setTimeout(()=>bb.root.isConnected&&bb.play(),600)}}
const rxCard=(a,done)=>(r,i)=>`<button class="rx" data-act="${a}" data-arg="${i}"><strong>${R(r.n)}</strong><small>${r.l.map(k=>R(SUB[k].n)).join(' + ')} → ${r.r.map(k=>R(SUB[k].n)).join(' + ')}</small>${done(r)}</button>`;
function flyMenu(){cur=flyMenu;screen(`<div class="scroll wrap"><div class="rxs">${RX.map(rxCard('go',()=>'')).join('')}</div></div>`,{now:'見たい反応を選んでね',back:watchMenu,on:{go:i=>fly(+i)}})}
function fly(i){cur=()=>fly(i);const r=RX[i];S.seen.fly=1;save();screen(`<div class="show wide"><div class="vis"><div class="bh"></div></div><div class="say"><p class="big">${R(r.w)}</p><div class="foot">${i?B('g',i-1,'前へ','sub','back',0):''}${B('r','','もう一度見る','sub','undo',0)}${i<RX.length-1?B('g',i+1,'次の反応','main','next'):B('m','','反応を選ぶ','main')}</div></div></div>`,{now:`「${r.n}」の原子の動きを見てね`,back:flyMenu,cls:'watch',on:{g:x=>fly(+x),r:()=>b.play(),m:flyMenu}});
 const b=new Board($('.bh'),r,{c:r.a});setTimeout(()=>b.root.isConnected&&b.play(),700)}

// ── さわって試す ──
function playMenu(){cur=playMenu;const m=Object.keys(S.made).length,b=Object.keys(S.bal).length;screen(`<div class="scroll wrap"><div class="cards c3">${menuCard('a','',picEl(),'el','元素記号カード','カードをめくって覚える')}${menuCard('b','',picFm(),'fm','原子で化学式','原子の玉を組み合わせる',m&&`${GOALS.length}こ中${m}こできた`)}${menuCard('c','',picEq(),'eq','係数を合わせる','左右の原子の数をそろえる',b&&`${RX.length}こ中${b}こできた`)}</div></div>`,{now:'試したいものを選んでね',back:home,on:{a:()=>cards(),b:()=>build(S.goal||0),c:rxMenu}})}
// 1 元素記号カード
let cardE='H',hide=false,open=true;
function cards(){cur=cards;
 screen(`<div class="ecards"><div class="det"></div><div class="lst"><div class="tgl" role="group"><button data-act="h" data-arg="0">${R('名前を見る')}</button><button data-act="h" data-arg="1">${R('名前をかくす')}</button></div><div class="eg scroll">${ELS.map(e=>`<button class="ec" data-act="e" data-arg="${e}">${atomPic(e,1.7)}<small>${R(EL[e][0])}</small></button>`).join('')}</div></div></div>`,
 {now:'',back:playMenu,cls:'cardsS',on:{e:e=>{cardE=e;open=!hide;Sound.tap();up()},h:v=>{hide=v==='1';open=!hide;up()},s:()=>{open=true;Sound.pop();up()},g:d=>{cardE=ELS[(ELS.indexOf(cardE)+ +d+ELS.length)%ELS.length];open=!hide;up()}}});
 const up=()=>{const e=cardE;now(hide?(open?'合っていたかな？ 次のカードも試してね':'名前を思い出してから、答えを見てね'):'カードを押して、元素記号と名前を覚えてね');$('.lst').classList.toggle('hid',hide);$$('.tgl button').forEach((b,i)=>b.classList.toggle('on',(i===1)===hide));$$('.ec').forEach(b=>b.classList.toggle('on',b.dataset.arg===e));
  $('.det').innerHTML=`<div class="dc ${open?'':'cl'}"><div class="dt"><span class="ds">${e}</span>${atomPic(e,1.75)}</div>${open?`<h2>${R(EL[e][0])}</h2><div class="dp">${exPic(e)}</div><p>${R(EX[e][0]+'。')}</p>`:`<h2>？</h2>${B('s','','答えを見る','main')}`}</div><div class="foot">${B('g',-1,'前へ','sub','back',0)}${B('g',1,'次へ','sub','next')}</div>`};up()}
// 2 原子で化学式
const GOALS=['H2','O2','H2O','CO2','N2','Cl2','HCl','NH3','CH4','H2O2','Cu','Fe','Mg','Ag','C','S','NaCl','CuO','MgO','FeS','Ag2O','NaHCO3','Na2CO3'];
function build(gi){cur=()=>build(gi);S.goal=gi;save();const G=GOALS[gi];let atoms=[],id=0,done=false,hint=false;
 screen(`<div class="bld"><div class="goal scroll"></div><div class="lab"><svg class="ls" aria-hidden="true"><g class="gl"></g><g class="hl"></g><g class="al"></g></svg><div class="res" role="status"></div><button class="b sub clr" data-act="c">${ic('undo')}<span>${R('全部外す')}</span></button></div><div class="pal">${EL11.map(e=>`<button class="pa" data-e="${e}" aria-label="${EL[e][0]}原子を入れる">${atomPic(e,1.7)}<small>${R(EL[e][0])}</small></button>`).join('')}</div></div>`,
 {now:'',back:playMenu,cls:'build',on:{c:()=>{if(!atoms.length)return;atoms=[];Sound.soft();draw()},n:x=>build((+x+GOALS.length)%GOALS.length),l:list,h:()=>{hint=true;goal()}}});
 const goal=()=>{const s=SUB[G];$('.goal').innerHTML=`<div class="gh1"><span class="gl1">${R('つくるもの')}</span><button class="b sub sm" data-act="l"><span>${R('物質を選ぶ')}</span></button></div><div class="gn"><b>${F(G)}</b><strong>${R(gasName(G))}</strong></div>${done?`<p class="okp">${ic('ok')}${R('できたね！')}</p><p>${R(describe(G))}</p><p class="kinds"><em>${R(s.single?'単体':'化合物')}</em><em>${R(s.mol?'分子をつくる':'分子をつくらない')}</em></p>`:hint?`<p>${R(s.mol?`1つの分子に、${atomWords(G)}だよ。`:s.single?`[${G}]を1こ入れてね。分子をつくらないから、数字はつかないよ。`:`${atomWords(G)}の比だよ。`)}</p>`:`<p>${R('化学式を見て、下の原子を入れてね。')}</p>`}<div class="foot">${B('n',gi-1,'前へ','sub','back',0)}${!done&&!hint?B('h','','ヒント','sub'):''}${B('n',gi+1,'次へ',done?'main':'sub','next')}</div>`};
 function list(){const m=document.createElement('div');m.className='modal';m.innerHTML=`<div class="mb"><h2>${R('つくる物質を選んでね')}</h2><div class="gls scroll">${GOALS.map((k,i)=>`<button data-act="n" data-arg="${i}" class="${i===gi?'on':''}"><b>${F(k)}</b><small>${R(SUB[k].n)}</small>${S.made[k]?`<em>${ic('ok')}</em>`:''}</button>`).join('')}</div>${B('x','','閉じる')}</div>`;$('#main').append(m);act.x=()=>m.remove()}
 const L=$('.ls');
 function draw(){const w=L.clientWidth,h=L.clientHeight;if(!w)return;L.setAttribute('viewBox',`0 0 ${w} ${h}`);const cnt={};atoms.forEach(a=>cnt[a.e]=(cnt[a.e]||0)+1);const f=find(cnt,G),res=$('.res');let pos=[],sc=1.8,gh='',hl='';const tp=h<230?30:78,uh=h-tp-26;
  if(f.t==='ok'){const ft=fit(f.k,f.d,(w-40)*(SUB[f.k].mol?.95:.6),uh*(SUB[f.k].mol?.95:.72));sc=Math.min(2.3,ft.s);const ps=place(f.k,f.d,w,h+tp-26,sc,ft);ps.forEach(p=>p.v.forEach(([e,x,y])=>pos.push({e,x:p.x+x*sc,y:p.y+y*sc})));gh=ghosts(f.k,f.d,w,h+tp-26,sc,ft,1);if(SUB[f.k].mol)hl=ps.map(p=>`<g transform="translate(${p.x} ${p.y}) scale(${sc})">${halo(p.v)}</g>`).join('')}
  else{const n=atoms.length,c=Math.ceil(Math.sqrt(n*w/Math.max(80,uh))),r=Math.ceil(n/c)||1;sc=Math.min(1.8,(w-30)/c/54,uh/r/54);atoms.forEach((a,i)=>{const rr=Math.floor(i/c),k=rr===r-1?n-rr*c:c;pos.push({e:a.e,x:w/2+(i%c-(k-1)/2)*54*sc,y:tp+uh/2+(rr-(r-1)/2)*54*sc})})}
  if(f.t==='ok'){const free=[...pos];pos=atoms.map(a=>{let bi=0,bd=1e9;free.forEach((p,i)=>{if(p.e!==a.e)return;const d=a.x==null?0:(p.x-a.x)**2+(p.y-a.y)**2;if(d<bd){bd=d;bi=i}});return free.splice(bi,1)[0]})}
  $('.gl',L).innerHTML=gh;$('.hl',L).innerHTML=hl;const A=$('.al',L);[...A.children].forEach(g=>{if(!atoms.some(a=>a.id===+g.dataset.id))g.remove()});
  atoms.forEach((a,i)=>{let g=A.querySelector(`[data-id="${a.id}"]`);const p=pos[i];if(!g){g=document.createElementNS('http://www.w3.org/2000/svg','g');g.dataset.id=a.id;g.innerHTML=ball(a.e,0,0);A.append(g);g.style.transform=`translate(${a.fx??p.x}px,${a.fy??h-10}px) scale(${sc})`;g.getBoundingClientRect()}a.x=p.x;a.y=p.y;g.style.transform=`translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px) scale(${sc.toFixed(3)})`});
  $('.clr').hidden=!atoms.length;$('.lab').classList.toggle('la',f.t==='ok'&&!SUB[f.k].mol);
  const was=done;if(f.t==='ok'&&f.k===G)done=true;
  res.className='res '+f.t;
  res.innerHTML=f.t==='ok'?`<b>${F(f.k)}</b><span>${R(SUB[f.k].mol?(f.d>1?`${SUB[f.k].n}の分子が${f.d}こ`:`${SUB[f.k].n}の分子`):SUB[f.k].n+(f.d>1?'（比はそのままだよ）':''))}</span>`:f.t==='near'?`<span>${R(Object.entries(f.miss).map(([e,n])=>`[${e}]が${n}こ`).join('、')+`${f.k===G?' 足りないよ':` で、${SUB[f.k].n}になるよ`}`)}</span>`:f.t==='no'?`<span>${R('この組み合わせは、ここにはないよ。玉を押すと外せるよ')}</span>`:`<span>${R('ここに原子を入れてね')}</span>`;
  if(done&&!was){S.made[G]=1;save();Sound.good()}
  goal();now(done?'できたね。次の物質もつくってみてね':`原子を入れて、${gasName(G)}をつくってね`)}
 const add=(e,x,y)=>{if(done&&atoms.length&&find(atoms.reduce((o,a)=>(o[a.e]=(o[a.e]||0)+1,o),{}),G).k===G&&atoms.length>=12||atoms.length>=12){toast('原子は12こまで入れられるよ。');return}atoms.push({e,id:++id,fx:x,fy:y});Sound.pop();draw()};
 // 押しても、引っぱっても入る
 $$('.pa').forEach(b=>{b.addEventListener('pointerdown',ev=>{ev.preventDefault();const e=b.dataset.e,sx=ev.clientX,sy=ev.clientY;let gho=null;b.classList.add('dw');
   const mv=v=>{if(v.pointerId!==ev.pointerId)return;if(!gho&&Math.hypot(v.clientX-sx,v.clientY-sy)>8){gho=document.createElement('div');gho.className='gho';gho.innerHTML=atomPic(e,1.7);document.body.append(gho)}if(gho)gho.style.transform=`translate(${v.clientX-38}px,${v.clientY-56}px)`};
   const end=v=>{if(v.pointerId!==ev.pointerId)return;removeEventListener('pointermove',mv);removeEventListener('pointerup',end);removeEventListener('pointercancel',end);b.classList.remove('dw');const r=L.getBoundingClientRect();if(gho){gho.remove();if(v.type==='pointerup'&&v.clientX>r.left&&v.clientX<r.right&&v.clientY-18>r.top&&v.clientY-18<r.bottom)add(e,v.clientX-r.left,v.clientY-18-r.top)}else if(v.type==='pointerup')add(e)};
   addEventListener('pointermove',mv);addEventListener('pointerup',end);addEventListener('pointercancel',end)});
  b.addEventListener('keydown',ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();add(b.dataset.e)}})});
 $('.al',L).addEventListener('click',ev=>{const g=ev.target.closest('[data-id]');if(!g)return;atoms=atoms.filter(a=>a.id!==+g.dataset.id);Sound.soft();draw()});
 const ro=new ResizeObserver(()=>L.isConnected?draw():ro.disconnect());ro.observe(L);draw()}
// 3 係数を合わせる
function rxMenu(){cur=rxMenu;screen(`<div class="scroll wrap"><div class="rxs">${RX.map(rxCard('go',r=>S.bal[r.k]?`<em class="dnb">${ic('ok')}${R('できた')}</em>`:'')).join('')}</div></div>`,{now:'反応を選んでね',back:playMenu,on:{go:i=>bal(+i)}})}
function bal(i){cur=()=>bal(i);const r=RX[i];let hint=null,ok=false,flown=false;
 screen(`<div class="balS"><div class="rn"><strong>${R(r.n)}</strong><span>${R(r.w)}</span></div><div class="bh"></div><div class="msg"></div></div>`,{now:'',back:rxMenu,cls:'bal',on:{h:()=>{hint=nextStep(r,b.c);up()},z:()=>{hint=null;b.setAll(r.a.map(()=>1));Sound.soft();up()},f:()=>{b.lock=true;b.play(()=>{b.lock=false;flown=true;up()})},g:x=>bal(+x),m:rxMenu}});
 const up=()=>{const was=ok;ok=solved(r,b.c);const g=b.c.reduce(gcd),ev=even(r,b.c),m=$('.msg');let t,bs='';
  if(ok){S.bal[r.k]=1;save();t=flown?'原子の組み合わせが変わったよ。原子の種類と数は、前と後で同じだよ。':`左右の原子の数がそろったよ！`;bs=B('f','',flown?'もう一度見る':'組みかえを見る',flown?'sub':'main','play')+(i<RX.length-1?B('g',i+1,'次の反応',flown?'main':'sub','next'):B('m','','反応を選ぶ',flown?'main':'sub'));now(flown?'次の反応も試してみてね':'そろったね。原子の組みかえを見てね')}
  else{t=ev?`数はそろっているよ。でも、係数を全部${g}で割ると、もっと簡単な整数になるよ。`:hint?(hint.over?'「はじめに戻す」を押して、1からやってみてね。':`[${hint.e}]が${hint.left?'左':'右'}に${hint.d}こ足りないね。[${b.ks[hint.i]}]の係数を増やしてみてね。`):r.a.every(x=>x===1)&&b.c.every(x=>x===1)?'':'化学式の前の数字を、▲▼で変えてね。';bs=B('h','','ヒント','sub')+B('z','','はじめに戻す','sub','undo',0);now('係数を変えて、左右の原子の数をそろえてね')}
  m.className='msg '+(ok?'ok':ev?'half':'');m.innerHTML=`<div class="mt">${ok?`<b class="fin">${ic('ok')}${EQ(eqStr(r,b.c))}</b>`:''}<p>${R(t)}</p></div><div class="foot">${bs}</div>`;b.sps.forEach((s,k)=>s.classList.toggle('tip',!ok&&hint&&hint.i===k));if(ok&&!was)Sound.good()};
 const b=new Board($('.bh'),r,{edit:true,onChange:()=>{hint=null;flown=false;up()}});up()}

// ── 問題 ──
const LV=['やさしい','ふつう','難しい'],LVT=['よく使う元素と物質。図と、原子の数の{表|ひょう}があるよ。','全部の元素と物質。反応式は図だけだよ。','全部の元素と物質。図も{表|ひょう}もないよ。'];
const weakOf=c=>Object.keys(S.weak).filter(k=>!c||k.startsWith(c+':'));
function quizMenu(){cur=quizMenu;const all=weakOf().length;
 screen(`<div class="scroll wrap"><div class="cards c3 qz">${Object.keys(ST).map(c=>{const ks=keysOf(c,S.lv),n=ks.filter(k=>S.ok[c+':'+k]&&!S.weak[c+':'+k]).length,w=weakOf(c).length;return`<div class="qc"><button class="card" data-act="q" data-arg="${c}"><span class="cp">${{el:picEl,fm:picFm,eq:picEq}[c]()}</span><span class="cx">${tag(c)}<strong>${R(ST[c][0])}</strong><small>${R(`${ks.length}こ中${n}こ できた`)}</small><span class="bar"><i style="width:${n/ks.length*100}%"></i></span></span></button><button class="wk" data-act="w" data-arg="${c}" ${w?'':'disabled'}>${R(w?`苦手だけ（${w}こ）`:'苦手はないよ')}</button></div>`}).join('')}</div>
 <div class="qx">${B('q','mix','3つを混ぜて出す','sub')}${all?B('w','','苦手を全部まとめて','sub'):''}</div>
 <div class="set"><div class="sr1"><span>${R('難しさ')}</span><div class="tgl">${LV.map((t,i)=>`<button data-act="lv" data-arg="${i+1}" class="${S.lv===i+1?'on':''}">${R(t)}</button>`).join('')}</div></div><p>${R(LVT[S.lv-1])}</p><div class="sr1"><span>${R('問題の数')}</span><div class="hst"><button data-act="nm" data-arg="-1" aria-label="減らす">${ic('down')}</button><input id="num" type="text" inputmode="numeric" maxlength="2" value="${S.num}" aria-label="問題の数"><button data-act="nm" data-arg="1" aria-label="増やす">${ic('up')}</button></div></div></div></div>`,
 {now:'問題を選んでね',back:home,on:{q:c=>startQ(c),w:c=>startQ(c||'mix',weakOf(c)),lv:v=>{S.lv=+v;save();re()},nm:d=>{S.num=Math.max(1,Math.min(20,S.num+ +d));save();$('#num').value=S.num}}});
 const re=()=>{const y=$('.wrap').scrollTop;quizMenu();$('.wrap').scrollTop=y};
 $('#num').addEventListener('change',e=>{const v=parseInt(e.target.value.replace(/[０-９]/g,c=>String.fromCharCode(c.charCodeAt(0)-65248)));S.num=v>=1?Math.min(20,v):S.num;e.target.value=S.num;save()})}
function startQ(cat,only){const mk=a=>a.map(id=>{const[c,k]=id.split(':');return makeQ(c,k,S.lv)});let ids;
 if(only)ids=shuf(only).slice(0,Math.max(S.num,1));
 else{const pool=c=>{const k=shuf(keysOf(c,S.lv)).map(x=>c+':'+x);return k.sort((a,b)=>(S.ok[a]?1:0)-(S.ok[b]?1:0)+(S.weak[b]?1:0)-(S.weak[a]?1:0))};// まだの所・苦手な所を先に
  if(cat==='mix'){const p=Object.keys(ST).map(pool);ids=[];for(let i=0;ids.length<S.num;i++)ids.push(p[i%3][Math.floor(i/3)%p[i%3].length])}else{const p=pool(cat);ids=Array.from({length:S.num},(_,i)=>p[i%p.length])}ids=cat==='mix'?ids:shuf(ids)}
 ask(mk(ids),0,[],only?'苦手':cat==='mix'?'全部':ST[cat][0])}
const showQ=q=>{const s=q.show;if(!s)return'';if(s.f)return`<span class="qf ${q.cat==='el'?'sq':''}">${F(s.f)}</span>`;if(s.pic)return exPic(s.pic,'qe');if(s.word)return`<span class="qw">${R(s.word)}</span>`;if(s.ball)return`<span class="tl ${SUB[s.ball].mol?'mo':'la'}">${still(s.ball,s.n,330,200,2)}</span>`+(q.type==='sym'?'':`<span class="qf">${F((s.n>1?s.n:'')+s.ball)}</span>`);if(s.words)return`<span class="qw">${s.words.l.map(k=>R(SUB[k].n)).join('<i class="op">+</i>')}<i class="op">→</i>${s.words.r.map(k=>R(SUB[k].n)).join('<i class="op">+</i>')}</span>`};
function ask(qs,i,log,name){const q=qs[i];cur=()=>ask(qs,i,log,name);let tries=0,over=false,b=null;const isB=q.kind==='bal';
 const lab=c=>q.kind==='f'?F(c):q.kind==='eq'?`<span class="eq">${EQ(c)}</span>`:R(c);
 screen(`<div class="ask ${isB?'isb':''} k-${q.kind}"><div class="qh"><span class="qn">${i+1}<i>/${qs.length}</i></span>${dots(qs.length,i)}<span class="qt">${R(name)}</span></div>${isB?`<div class="rn"><strong>${R(q.r.n)}</strong><span>${R(q.r.w)}</span></div><div class="bh"></div>`:`<h2 class="qq">${R(q.q)}</h2><div class="qb"><div class="qv">${showQ(q)}</div><div class="chs n${q.c.length}">${q.c.map((c,k)=>`<button data-act="a" data-arg="${k}"><span class="mk"></span>${lab(c)}</button>`).join('')}</div></div>`}<div class="msg"></div></div>`,
 {now:isB?q.q:'答えを1つ選んでね',back:()=>quizMenu(),cls:'quiz',on:{a:k=>ans(+k),c:()=>ans(solved(q.r,b.c)?1:0),h:()=>{tip(q.kind==='bal'?bh():q.hint,'')},n:()=>i<qs.length-1?ask(qs,i+1,log,name):result(qs,log,name)}});
 const bh=()=>{const n=nextStep(q.r,b.c);if(!n)return`数はそろっているよ。係数を全部${b.c.reduce(gcd)}で割ってみてね。`;if(n.over)return'係数が大きくなりすぎたよ。▼で小さくしてみてね。';return`[${n.e}]が${n.left?'左':'右'}に${n.d}こ足りないね。[${b.ks[n.i]}]の係数を見てね。`};
 const tip=(t,cls,btn)=>{const m=$('.msg');m.className='msg '+cls;m.innerHTML=`<div class="mt"><p>${t?R(t):''}</p></div><div class="foot">${btn||(B('h','','ヒント','sub')+(isB?B('c','','答え合わせ','main'):''))}</div>`};
 function ans(k){if(over)return;const good=isB?!!k:k===q.a,cb=isB?null:$$('.chs button')[k];
  if(good){over=true;const first=!tries;log.push({q,ok:first});S.ok[q.id]=S.ok[q.id]||first?1:0;if(first)delete S.weak[q.id];save();Sound.good();if(cb)cb.classList.add('yes');fin(first?'正解！':'正解！ 直せたね。',1);if(isB)b.play()}
  else{tries++;S.weak[q.id]=1;save();Sound.near();const why=isB?bh():q.kind==='eq'?eqWhy(q.c[k],q.r):q.cat==='fm'&&q.type==='sym'?fmWhy(q.c[k],q.key):q.hint;if(cb){cb.classList.add('no');cb.disabled=true}
   if(tries>=(isB?3:q.c.length<3?1:2)){over=true;log.push({q,ok:false});if(isB)b.setAll(q.r.a);else $$('.chs button')[q.a].classList.add('yes');fin('答えを見てみよう。',0)}else tip('おしい！ もう一度考えてみてね。\n'+why,'half')}}
 function fin(t,good){if(b)b.lock=true;$$('.chs button').forEach(x=>x.disabled=true);const m=$('.msg');m.className='msg '+(good?'ok':'half');m.innerHTML=`<div class="mt"><b class="fin">${good?ic('ok'):''}${R(t)}</b><p>${R(q.why)}</p></div><div class="foot">${B('n','',i<qs.length-1?'次の問題':'結果を見る','main','next')}</div>`;now(i<qs.length-1?'説明を読んだら、次へ進んでね':'説明を読んだら、結果を見てね')}
 if(isB)b=new Board($('.bh'),q.r,{edit:true,balls:S.lv<3,table:S.lv<2,onChange:()=>{if(!over)tip('化学式の前の数字を、▲▼で変えてね。','')}});
 tip(isB?'化学式の前の数字を、▲▼で変えてね。':'','')}
function result(qs,log,name){cur=()=>result(qs,log,name);const n=log.filter(x=>x.ok).length,bad=log.filter(x=>!x.ok);const lab=q=>q.cat==='el'?`${F(q.key)}<small>${R(EL[q.key][0])}</small>`:q.cat==='fm'?`${F(q.key)}<small>${R(SUB[q.key].n)}</small>`:`<small>${R(q.r.n)}</small>`;Sound.good();
 screen(`<div class="scroll wrap resu"><h1>${R(`${log.length}問中 ${n}問、1回で正解したよ`)}</h1><p class="big">${R(bad.length?'まちがえた所は「苦手」に入れておいたよ。もう一度やると、覚えられるよ。':n>=5?'全部できたね。次の段階も試してみてね。':'全部できたね。')}</p><div class="rl">${log.map(x=>`<div class="${x.ok?'o':'x'}"><em>${x.ok?ic('ok')+R('できた'):R('もう一度')}</em>${lab(x.q)}</div>`).join('')}</div><div class="foot">${B('m','','問題を選ぶ',bad.length?'sub':'main')}${bad.length?B('r','','まちがえた問題だけ もう一度','main','next'):''}</div></div>`,{now:'結果を見てね',back:quizMenu,on:{m:quizMenu,r:()=>{ask(shuf([...new Set(bad.map(x=>x.q.id))]).map(id=>{const[c,k]=id.split(':');return makeQ(c,k,S.lv)}),0,[],'もう一度')}}})}

// ── 先生・家の人へ ──
function adult(){cur=adult;screen(`<div class="scroll wrap adult"><h2>${R('この教材の内容')}</h2><p>${R('中学校2{年生|ねんせい}の理科「化学変化と原子・分子」の内容です。元素記号、化学式、化学反応式の3段階で練習します。')}</p><h2>${R('図について')}</h2><p>${R('玉の色や大きさは、見分けるためのものです。本物の原子の色や大きさの比ではありません。')}</p><p>${R('銅、鉄、塩化ナトリウム、酸化銅、酸化銀、炭酸水素ナトリウムなどは、分子をつくらない物質です。原子の並びが広がっている図にして、数える{分|ぶん}だけをはっきりかいています。並び方は簡単にした図で、本物の結晶の形とは違います。')}</p><h2>${R('問題の設定')}</h2><p>${R('「問題」の画面の下で、難しさと問題の数を選べます。まちがえた問題は「苦手」に入り、次に1回で正解すると外れます。')}</p><h2>${R('記録')}</h2><p>${R('記録は、この端末の中だけに保存します。名前は使いません。')}</p><div class="foot">${B('del','','記録を消す','sub')}${B('h','','閉じる','main')}</div></div>`,{now:'先生・家の人へのお知らせだよ',back:home,on:{h:home,del:()=>{const m=document.createElement('div');m.className='modal';m.innerHTML=`<div class="mb"><h2>${R('記録を全部消しますか？')}</h2><p>${R('できた印と、苦手の記録が消えます。')}</p><div class="foot">${B('x','','やめる')}${B('y','','消す','main')}</div></div>`;$('#main').append(m);act.x=()=>m.remove();act.y=()=>{Object.assign(S,{weak:{},ok:{},made:{},bal:{},seen:{},goal:0});save();m.remove();toast('記録を消しました。')}}}})}

// ── 最初の説明 ──
const IN=[
 ['元素記号、化学式、化学反応式が、玉の図でわかるよ。',()=>`<div class="i1"><span>${atomPic('H',1.75)}<b>${F('H')}</b><small>${R('元素記号')}</small></span><i class="op">→</i><span>${still('H2O',1,130,100,1.7)}<b>${F('H2O')}</b><small>${R('化学式')}</small></span><i class="op">→</i><span>${still('H2O',2,200,100,1.4)}<b>${EQ('2H2+O2→2H2O')}</b><small>${R('化学反応式')}</small></span></div>`],
 ['原子の玉を押すか、引っぱって入れると、化学式ができるよ。',()=>svg(520,280,`<rect x="20" y="14" width="480" height="160" rx="14" fill="#fff" ${st}/><g transform="translate(250 92) scale(1.9)">${halo(SUB.H2O.m)}${ball('H',-26,12)}${ball('O',0,-7)}<circle cx="26" cy="12" r="14" class="gh" fill="#fff"/></g><g transform="translate(150 226) scale(1.5)">${ball('C',0,0)}</g><g transform="translate(250 226) scale(1.5)">${ball('O',0,0)}</g><g transform="translate(350 226) scale(1.5)">${ball('H',0,0)}</g><path d="M344 196Q338 150 312 128M328 130L311 126 310 144" ${st} fill="none" stroke="#c8451b" stroke-width="6"/>`)],
 ['反応式では、▲▼で係数を変えるよ。玉の数が変わるよ。',()=>`<div class="i3"><div class="ist"><i>${ic('up')}</i><b>2</b><i>${ic('down')}</i></div><span class="bigf">${F('H2O')}</span><i class="op">→</i>${still('H2O',2,230,150,1.5)}</div>`],
 ['左と右の原子の数がそろうと、できあがり。右下の小さい数字は変えないよ。',()=>`<div class="i4"><div>${atomPic('H',2.1)}<b>4</b><i>＝</i><b>4</b><em>${ic('ok')}${R('そろった')}</em></div><div>${atomPic('O',1.7)}<b>2</b><i>＝</i><b>2</b><em>${ic('ok')}${R('そろった')}</em></div></div>`],
 ['入り口は3つ。困ったら、右上の「？」で、この説明をもう一度見られるよ。',()=>`<div class="i5">${[['見るだけ','説明を見る'],['さわって試す','玉や係数を動かす'],['問題','覚えたか確かめる']].map(([a,b])=>`<span><b>${R(a)}</b><small>${R(b)}</small></span>`).join('')}</div>`]
];
function intro(p){const I=$('#intro');I.hidden=false;const end=p===IN.length-1;I.innerHTML=`<div class="ib" role="dialog" aria-modal="true"><button class="b sub sm skip" data-i="x"><span>${R('説明を飛ばす')}</span></button><div class="iv">${IN[p][1]()}</div><p class="big">${R(IN[p][0])}</p>${dots(IN.length,p)}<div class="foot">${p?`<button class="b sub" data-i="${p-1}">${ic('back')}<span>${R('前へ')}</span></button>`:''}<button class="b main" data-i="${end?'x':p+1}"><span>${R(end?'始める':'次へ')}</span>${ic('next')}</button></div></div>`}
$('#intro').addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(!b)return;Sound.tap();if(b.dataset.i==='x'){$('#intro').hidden=true;S.intro=true;save()}else intro(+b.dataset.i)});

// ── 共通 ──
document.addEventListener('pointerdown',()=>Sound.wake(),true);document.addEventListener('touchend',()=>Sound.wake(),true);
$('#main').addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b||b.disabled)return;const f=act[b.dataset.act];if(!f)return;if(!/^(a|c|f|e|s)$/.test(b.dataset.act))Sound.tap();f(b.dataset.arg)});
const setRuby=()=>{document.body.classList.toggle('noruby',!S.ruby);$('#ruby em').textContent=S.ruby?'あり':'なし';$('#ruby').setAttribute('aria-pressed',S.ruby)};
const setSnd=()=>{$('#snd').innerHTML=ic(S.snd?'on':'off')+`<span class="lb">${R(S.snd?'音あり':'音なし')}</span>`;$('#snd').setAttribute('aria-pressed',S.snd)};
$('#ruby').onclick=()=>{S.ruby=!S.ruby;save();Sound.tap();setRuby()};$('#snd').onclick=()=>{S.snd=!S.snd;save();setSnd();Sound.pop()};$('#help').onclick=()=>{Sound.tap();intro(0)};
['gesturestart','gesturechange'].forEach(t=>document.addEventListener(t,e=>e.preventDefault(),{passive:false}));
document.addEventListener('touchmove',e=>{if(e.touches.length>1||!e.target.closest('.scroll'))e.preventDefault()},{passive:false});
// 続けて押したときの拡大を止める（ボタンは、続けて押しても1回ずつ数える）
let lastT=0;document.addEventListener('touchend',e=>{const n=Date.now(),q=n-lastT<300;lastT=n;if(q&&e.cancelable&&!e.target.closest('input,.pa')){const b=e.target.closest('button,.al [data-id]');e.preventDefault();if(b){const t=e.changedTouches[0],u=document.elementFromPoint(t.clientX,t.clientY);if(u&&b.contains(u))b.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true}))}}},{passive:false});
document.addEventListener('contextmenu',e=>{if(!e.target.closest('input'))e.preventDefault()});
$('#back').innerHTML=ic('back')+`<span class="lb">${R('戻る')}</span>`;$('#help').innerHTML=`<b>？</b><span class="lb">${R('説明')}</span>`;
setRuby();setSnd();home();if(!S.intro)intro(0);
