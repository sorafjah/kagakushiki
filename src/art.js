// ── 絵（すべてSVG） ──
const INK='#1d2b3a';
const svg=(w,h,s,c='')=>`<svg viewBox="0 0 ${w} ${h}" class="${c}"${/ sl$/.test(c)?' preserveAspectRatio="xMidYMid slice"':''} aria-hidden="true">${s}</svg>`;
// 原子の玉。g=1 は「まわりに続く原子」（うすい点線）
const ball=(e,x,y,g,r=rad(e))=>g?`<circle cx="${x}" cy="${y}" r="${r-1.5}" class="gh" fill="${EL[e][1]}"/>`:`<g class="at" transform="translate(${x} ${y})"><circle r="${r-1}" fill="${EL[e][1]}" stroke="${INK}" stroke-width="2.4"/><path d="M${-r*.62} ${-r*.3}A${r*.7} ${r*.7} 0 0 1 ${-r*.2} ${-r*.66}" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" opacity=".75"/><text y="${r*.36}" font-size="${r*(e.length>1?.92:1.02)}" fill="${EL[e][2]}">${e}</text></g>`;
const halo=a=>`<g class="halo">${a.map(([e,x,y])=>`<circle cx="${x}" cy="${y}" r="${rad(e)+6}"/>`).join('')}</g>`;
const unit=(k,v)=>(SUB[k].mol?halo(v):'')+v.map(a=>ball(...a)).join('');
// 分子をつくらない物質：まわりに同じ並びが続いているようす
function ghosts(k,n,w,h,sc,f,rich){const L=SUB[k].lat;if(!L)return'';const x0=w/2/sc-f.tw/2,y0=h/2/sc-f.th/2,W=w/sc,H=h/sc;let o='';
 for(let r=Math.floor(-y0/L.h)-1;y0+r*L.h<H+L.h;r++)for(let c=Math.floor(-x0/L.w)-2;x0+c*L.w<W+L.w;c++){const i=r*f.cols+c;if(r>=0&&c>=0&&c<f.cols&&i<n)continue;const V=L.v,v=V[((c%V.length)+V.length)%V.length];const X=x0+L.w*(c+.5)+(r&1?L.shift:0),Y=y0+L.h*(r+.5);for(const[e,x,y]of v){const a=X+x,b=Y+y;if(a>-24&&a<W+24&&b>-24&&b<H+24)o+=ball(e,+a.toFixed(1),+b.toFixed(1),!rich)}}
 return`<g transform="scale(${sc.toFixed(3)})"${rich?' class="rich"':''}>${o}</g>`}
// 動かない図：物質 k を n こ、w×h の中に
function still(k,n,w,h,max=2,cls='still'){const f=fit(k,n,w-16,h-16),sc=Math.min(f.s,max);return svg(w,h,(SUB[k].lat?`<rect width="${w}" height="${h}" class="lbg"/>`:'')+ghosts(k,n,w,h,sc,f)+place(k,n,w,h,sc,f).map(p=>`<g transform="translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) scale(${sc.toFixed(3)})">${unit(k,p.v)}</g>`).join(''),cls)}
const atomPic=(e,s=1.6)=>svg(80,80,`<g transform="translate(40 40) scale(${s})">${ball(e,0,0)}</g>`);
const st=`stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
// 指さす手（指先が x,y）
const HAND=(x,y)=>`<g transform="translate(${x} ${y})"><path d="M-8 8C-8 -3 8 -3 8 8V34C9 28 21 28 22 36C24 31 35 32 35 41C38 37 47 39 47 47V62C47 78 38 84 22 84H12C2 84 -4 80 -10 71L-25 50C-30 42 -20 35 -14 42L-8 49Z" fill="#fff" ${st}/><path d="M8 34V46M22 38V48M35 42V50" fill="none" ${st}/></g>`;
const P=(d,f='none')=>`<path d="${d}" fill="${f}" ${st}/>`,Q=(x,y,w,h,r,f)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${st}/>`,O=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${st}/>`,T=(x,y,s,t,f=INK)=>`<text x="${x}" y="${y}" font-size="${s}" fill="${f}" class="tx">${t}</text>`;
const EX={
 H:['水をつくっている元素。燃料電池の車の燃料にもなるよ',P('M100 14C124 50 142 72 142 96A42 42 0 0 1 58 96C58 72 76 50 100 14Z','#8fd0f0')+P('M78 98A22 22 0 0 0 96 118')],
 He:['空気より軽いから、風船に使われるよ',P('M100 98C92 112 110 120 100 136')+`<ellipse cx="100" cy="56" rx="38" ry="44" fill="#f08a7a" ${st}/>`+P('M94 100L106 100 100 92Z','#f08a7a')],
 C:['えんぴつのしんや、木炭に入っているよ',P('M30 96L122 22 140 44 48 118Z','#f6c945')+P('M30 96L48 118 18 126Z','#f3dcb8')+P('M23 111L30 121 18 126Z','#3b434b')+P('M122 22L136 11 154 33 140 44Z','#ef8f86')],
 N:['空気の約78％は窒素。お菓子の袋にも入っているよ',P('M58 18L142 18 136 30 142 122 58 122 64 30Z','#8fc7a4')+P('M58 18L142 18 136 30 64 30Z','#d9ece0')+O(100,78,24,'#f6d98a')+P('M88 72Q100 84 112 72')],
 O:['空気の約21％は酸素。ものが燃えるときに使われるよ',Q(84,72,32,56,4,'#f4efe2')+P('M100 72L100 60')+P('M100 10C118 32 118 44 114 52A15 15 0 0 1 86 52C82 42 92 32 100 10Z','#f59a32')],
 Na:['食塩（塩化ナトリウム）に入っているよ',P('M70 46L130 46 138 126 62 126Z','#eaf4fb')+P('M70 46Q72 16 100 16Q128 16 130 46Z','#a7b5c2')+O(90,32,2,INK)+O(110,32,2,INK)+O(100,26,2,INK)+P('M66 90L134 90 138 126 62 126Z','#ffffff')],
 Mg:['豆ふを固める「にがり」に入っているよ',P('M44 60L112 40 160 58 92 80Z','#ffffff')+P('M44 60L92 80 92 122 44 100Z','#f3f0e6')+P('M92 80L160 58 160 98 92 122Z','#e4dfd0')],
 Al:['アルミ缶や、1円玉に使われているよ',P('M66 28L134 28 140 40 140 112 132 124 68 124 60 112 60 40Z','#c9d3dd')+`<ellipse cx="100" cy="28" rx="34" ry="9" fill="#eef2f6" ${st}/>`+P('M60 60L140 60 140 94 60 94Z','#5aa0d8')+P('M94 26L108 26')],
 S:['火山のまわりに、黄色いかたまりが見られるよ',P('M14 124L74 36 92 44 108 36 126 42 186 124Z','#9a8a7a')+P('M74 36C66 20 84 10 92 18 98 4 122 8 118 24 132 24 134 38 126 42L108 36 92 44Z','#e6ebef')+P('M66 124L82 100 102 108 122 96 138 124Z','#f6d33c')],
 Cl:['食塩に入っているよ。プールの消毒にも使われるよ',Q(18,40,164,84,8,'#8fd3ee')+P('M34 72Q48 60 62 72T90 72T118 72T146 72T166 72')+P('M34 98Q48 86 62 98T90 98T118 98T146 98T166 98')+P('M128 62L128 18Q128 10 136 10T144 18')+P('M156 62L156 18Q156 10 164 10T172 18')+P('M128 40L156 40')],
 K:['バナナに多く入っているよ。肥料にも使われるよ',P('M52 18C44 74 84 124 158 112 164 110 164 100 158 98 112 96 80 62 72 16Z','#f8d84a')+P('M52 18L54 6 68 6 72 16Z','#8a6a3a')+P('M62 20C62 66 96 106 160 106')],
 Ca:['骨や、貝がらに入っているよ',P('M58 88L112 34A16 16 0 1 1 138 26A16 16 0 1 1 132 54L78 106A16 16 0 1 1 52 116A16 16 0 1 1 58 88Z','#fbf6e6')],
 Fe:['くぎや、はさみ、橋に使われているよ',P('M42 24L64 10 72 22 50 38Z','#a9b2bb')+P('M52 34L62 27 140 116 150 130 134 122Z','#c3cad1')],
 Cu:['10円玉や、電線に使われているよ',O(100,70,54,'#d98a4e')+O(100,70,44,'#e49c60')+T(100,86,42,'10')],
 Zn:['乾電池や、5円玉に使われているよ',O(100,70,54,'#e4bf4c')+O(100,70,15,'#ffffff')+T(100,46,24,'五')+T(100,114,22,'円')],
 Ag:['食器や、指輪に使われるよ',`<ellipse cx="100" cy="40" rx="24" ry="32" fill="#dde4ea" ${st}/>`+P('M96 72L104 72 110 128 90 128Z','#dde4ea')+P('M88 28Q92 18 100 18')],
 Ba:['花火の緑色を出すのに使われるよ',`<rect x="22" y="8" width="156" height="124" rx="12" fill="#22324a"/>`+Array.from({length:12},(_,i)=>{const a=i*Math.PI/6,c=Math.cos(a),s=Math.sin(a);return`<path d="M${100+c*14} ${70+s*14}L${100+c*40} ${70+s*40}" stroke="#7fdc7a" stroke-width="5" stroke-linecap="round"/><circle cx="${100+c*52}" cy="${70+s*52}" r="4.5" fill="#c9f5b8"/>`}).join('')],
 Au:['指輪や、電子部品に使われるよ',P('M36 112L52 66 148 66 164 112Z','#f0c02e')+P('M52 66L70 44 166 44 148 66Z','#f9da70')+P('M148 66L166 44 182 88 164 112Z','#d29f14')+T(100,97,24,'Au')]
};
const exPic=(e,c='')=>svg(200,140,EX[e][1],c);
// ボタンの記号
const IC={back:'M15 5L8 12L15 19',next:'M9 5L16 12L9 19',up:'M12 7L19 17L5 17Z',down:'M12 17L5 7L19 7Z',undo:'M5 5V11H11M5.5 11A7.5 7.5 0 1 1 7 17.5',play:'M8 5L19 12L8 19Z',ok:'M4 13L10 19L20 6',close:'M6 6L18 18M18 6L6 18',on:'M4 9V15H8L13 19V5L8 9ZM16.5 9A4 4 0 0 1 16.5 15M18.5 6.5A8 8 0 0 1 18.5 17.5',off:'M4 9V15H8L13 19V5L8 9ZM17 9.5L22 14.5M22 9.5L17 14.5'};
const ic=(k,f)=>`<svg viewBox="0 0 24 24" class="ic" aria-hidden="true"><path d="${IC[k]}" fill="${f||/^(up|down|play)$/.test(k)?'currentColor':'none'}" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
