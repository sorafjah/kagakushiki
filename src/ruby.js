// ── ふりがな：辞書から自動でつける。{漢字|かな} でその場だけの読み。[2H2O] は化学式の形にする ──
const DICT_SRC=`化学反応式かがくはんのうしき 化学式かがくしき 化学変化かがくへんか 化学かがく 反応はんのう 元素記号げんそきごう 元素げんそ 記号きごう 原子げんし 分子ぶんし 物質ぶっしつ 係数けいすう 単体たんたい 化合物かごうぶつ 種類しゅるい 組み合くみあ 数かず 数字すうじ 数えかぞ,え 比ひ 整数せいすう 気体きたい 金属きんぞく 結晶けっしょう 粒つぶ 式しき 矢印やじるし 左右さゆう 左ひだり 右みぎ 右下みぎした
水素すいそ 酸素さんそ 炭素たんそ 窒素ちっそ 塩素えんそ 硫黄いおう 鉄てつ 銅どう 銀ぎん 金きん 亜鉛あえん 水みず 二酸化炭素にさんかたんそ 塩化水素えんかすいそ 過酸化水素かさんかすいそ 塩化えんか 酸化銅さんかどう 酸化銀さんかぎん 酸化さんか 硫化鉄りゅうかてつ 炭酸水素たんさんすいそ 炭酸たんさん 還元かんげん 燃焼ねんしょう 熱分解ねつぶんかい 電気分解でんきぶんかい 電気でんき 電流でんりゅう 熱ねっ 混ま 燃も 光ひかり 白しろ 黒くろ 緑みどり 緑色みどりいろ 色いろ 強つよ 出で 分わ 残のこ 流なが 送おく 空気くうき 空気中くうきちゅう 主おも 成分せいぶん 都市とし
原子名げんしめい 名前なまえ 身の回みのまわ 例れい 世界中せかいじゅう 同おな 文字もじ 文字目もじめ 大文字おおもじ 小文字こもじ 大きおお,き 小さちい,さ 見み 見分みわ 本物ほんもの 約やく 表あらわ 表ひょう 図ず 玉たま 集あつ 並なら 結むす 別べつ 前まえ 後あと 後ろうし,ろ 変か 書か 足た 足りた,り 多おお 少すこ 増ふ 使つか 作つく 選えら 試ため 問題もんだい 答こた 答え合こた,え,あ 正解せいかい 考かんが 覚おぼ 苦手にがて 所ところ 全部ぜんぶ 今いま 次つぎ 何なに 説明せつめい 始はじ 終お 読よ 指ゆび 動うご 消け 押お 音おと 入い 切き 戻もど 先生せんせい 先生用せんせいよう 家いえ 人ひと 記録きろく 回かい 結果けっか 正ただ 直なお 順じゅん 順番じゅんばん 組く 組みかえく,みかえ 方かた 読み方よ,み,かた 書き方か,き,かた 違ちが 実験じっけん 簡単かんたん 確たし 広ひろ 限かぎ 段階だんかい 教科書きょうかしょ 言葉ことば 中学校ちゅうがっこう 理科りか 年生ねんせい 内容ないよう 実際じっさい 大切たいせつ 形かたち 場所ばしょ 端末たんまつ 中なか 上うえ 下した 横よこ 合あ 気き 最初さいしょ 線せん 点てん 続つづ 外そと 薄うす 濃こ 両方りょうほう 等ひと 割わ 練習れんしゅう 授業じゅぎょう 難むずか 仕組しく 半分はんぶん 当あ 思おも 選択肢せんたくし
食塩しょくえん 風船ふうせん 飛行船ひこうせん 車くるま 燃料ねんりょう 木炭もくたん 袋ふくろ 食しょく 豆とう 固かた 円玉えんだま 電線でんせん 骨ほね 貝かい 火山かざん 花火はなび 指輪ゆびわ 食器しょっき 消毒しょうどく 体からだ 肥料ひりょう 橋はし 乾電池かんでんち 閉と 菓子かし 発電はつでん 電池でんち 軽かる 黄色きいろ 黄色いきいろ,い 囲かこ 赤あか 青あお 時とき 自分じぶん 上手じょうず 都合つごう 表示ひょうじ 保存ほぞん 学習がくしゅう 決き 設定せってい 目め 手て 開ひら 生徒せいと 間違まちが 自由じゆう 場合ばあい 発展はってん 用語ようご 扱あつか 含ふく 並び方なら,び,かた 立体りったい 単純たんじゅん 缶かん 電子でんし 部品ぶひん 以上いじょう 一度いちど 進すす 知し 引ひ 入り口い,り,ぐち 困こま 右上みぎうえ 段階目だんかいめ 比べくら,べ 何こなん,こ つ分つ,ぶん こ中こ,ちゅう 思い出おも,い,だ 反応式はんのうしき 広がひろ,が 外すはず,す 外せはず,せ 外れはず,れ 何というなん,という 入っはい,っ 入りはい,り 出しだ,し 出すだ,す 問もん 問中もんちゅう 飛と 教材きょうざい 画面がめん 印しるし`;
const KAN=/[\u4e00-\u9fff々]/;const DICT=new Map();let DMAX=1;
for(const e of DICT_SRC.split(/\s+/)){let m;
 if(e.includes(',')){const parts=e.split(',');let ok=null;
  for(let i=1;i<parts[0].length&&!ok;i++){const h=parts[0].slice(0,i),r=parts[0].slice(i);if(KAN.test(r))continue;const seg=h.match(/[\u4e00-\u9fff々]+|[^\u4e00-\u9fff々]+/g),rd=[r,...parts.slice(1)];if(seg.length===rd.length&&seg.every((s,k)=>KAN.test(s)||s===rd[k]))ok=[h,seg.map((s,k)=>KAN.test(s)?{t:s,r:rd[k]}:{t:s})]}
  if(!ok){console.error('辞書',e);continue}m=ok;
 }else{const k=e.match(/^(.*[\u4e00-\u9fff々])([ぁ-んー]+)(ガス)?$/);if(!k){console.error('辞書',e);continue}
  if(/[ぁ-ん]/.test(k[1])){const seg=k[1].match(/[\u4e00-\u9fff々]+|[ぁ-ん]+/g),x=k[2].match(new RegExp('^'+seg.map(s=>KAN.test(s)?'(.+?)':s).join('')+'$'));if(!x){console.error('辞書',e);continue}let n=1;m=[k[1],seg.map(s=>KAN.test(s)?{t:s,r:x[n++]}:{t:s})]}
  else m=[k[1],[{t:k[1],r:k[2]}]]}
 if(!DICT.has(m[0]))DICT.set(m[0],m[1]);DMAX=Math.max(DMAX,m[0].length)}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
// 化学式を、右下の小さい数字つきの形にする（前の数字は大きいまま）
const F=s=>{const m=String(s).match(/^(\d*)(.*)$/);return`<span class="f">${m[1]?`<b class="co">${m[1]}</b>`:''}${m[2].replace(/([A-Za-z])(\d+)/g,'$1<sub>$2</sub>')}</span>`};
const EQ=s=>s.split(/(\+|→)/).map(x=>x==='+'?'<i class="op">+</i>':x==='→'?'<i class="op">→</i>':F(x)).join('');
const cache=new Map();
function toks(s){s=String(s);if(cache.has(s))return cache.get(s);const out=[];let i=0;const push=t=>{const l=out[out.length-1];if(l&&!l.r&&!l.f&&!t.r&&!t.f)l.t+=t.t;else out.push({...t})};
 while(i<s.length){
  if(s[i]==='['){const j=s.indexOf(']',i);push({t:s.slice(i+1,j),f:1});i=j+1;continue}
  if(s[i]==='{'){const j=s.indexOf('}',i),[t,r]=s.slice(i+1,j).split('|');push({t,r});i=j+1;continue}
  const num=s.slice(i).match(/^[0-9]+(年|月|日|時|分|秒)(?!解|子|か)/);if(num){push({t:num[0]});i+=num[0].length;continue}
  let hit=0;for(let n=Math.min(DMAX,s.length-i);n>0;n--){const w=s.substr(i,n);if(DICT.has(w)){DICT.get(w).forEach(push);i+=n;hit=1;break}}
  if(!hit){push({t:s[i]});i++}}
 cache.set(s,out);return out}
// 言葉の切れ目でだけ折り返す
function R(s){const u=[];for(const t of toks(s)){if(t.f)u.push({c:'A',h:/[+→]/.test(t.t)?`<span class="eq">${EQ(t.t)}</span>`:F(t.t)});else if(t.r)u.push({c:t.t,h:`<ruby>${esc(t.t)}<rt>${t.r}</rt></ruby>`});else for(const ch of t.t)u.push({c:ch,h:ch==='\n'?'<br>':esc(ch)})}
 const ch=[];let c={c:'',h:''};const fl=()=>{if(c.c)ch.push(c);c={c:'',h:''}};
 u.forEach(x=>{if(x.c==='\n'){fl();ch.push({h:'<br>',br:1});return}const p=c.c.slice(-1);
  if(p){const pu=/[、。！？]/.test(p)?!/[、。！？」）]/.test(x.c):/[」）]/.test(p)&&!/[、。！？」）とのをにがはもでかよね]/.test(x.c),ka=/[ぁ-んー]/.test(p)&&/^[\u4e00-\u9fffァ-ヶA-Z0-9「（]/.test(x.c)&&!(p==='ー'&&/[ァ-ヶ]/.test(x.c));if(pu||ka||p===' ')fl()}
  c.c+=x.c;c.h+=x.h});fl();
 return ch.map(k=>k.br?k.h:k.c.length<=14?`<span class="w">${k.h}</span>`:k.h).join('<wbr>')}
const plain=s=>toks(s).map(t=>t.t).join('');
