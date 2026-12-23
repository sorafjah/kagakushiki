// ── 問題をつくる（画面には触らない。test.mjs から検算する） ──
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const LOOK={Cu:['Ca','Au','C'],Ca:['Cu','C','K'],C:['Ca','Cl','Cu'],Cl:['C','Ca','Al'],Ag:['Au','Al','Mg'],Au:['Ag','Cu','Al'],Mg:['Ag','Na','Mg'],Na:['N','Mg','K'],N:['Na','H','O'],H:['He','N','O'],He:['H','Fe','N'],Fe:['He','S','Cu'],K:['Ca','Na','C'],S:['Na','Fe','C'],Al:['Ag','Au','Cl'],Zn:['Na','Mg','Ba'],Ba:['Na','Ca','Zn'],O:['H','C','N']};
// 化学式の問題に出す物質と、まちがいの選択肢
const FM={H2:['H','2H','H2O'],O2:['O','2O','CO2'],N2:['N','2N','Na'],Cl2:['Cl','2Cl','NaCl'],H2O:['HO2','H2O2','2HO'],CO2:['C2O','CO','2CO'],HCl:['HCl2','H2Cl','NaCl'],NH3:['N3H','NH4','3NH'],CH4:['C4H','CH3','4CH'],Cu:['Cu2','2Cu','CuO'],Fe:['Fe2','FeS','2Fe'],Mg:['Mg2','MgO','2Mg'],Ag:['Ag2','Ag2O','2Ag'],NaCl:['Na2Cl','NaCl2','ClNa2'],CuO:['CuO2','Cu2O2','Cu'],MgO:['MgO2','Mg2O2','Mg'],FeS:['FeS2','Fe2S2','Fe'],Ag2O:['AgO','2AgO','AgO2'],NaHCO3:['Na2CO3','NaCO3','NaCl'],Na2CO3:['NaHCO3','NaCO3','Na2O']};
const FMK=Object.keys(FM),FM1=['H2','O2','H2O','CO2','Cu','Fe','NaCl','CuO','MgO','N2'];
const BALK=RX.filter(r=>r.a.some(x=>x>1));
const choose=(ans,ds)=>{const c=shuf([ans,...[...new Set(ds)].filter(x=>x!==ans).slice(0,3)]);return{c,a:c.indexOf(ans)}};
const gasName=k=>SUB[k].single&&SUB[k].mol?'気体の'+SUB[k].n:SUB[k].n;
const atomWords=k=>Object.entries(SUB[k].c).map(([e,n])=>`[${e}]が${n}こ`).join('、');
const describe=k=>{const s=SUB[k],es=Object.keys(s.c);if(s.mol)return`${es.map(e=>`${EL[e][0]}原子${s.c[e]}こ`).join('と')}でできた分子だから、[${k}]だよ。`;if(s.single)return`${s.n}は分子をつくらないよ。だから、元素記号1つで[${k}]と書くよ。`;return`${s.n}は分子をつくらないよ。原子の数の比が ${es.map(e=>`[${e}]`).join('：')}＝${es.map(e=>s.c[e]).join('：')} だから、[${k}]と書くよ。`};
const TYPES={el:['name','sym','write'],fm:['name','sym','count','big','mol'],eq:['bal','which']};
const keysOf=(cat,lv)=>cat==='el'?(lv===1?EL11:ELS):cat==='fm'?(lv===1?FM1:FMK):lv===1?RX.filter(r=>r.lv<3).map(r=>r.k):RX.map(r=>r.k);
function makeQ(cat,key,lv,type){
 const q={cat,key,id:cat+':'+key};
 if(cat==='el'){const e=key,n=EL[e][0];
  type=type||pick(e.length>1?TYPES.el:['name','sym']);q.type=type;const ds=[...LOOK[e].filter(x=>x!==e),...shuf(ELS)].filter(x=>x!==e);
  if(type==='name'){q.q='この元素記号は、何かな？';q.show={f:e};Object.assign(q,choose(n,ds.map(x=>EL[x][0])));q.kind='t'}
  else if(type==='sym'){q.q=`${n}の元素記号は、どれかな？`;q.show={pic:e};Object.assign(q,choose(e,ds));q.kind='f'}
  else{q.q=`${n}の元素記号の、正しい書き方はどれかな？`;q.show={pic:e};Object.assign(q,choose(e,[e.toUpperCase(),e.toLowerCase(),e[0].toLowerCase()+e[1].toUpperCase()]));q.kind='f'}
  q.hint=type==='write'?'1文字目は大文字、2文字目は小文字だよ。':`ヒント：${EX[e][0]}`;q.why=`${n}の元素記号は[${e}]だよ。`;
 }else if(cat==='fm'){const s=SUB[key];const big=Object.keys(s.c).filter(e=>s.c[e]>1);
  type=type||pick(TYPES.fm.filter(t=>(t!=='count'||Object.keys(s.c).length>1)&&(t!=='big'||s.mol)&&(t!=='mol'||(key!=='NaHCO3'&&key!=='Na2CO3'))));q.type=type;
  if(type==='name'){q.q='この化学式は、何という物質かな？';q.show={f:key};Object.assign(q,choose(gasName(key),[...FM[key].filter(k=>SUB[k]),...shuf(FMK)].filter(k=>SUB[k].n!==s.n).map(gasName)));q.kind='t';q.hint=`ヒント：${atomWords(key)}`;q.why=`[${key}]は、${s.n}だよ。`}
  else if(type==='sym'){q.q=`${gasName(key)}の化学式は、どれかな？`;q.show=lv<3?{ball:key,n:1}:{word:gasName(key)};Object.assign(q,choose(key,FM[key]));q.kind='f';q.hint=s.mol?`ヒント：1つの分子に、${atomWords(key)}だよ。`:'ヒント：分子をつくらない物質だよ。原子の数の比で考えてね。';q.why=describe(key)}
  else if(type==='count'){const e=pick(big.length?big:Object.keys(s.c)),n=s.c[e];q.q=s.mol?`[${key}]の分子1こに、[${e}]の原子は何こあるかな？`:`[${key}]の化学式1つ分に、[${e}]の原子は何こあるかな？`;q.show=lv===1?{ball:key,n:1}:{f:key};const c=[1,2,3,4];Object.assign(q,{c:c.map(x=>x+'こ'),a:n-1,kind:'t'});q.hint=`ヒント：[${e}]の右下の数字を見てね。数字がないときは1こだよ。`;q.why=n===1?`[${e}]の右下に数字がないから、1こだよ。`:`[${e}]の右下の数字が${n}だから、${n}こだよ。`}
  else if(type==='big'){const m=pick([2,3]),e=pick(big.length?big:Object.keys(s.c)),n=s.c[e],t=m*n;q.q=`[${m+key}]の中に、[${e}]の原子は全部で何こあるかな？`;q.show=lv===1?{ball:key,n:m}:{f:m+key};const o=[...new Set([t,n,m,m+n,t+1,t+2,t-1].filter(x=>x>0))].slice(0,4).sort((a,b)=>a-b);Object.assign(q,{c:o.map(x=>x+'こ'),a:o.indexOf(t),kind:'t'});q.hint=`ヒント：前の数字は、分子の数だよ。[${key}]が${m}こあるよ。`;q.why=`1つの分子に[${e}]が${n}こ。分子が${m}こだから、${n}×${m}で${t}こだよ。`}
  else{q.q=`${gasName(key)}は、分子をつくる物質かな？`;q.show={f:key};Object.assign(q,{c:['分子をつくる','分子をつくらない'],a:s.mol?0:1,kind:'t'});q.hint='ヒント：金属や、金属の原子が入った化合物は、分子をつくらないよ。';q.why=s.mol?`${gasName(key)}は、分子をつくるよ。`:`${s.n}は、分子をつくらないよ。原子がたくさん並んでいるよ。`}
 }else{const r=RX.find(x=>x.k===key),ok=eqStr(r,r.a);
  type=type||(BALK.includes(r)?pick(['bal','bal','which']):'which');q.type=type;q.r=r;
  if(type==='bal'){q.q='係数を変えて、左右の原子の数をそろえてね';q.kind='bal'}
  else{q.q=`${r.n}を表す、正しい化学反応式はどれかな？`;q.show={words:r};Object.assign(q,choose(ok,shuf(WRONG[key])));q.kind='eq';q.hint='ヒント：化学式が正しいか、左右の原子の数がそろっているか、順番に見てね。'}
  q.why=`[${ok}] で、左右の原子の数がそろうよ。`;
 }
 return q}
// 反応式のまちがいの選択肢（数が合わない／化学式がちがう）
const WRONG={mizu:['H2+O2→H2O','H2+O2→H2O2','2H+O→H2O'],tanso:['C+O→CO','C+2O→CO2','C+O2→2CO2'],dou:['Cu+O2→CuO','Cu+O2→CuO2','Cu+O→CuO'],mg:['Mg+O2→MgO','Mg+O2→MgO2','Mg+O→MgO'],fes:['Fe+S→2FeS','2Fe+S→Fe2S','Fe+2S→FeS2'],denki:['H2O→H2+O2','H2O→H2+O','H2O→2H+O'],ag:['Ag2O→2Ag+O2','Ag2O→Ag2+O','2AgO→2Ag+O2'],kangenc:['CuO+C→Cu+CO2','2CuO+C→Cu2+CO2','CuO2+C→Cu+CO2'],kangenh:['CuO+2H→Cu+H2O','CuO+H2→Cu+2H2O','2CuO+H2→2Cu+H2O'],methane:['CH4+O2→CO2+H2O','CH4+O2→CO2+2H2O','CH4+2O2→CO2+H4O2'],nahco3:['NaHCO3→Na2CO3+CO2+H2O','2NaHCO3→2NaCO3+H2O','2NaHCO3→Na2CO3+CO2+2H2O']};
// どこがちがうかを、式から計算して言う
function eqWhy(s,r){const [L,Rr]=s.split('→').map(p=>p.split('+').map(t=>{const m=t.match(/^(\d*)(.*)$/);return{n:+m[1]||1,k:m[2]}}));
 const all=[...L,...Rr],good=spc(r),bad=all.find(t=>!good.includes(t.k));
 if(bad){const mono={H:'H2',O:'O2',N:'N2'}[bad.k];if(mono)return`${SUB[mono].n}は、気体のとき分子になっているよ。[${bad.k}]ではなく[${mono}]と書くよ。`;return`[${bad.k}]は、この反応に出てくる物質の化学式ではないよ。右下の数字は変えないよ。`}
 if(all.length!==good.length)return'物質が足りないよ。';
 const sum=p=>{const o={};p.forEach(t=>{for(const e in parse(t.k))o[e]=(o[e]||0)+parse(t.k)[e]*t.n});return o},a=sum(L),b=sum(Rr),e=Object.keys(a).find(e=>a[e]!==(b[e]||0));
 return e?`[${e}]の数を見てね。左は${a[e]}こ、右は${b[e]||0}こだよ。`:null}
// 化学式のまちがいを、その場で言う
function fmWhy(x,key){if(/^\d/.test(x))return'前の大きい数字は、分子や原子がいくつあるかを表すよ。物質の化学式は、右下の数字で書くよ。';if(SUB[x]&&x!==key)return SUB[x].single&&!SUB[x].mol&&SUB[key].mol?`気体の${SUB[key].n}は、原子が2こ結びついた分子だよ。`:`[${x}]は、${SUB[x].n}の化学式だよ。`;if(SUB[key].mol)return`右下の数字を確かめてね。${atomWords(key)}だよ。`;return SUB[key].single?`${SUB[key].n}は分子をつくらないよ。右下の数字はいらないよ。`:'右下の数字を確かめてね。いちばん簡単な整数の比で書くよ。'}
