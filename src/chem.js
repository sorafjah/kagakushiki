// ── 化学のデータと計算（画面には触らない。test.mjs から検算する） ──
const EL={H:['水素','#ffffff','#1d2b3a'],He:['ヘリウム','#cdebf7','#1d2b3a'],C:['炭素','#444c55','#ffffff'],N:['窒素','#2f6fc4','#ffffff'],O:['酸素','#d8402c','#ffffff'],Na:['ナトリウム','#b9a0ea','#1d2b3a'],Mg:['マグネシウム','#93d3c3','#1d2b3a'],Al:['アルミニウム','#bcc6d2','#1d2b3a'],S:['硫黄','#f6d33c','#1d2b3a'],Cl:['塩素','#7cc95a','#1d2b3a'],K:['カリウム','#e39ad3','#1d2b3a'],Ca:['カルシウム','#eadcb4','#1d2b3a'],Fe:['鉄','#8d5a3b','#ffffff'],Cu:['銅','#eb9150','#1d2b3a'],Zn:['亜鉛','#93a5d1','#1d2b3a'],Ag:['銀','#d3dbe1','#1d2b3a'],Ba:['バリウム','#a9d07a','#1d2b3a'],Au:['金','#e6b012','#1d2b3a']};
const ELS=Object.keys(EL),EL11=['H','C','N','O','Na','Mg','S','Cl','Fe','Cu','Ag'];
const rad=e=>e==='H'?15:21;
const parse=f=>{const o={};for(const m of f.matchAll(/([A-Z][a-z]?)(\d*)/g))o[m[1]]=(o[m[1]]||0)+(+m[2]||1);return o};
const gcd=(a,b)=>b?gcd(b,a%b):a;
// m: 分子の形（原子の中心）／ lat: 分子をつくらない物質の並び（くり返しの1ますと、列ごとの並べかえ）
const one=e=>({w:43,h:38,shift:21.5,v:[[[e,0,0]]]});
const pair=(a,b)=>({w:43,h:86,shift:0,v:[[[a,0,-21.5],[b,0,21.5]],[[b,0,-21.5],[a,0,21.5]]]});
const co3=(x,y)=>[['C',x,y],['O',x,y-34],['O',x-30,y+17],['O',x+30,y+17]];
const SUB={
 H2:{n:'水素',m:[['H',-13,0],['H',13,0]]},
 O2:{n:'酸素',m:[['O',-18,0],['O',18,0]]},
 N2:{n:'窒素',m:[['N',-18,0],['N',18,0]]},
 Cl2:{n:'塩素',m:[['Cl',-18,0],['Cl',18,0]]},
 H2O:{n:'水',m:[['H',-26,12],['H',26,12],['O',0,-7]]},
 CO2:{n:'二酸化炭素',m:[['O',-36,0],['O',36,0],['C',0,0]]},
 HCl:{n:'塩化水素',m:[['H',-23,0],['Cl',9,0]]},
 NH3:{n:'アンモニア',m:[['H',-29,4],['H',29,4],['N',0,-9],['H',0,23]]},
 CH4:{n:'メタン',m:[['H',-32,0],['H',32,0],['H',0,-32],['H',0,32],['C',0,0]]},
 H2O2:{n:'過酸化水素',m:[['H',-36,-26],['H',36,26],['O',-18,0],['O',18,0]]},
 Cu:{n:'銅',lat:one('Cu')},Fe:{n:'鉄',lat:one('Fe')},Mg:{n:'マグネシウム',lat:one('Mg')},Ag:{n:'銀',lat:one('Ag')},C:{n:'炭素',lat:one('C')},S:{n:'硫黄',lat:one('S')},
 NaCl:{n:'塩化ナトリウム',lat:pair('Na','Cl')},CuO:{n:'酸化銅',lat:pair('Cu','O')},MgO:{n:'酸化マグネシウム',lat:pair('Mg','O')},FeS:{n:'硫化鉄',lat:pair('Fe','S')},
 Ag2O:{n:'酸化銀',lat:{w:43,h:129,shift:0,v:[[['Ag',0,-43],['O',0,0],['Ag',0,43]],[['O',0,-43],['Ag',0,0],['Ag',0,43]],[['Ag',0,-43],['Ag',0,0],['O',0,43]]]}},
 NaHCO3:{n:'炭酸水素ナトリウム',lat:{w:106,h:138,shift:53,v:[[['Na',-27,-44],['H',24,-28],...co3(0,28)]]}},
 Na2CO3:{n:'炭酸ナトリウム',lat:{w:106,h:138,shift:53,v:[[['Na',-23,-48],['Na',23,-48],...co3(0,28)]]}}
};
for(const k in SUB){const s=SUB[k];s.k=k;s.c=parse(k);s.mol=!!s.m;s.single=Object.keys(s.c).length===1;s.atoms=s.m||s.lat.v[0]}
// 反応：l 左の物質, r 右の物質, a 正しい係数, w ようす
const RX=[
 {k:'mizu',l:['H2','O2'],r:['H2O'],a:[2,1,2],n:'水素の燃焼',w:'水素が燃えると、水ができるよ。',lv:1},
 {k:'tanso',l:['C','O2'],r:['CO2'],a:[1,1,1],n:'炭素の燃焼',w:'炭素が燃えると、二酸化炭素ができるよ。',lv:1},
 {k:'dou',l:['Cu','O2'],r:['CuO'],a:[2,1,2],n:'銅の酸化',w:'銅を空気中で熱すると、黒い酸化銅ができるよ。',lv:1},
 {k:'mg',l:['Mg','O2'],r:['MgO'],a:[2,1,2],n:'マグネシウムの燃焼',w:'マグネシウムは、強い光を出して燃えるよ。白い酸化マグネシウムができるよ。',lv:1},
 {k:'fes',l:['Fe','S'],r:['FeS'],a:[1,1,1],n:'鉄と硫黄の反応',w:'鉄と硫黄を混ぜて熱すると、硫化鉄ができるよ。',lv:1},
 {k:'denki',l:['H2O'],r:['H2','O2'],a:[2,2,1],n:'水の電気分解',w:'水に電流を流すと、水素と酸素に分かれるよ。',lv:2},
 {k:'ag',l:['Ag2O'],r:['Ag','O2'],a:[2,4,1],n:'酸化銀の熱分解',w:'黒い酸化銀を熱すると、白い銀が残って、酸素が出るよ。',lv:2},
 {k:'kangenc',l:['CuO','C'],r:['Cu','CO2'],a:[2,1,2,1],n:'酸化銅の還元（炭素）',w:'酸化銅と炭素を混ぜて熱すると、銅と二酸化炭素ができるよ。',lv:2},
 {k:'kangenh',l:['CuO','H2'],r:['Cu','H2O'],a:[1,1,1,1],n:'酸化銅の還元（水素）',w:'熱した酸化銅に水素を送ると、銅と水ができるよ。',lv:2},
 {k:'methane',l:['CH4','O2'],r:['CO2','H2O'],a:[1,2,1,2],n:'メタンの燃焼',w:'メタンは都市ガスの主な成分。燃えると、二酸化炭素と水ができるよ。',lv:3},
 {k:'nahco3',l:['NaHCO3'],r:['Na2CO3','CO2','H2O'],a:[2,1,1,1],n:'炭酸水素ナトリウムの熱分解',w:'炭酸水素ナトリウムを熱すると、炭酸ナトリウムと二酸化炭素と水に分かれるよ。',lv:3}
];
const MAXC=6;
const spc=r=>[...r.l,...r.r];
const elems=r=>{const s=[];spc(r).forEach(k=>Object.keys(SUB[k].c).forEach(e=>s.includes(e)||s.push(e)));return s};
const count=(r,c)=>{const L={},R={};spc(r).forEach((k,i)=>{const T=i<r.l.length?L:R;for(const e in SUB[k].c)T[e]=(T[e]||0)+SUB[k].c[e]*c[i]});return elems(r).map(e=>({e,l:L[e]||0,r:R[e]||0}))};
const even=(r,c)=>count(r,c).every(x=>x.l===x.r);
const simplest=c=>c.reduce(gcd)===1;
const solved=(r,c)=>even(r,c)&&simplest(c);
// 次に増やすとよい物質を1つ選ぶ（ヒント用）
function nextStep(r,c){
 const bad=count(r,c).filter(x=>x.l!==x.r);if(!bad.length)return null;
 const n=r.l.length,ops=bad.map(x=>{const left=x.l<x.r,ks=spc(r).map((k,i)=>i).filter(i=>(i<n)===left&&SUB[spc(r)[i]].c[x.e]);return{...x,left,ks,d:Math.abs(x.l-x.r)}}).sort((a,b)=>a.ks.length-b.ks.length);
 const o=ops.find(o=>c[o.ks[0]]<MAXC);return o?{...o,i:o.ks[0]}:{over:1};
}
const eqStr=(r,c)=>{const p=spc(r).map((k,i)=>(c[i]>1?c[i]:'')+k);return p.slice(0,r.l.length).join('+')+'→'+p.slice(r.l.length).join('+')};
// 原子の集まりから、物質を見つける
function find(cnt,goal){
 const es=Object.keys(cnt).filter(e=>cnt[e]);if(!es.length)return{t:'none'};
 const same=(a,b,d)=>{const x=Object.keys(a).filter(e=>a[e]);return x.length===Object.keys(b).length&&x.every(e=>a[e]===(b[e]||0)*d)};
 const g=es.map(e=>cnt[e]).reduce(gcd);
 for(let d=1;d<=g;d++)if(g%d===0)for(const k in SUB)if(same(cnt,SUB[k].c,d))return{t:'ok',k,d};
 const near=Object.keys(SUB).filter(k=>es.every(e=>(SUB[k].c[e]||0)>=cnt[e])).map(k=>{const miss={};let n=0;for(const e in SUB[k].c){const d=SUB[k].c[e]-(cnt[e]||0);if(d){miss[e]=d;n+=d}}return{k,miss,n:k===goal?0:n}}).sort((a,b)=>a.n-b.n)[0];
 return near?{t:'near',k:near.k,miss:near.miss}:{t:'no'};
}
// n こを、w×h の中にいちばん大きく並べる
function box(k){const s=SUB[k];if(s.lat)return{w:s.lat.w,h:s.lat.h};const xs=s.m.flatMap(([e,x])=>[x-rad(e),x+rad(e)]),ys=s.m.flatMap(([e,,y])=>[y-rad(e),y+rad(e)]);return{w:Math.max(...xs.map(Math.abs))*2+18,h:Math.max(...ys.map(Math.abs))*2+18}}
function fit(k,n,w,h){const b=box(k),s=SUB[k];let best={s:0};for(let c=1;c<=n;c++){const rows=Math.ceil(n/c),tw=b.w*c+(rows>1&&s.lat?s.lat.shift:0),th=b.h*rows,sc=Math.min(w/tw,h/th);if(sc>best.s+1e-6)best={s:sc,cols:c,rows,tw,th}}return best}
function place(k,n,w,h,sc,f){const b=box(k),s=SUB[k],o=[];
 for(let i=0;i<n;i++){const c=i%f.cols,r=Math.floor(i/f.cols),last=r===f.rows-1&&!s.lat?n-r*f.cols:f.cols;o.push({x:w/2+(-(f.tw)/2+(f.cols-last)*b.w/2+b.w*(c+.5)+(s.lat&&r%2?s.lat.shift:0))*sc,y:h/2+(-f.th/2+b.h*(r+.5))*sc,v:s.lat?s.lat.v[c%s.lat.v.length]:s.m,c,r})}
 return o}
