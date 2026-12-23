// 検算：node src/test.mjs
import fs from 'fs';const rd=f=>fs.readFileSync(new URL(f,import.meta.url),'utf8');
const A=new Function(['chem','ruby','quiz','art'].map(f=>rd(f+'.js')).join('\n')+';return{EL,ELS,EL11,SUB,RX,parse,count,even,simplest,solved,nextStep,eqStr,find,FM,WRONG,LOOK,makeQ,keysOf,eqWhy,fmWhy,toks,KAN,plain,EX,fit,place,spc,MAXC,TYPES,BALK}')();
let bad=0,n=0;const ok=(c,m)=>{n++;if(!c){bad++;console.log('×',m)}};const eqo=(a,b)=>JSON.stringify(Object.entries(a).sort())===JSON.stringify(Object.entries(b).sort());
for(const k in A.SUB){const s=A.SUB[k];for(const v of s.m?[s.m]:s.lat.v){const c={};v.forEach(([e])=>c[e]=(c[e]||0)+1);ok(eqo(c,s.c),'玉の数 '+k)}
 for(let q=1;q<=6;q++){const f=A.fit(k,q,300,300);ok(A.place(k,q,300,300,f.s,f).length===q,'並べた数 '+k+q)}}
const MOL='H2 O2 N2 Cl2 H2O CO2 HCl NH3 CH4 H2O2'.split(' ');for(const k in A.SUB)ok(A.SUB[k].mol===MOL.includes(k),'分子かどうか '+k);
const WANT=['2H2+O2→2H2O','C+O2→CO2','2Cu+O2→2CuO','2Mg+O2→2MgO','Fe+S→FeS','2H2O→2H2+O2','2Ag2O→4Ag+O2','2CuO+C→2Cu+CO2','CuO+H2→Cu+H2O','CH4+2O2→CO2+2H2O','2NaHCO3→Na2CO3+CO2+H2O'];
A.RX.forEach((r,i)=>{ok(A.eqStr(r,r.a)===WANT[i],'反応式 '+WANT[i]);ok(A.solved(r,r.a),'そろう '+r.k);
 let c=r.a.map(()=>1),st=0;while(!A.solved(r,c)&&st++<20){const h=A.nextStep(r,c);if(!h||h.over)break;c[h.i]++}ok(c.join()===r.a.join(),'ヒントだけで正解に着く '+r.k+c);
 const N=r.a.length;let sols=0;const go=(i,c)=>{if(i===N){if(A.solved(r,c)){sols++;ok(c.join()===r.a.join(),'別解 '+r.k+c)}return}for(let v=1;v<=A.MAXC;v++)go(i+1,[...c,v])};go(0,[]);ok(sols===1,'正解は1つ '+r.k);
 A.WRONG[r.k].forEach(w=>{ok(w!==WANT[i],'まちがい選択肢 '+w);const y=A.eqWhy(w,r);ok(y,'理由が出る '+w);console.log(w,'→',A.plain(y||''))})});
for(const k in A.FM){ok(new Set([k,...A.FM[k]]).size===4,'選択肢 '+k);A.FM[k].forEach(x=>ok(x!==k&&A.fmWhy(x,k),'理由'))}
for(let t=0;t<40000;t++){const lv=1+t%3,cat=['el','fm','eq'][t%7%3],ks=A.keysOf(cat,lv),k=ks[t%ks.length],q=A.makeQ(cat,k,lv);
 if(q.kind==='bal'){ok(!A.solved(q.r,q.r.a.map(()=>1)),'最初からそろっている '+k);continue}
 ok(new Set(q.c).size===q.c.length&&q.c.length>=2&&q.a>=0,'選択肢の重なり '+q.q+q.c);ok(q.type==='mol'||q.c.length===4||cat==='el'&&q.type==='write'&&q.c.length===4,'4つ '+q.id+q.type+q.c);
 if(q.type==='write'||cat==='el'&&q.type==='sym')ok(q.c[q.a]===k,'元素');if(cat==='el'&&q.type==='name')ok(q.c[q.a]===A.EL[k][0],'元素名');if(cat==='fm'&&q.type==='sym')ok(q.c[q.a]===k,'化学式');
 if(q.type==='name'&&cat==='fm')ok(q.c.filter(x=>x.replace('気体の','')===A.SUB[k].n).length===1,'物質名');
 if(cat==='eq')ok(q.c[q.a]===WANT[A.RX.findIndex(r=>r.k===k)],'反応式の答え');
 if(q.type==='big'||q.type==='count'){const m=q.q.match(/\[(\d*)([A-Za-z0-9]+)\]の.*?\[([A-Z][a-z]?)\]の原子/);ok((+m[1]||1)*A.parse(m[2])[m[3]]===parseInt(q.c[q.a]),'原子の数 '+q.q)}}
for(const [c,k,d]of[[{H:2},'H2',1],[{H:4},'H2',2],[{H:2,O:2},'H2O2',1],[{Cu:3},'Cu',3],[{Na:2,Cl:2},'NaCl',2],[{Ag:2,O:1},'Ag2O',1],[{C:2,O:4},'CO2',2]]){const f=A.find(c);ok(f.t==='ok'&&f.k===k&&f.d===d,'見つける '+k)}
ok(A.find({H:1}).t==='near','H1こ');ok(A.find({O:1}).t==='near','O1こ');
// ふりがな・口調
const src=['chem','quiz','art','app','board'].map(f=>rd(f+'.js')).join('\n').replace(/^\s*\/\/.*$/gm,'').replace(/\/\/ .*$/gm,'').replace(/\$\{[^{}]*\}/g,'1');const set=new Set();for(const m of src.matchAll(/'([^'\n]*)'|`([^`]*)`/g))for(const t of (m[1]??m[2]).split(/<[^>]*>/))if(A.KAN.test(t)&&!/[={}]/.test(t))set.add(t);
for(const q of [...Object.values(A.SUB).map(s=>s.n)])set.add(q);
let um=0;for(const s of set){let b=[];try{b=A.toks(s).filter(t=>!t.r&&!t.f&&A.KAN.test(t.t.replace(/[0-9]+[年月日時分秒]/g,''))).map(t=>t.t)}catch(e){console.log('解析',s)}if(b.length){um++;console.log('ふりがななし',b.join('/'),'←',s)}ok(!/しなさい|ましょう|しろ。/.test(s),'口調 '+s)}
if(process.argv[2])for(const s of set)console.log(A.toks(s).map(t=>t.r?`${t.t}(${t.r})`:t.t).join(''));
console.log(`検査 ${n}件 / まちがい ${bad} / ふりがななし ${um} / 文 ${set.size}`);
