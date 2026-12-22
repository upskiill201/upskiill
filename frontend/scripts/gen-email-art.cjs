/**
 * Draws every picture in Teyro's emails: frontend/public/email/{scene,icon,look.png}.
 *
 *   node frontend/scripts/gen-email-art.cjs [outDir]
 *
 * Tey is the app's own Tey: the shapes are a still copy of
 * mobile/src/components/mascot/Rig.tsx and the poses are read from its acts.ts,
 * so his face, arms and moves always match the app. Mail apps can't draw SVG,
 * so each one is saved as a PNG. Changing a scene? Give it a new name: mail
 * apps keep the old picture under the old one.
 */
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const sharp = require('sharp');
const ROOT = path.resolve(__dirname, '../..');
const OUT = path.resolve(process.argv[2] || ROOT + '/frontend/public/email');

const ts = require('typescript');
const mod={exports:{}};new Function('module','exports',ts.transpileModule(fs.readFileSync(ROOT + '/mobile/src/components/mascot/acts.ts','utf8'),{compilerOptions:{module:1,target:9}}).outputText)(mod,mod.exports);
const {goal,LOOKS}=mod.exports;
const T={skin:'#fece2f',deep:'#f2aa07',cups:'#f65d6c',cupsDeep:'#cf4e5b',ink:'#071233',mouth:'#7c1c2b',tongue:'#f87c87'};
const COAT={blue:{h:'#0172FD',d:'#0152B6',c:'#fff',f:'#fff'},white:{h:'#fff',d:'#BDDAFF',c:'#0172FD',f:'#071233'}};
const HEAD='M150 56C218 56 240 84 240 126S218 194 150 194S60 168 60 126S82 56 150 56Z',TORSO='M150 168C200 168 208 200 208 226S184 262 150 262S92 252 92 226S100 168 150 168Z';
const cup=x=>`M${x} 98q18 0 18 17v24q0 17 -18 17t-18 -17v-24q0 -17 18 -17z`;
const LINE={cool:'M136 162q16 8 30 -6',sad:'M137 169q14 -12 28 0',flat:'M138 164q13 1 25 -4',sly:'M130 161q19 13 36 -8',oops:'M135 164q7 -8 14 0t14 0'};
const OPEN={grin:[21,20,-7],happy:[23,26,0],open:[17,22,-4]};const R=Math.PI/180;let n=0;
const curve=(a,b,r,right)=>{const k=36*r,m=right?-1:1,from=right?192:108,ex=Math.sin(a*R)*k,ey=Math.cos(a*R)*k,far=k+3;return{from,cx:from-m*ex*1.12,cy:210+ey*1.12,x:from-m*(ex+Math.sin((a+b)*R)*far),y:210+ey+Math.cos((a+b)*R)*far}};
function tey(act,s,cx,k=1.36,{coat='white',lx=0,ly=0,ground=404,mouth}={}){
 const p=goal(act,s,lx,ly),L=LOOKS[act],c=COAT[coat],id='t'+n++,mo=mouth||L.mouth;
 const sh=(i,d,f,rim,dx=-7,dy=-9)=>`<clipPath id="${id+i}"><path d="${d}"/></clipPath><path d="${d}" fill="${rim}"/><g clip-path="url(#${id+i})"><path d="${d}" fill="${f}" transform="translate(${dx} ${dy})"/></g>`;
 const l=curve(p.aL,p.bL,p.rL,false),r=curve(p.aR,p.bR,p.rR,true);
 const arms=`<path d="M${l.from} 210Q${l.cx} ${l.cy} ${l.x} ${l.y}M${r.from} 210Q${r.cx} ${r.cy} ${r.x} ${r.y}" stroke="${c.d}" stroke-width="26" stroke-linecap="round" fill="none"/>`;
 const torso=sh('b',TORSO,c.h,c.d)+`<path d="M138 198V218M162 198V214" stroke="${c.c}" stroke-width="5.5" stroke-linecap="round"/>`;
 const foot=(x,ri)=>`<rect x="${x}" y="254" width="38" height="17" rx="8.5" fill="${c.f}" transform="rotate(${(ri?1:-1)*p.feet} ${x+19} 256)"/>`;
 const eye=ri=>{const x=ri?182:118,o=Math.max(0,ri?p.lidR:p.lidL);
  if(p.joy>.5)return`<path d="M${x-21} 134q21 -32 42 0" stroke="${T.ink}" stroke-width="9" stroke-linecap="round" fill="none"/>`;
  const px=x-23+15.6+p.x*8+13.4,py=98+13.5+p.y*8+16.5,q=p.pupil,ty=98+(1-Math.min(1.04,o))*52;
  return`<clipPath id="${id}e${+ri}"><rect x="${x-23}" y="98" width="46" height="52" rx="23"/></clipPath><g clip-path="url(#${id}e${+ri})"><rect x="${x-23}" y="98" width="46" height="52" fill="#fff"/><g transform="translate(${px} ${py}) scale(${q})"><rect x="-13.4" y="-16.5" width="26.8" height="33" rx="13.4" fill="${T.ink}"/><circle cx="-4.6" cy="-7" r="5" fill="#fff"/></g><rect x="${x-50}" y="${ty-80}" width="100" height="80" fill="${T.deep}" transform="rotate(${p.slope*(ri?-1:1)} ${x} ${ty})"/></g>`+(o<.1?`<path d="M${x-21} 134q21 15 42 0" stroke="${T.ink}" stroke-width="7" stroke-linecap="round" fill="none"/>`:'')};
 const brow=ri=>{const x=ri?182:118;return`<g opacity="${ri?1:Math.min(1,p.browShow)}" transform="translate(0 ${-(ri?p.browR:p.browL)*9}) rotate(${p.browTilt*(ri?-1:1)} ${x} 84)"><path d="M${x-14} 86q14 -8 28 0" stroke="${T.ink}" stroke-width="7" stroke-linecap="round" fill="none"/></g>`};
 const op=OPEN[mo];const lips=LINE[mo]?`<path d="${LINE[mo]}" stroke="${T.ink}" stroke-width="6.5" stroke-linecap="round" fill="none"/>`:mo=='wow'?`<ellipse cx="151" cy="167" rx="9" ry="12" fill="${T.mouth}"/>`:op?`<g transform="rotate(${op[2]} 150 161)"><clipPath id="${id}m"><path d="M${150-op[0]} 157q${op[0]} 6 ${op[0]*2} 0q1 ${op[1]} ${-op[0]} ${op[1]}t${-op[0]} ${-op[1]}z"/></clipPath><g clip-path="url(#${id}m)"><rect x="100" y="140" width="100" height="70" fill="${T.mouth}"/><ellipse cx="149" cy="${158+op[1]}" rx="${op[0]*.62}" ry="${op[1]*.45}" fill="${T.tongue}"/></g></g>`:'';
 const tear=L.fx=='tear'?`<path d="M96 152c7 10 10 14 10 19a10 10 0 0 1-20 0c0-5 3-9 10-19Z" fill="#7CD4FF"/>`:'';
 const head=`<g transform="translate(${p.x*3} ${p.dip*7}) rotate(${p.tilt+p.x*2.5} 150 194)"><path d="M170 62Q174 38 192 27" stroke="${T.deep}" stroke-width="8" stroke-linecap="round" fill="none"/><circle cx="197" cy="24" r="10" fill="${T.cups}"/><path d="M58 118C54 36 246 36 242 118" stroke="${T.ink}" stroke-width="13" stroke-linecap="round" fill="none"/>${sh('h',HEAD,T.skin,T.deep)}${sh('l',cup(54),T.cups,T.cupsDeep,0,-7)}${sh('r',cup(246),T.cups,T.cupsDeep,0,-7)}<g transform="translate(${p.x*5} ${p.y*3})">${eye(false)}${eye(true)}${lips}${brow(false)}${brow(true)}${tear}</g></g>`;
 const lower=x=>`<g transform="rotate(${p.tilt*.25} 150 262)">${x}</g>`;
 return`<g transform="translate(${cx} ${ground}) scale(${k}) translate(-150 -271)"><rect x="100" y="266" width="100" height="11" rx="5.5" fill="${T.ink}" opacity=".18"/><g transform="translate(0 ${-Math.max(0,p.jump)*52})">${foot(107)}${foot(155,true)}${lower(L.front?torso+arms:arms+torso)}${head}${lower(`<circle cx="${l.x}" cy="${l.y}" r="14.5" fill="${T.skin}"/><circle cx="${r.x}" cy="${r.y}" r="14.5" fill="${T.skin}"/>`)}</g></g>`};

const star=(x,y,s,c='#fff',o=.9)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0-14C2-4 4-2 14 0 4 2 2 4 0 14-2 4-4 2-14 0-4-2-2-4 0-14Z" fill="${c}" opacity="${o}"/>`;
const conf=(n,seed)=>{let r=seed,o='';const q=()=>(r=(r*16807)%2147483647)/2147483647;const C=['#FFC800','#FF4B4B','#FFFFFF','#58CC02','#CE82FF','#7CD4FF'];for(let i=0;i<n;i++){const x=q()*1120,y=q()*300;if(x>440&&x<680&&y>60)continue;o+=`<rect x="${x}" y="${y}" width="${14+q()*8}" height="${8+q()*4}" rx="3" fill="${C[i%6]}" transform="rotate(${q()*180} ${x} ${y})"/>`}return o};
// props are drawn in 200x200 boxes
const at=(x,y,s,r,g)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s}) translate(-100 -100)">${g}</g>`;
const P={
 mail:`<rect x="14" y="52" width="172" height="122" rx="20" fill="#C9DDF5"/><rect x="14" y="42" width="172" height="122" rx="20" fill="#fff"/><path d="M24 56 88 108a19 19 0 0 0 24 0L176 56" fill="none" stroke="#A9CBF3" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><circle cx="166" cy="48" r="30" fill="#46A302"/><circle cx="166" cy="44" r="30" fill="#58CC02"/><path d="m152 44 10 10 19-19" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`,
 lock:`<path d="M62 92V64a38 38 0 0 1 76 0v28" fill="none" stroke="#fff" stroke-width="18"/><rect x="34" y="92" width="132" height="98" rx="24" fill="#E5A400"/><rect x="34" y="84" width="132" height="98" rx="24" fill="#FFC800"/><circle cx="100" cy="124" r="14" fill="#8A5A00"/><rect x="93" y="126" width="14" height="32" rx="7" fill="#8A5A00"/>`,
 key:`<g fill="none" stroke="#E5A400" stroke-width="20" stroke-linecap="round"><circle cx="58" cy="104" r="34"/><path d="M94 104h88M150 104v30M178 104v24"/></g><g fill="none" stroke="#FFC800" stroke-width="20" stroke-linecap="round"><circle cx="58" cy="96" r="34"/><path d="M94 96h88M150 96v30M178 96v24"/></g>`,
 shield:`<path d="M100 14 176 40v56c0 48-34 78-76 96-42-18-76-48-76-96V40Z" fill="#46A302"/><path d="M100 6 176 32v56c0 48-34 78-76 96-42-18-76-48-76-96V32Z" fill="#58CC02"/><path d="M100 6v178C58 166 24 136 24 88V32Z" fill="#79E023" opacity=".6"/><path d="m66 94 24 24 46-46" fill="none" stroke="#fff" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>`,
 flame:`<path d="M104 8c14 34 62 52 62 108a66 66 0 0 1-132 4c0-26 12-40 24-56 4 14 10 20 18 22 2-32 8-56 28-78Z" fill="#E56A00"/><path d="M104 2c14 34 62 52 62 108a66 66 0 0 1-132 4c0-26 12-40 24-56 4 14 10 20 18 22 2-32 8-56 28-78Z" fill="#FFB020"/><path d="M102 86c8 18 32 28 32 54a34 34 0 0 1-68 0c0-22 24-32 36-54Z" fill="#FFF0B8"/>`,
 play:`<ellipse cx="100" cy="124" rx="86" ry="60" fill="#46A302"/><ellipse cx="100" cy="104" rx="86" ry="60" fill="#58CC02"/><path d="M84 76v56l46-28Z" fill="#fff" stroke="#fff" stroke-width="10" stroke-linejoin="round"/>`,
 node:`<ellipse cx="100" cy="122" rx="80" ry="56" fill="#004A9E"/><ellipse cx="100" cy="104" rx="80" ry="56" fill="#5FB0FF"/><path d="m76 104 16 16 34-34" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>`,
 locked:`<ellipse cx="100" cy="122" rx="80" ry="56" fill="#004A9E"/><ellipse cx="100" cy="104" rx="80" ry="56" fill="#3D94FF"/><rect x="78" y="98" width="44" height="34" rx="8" fill="#CFE5FF"/><path d="M86 98V88a14 14 0 0 1 28 0v10" fill="none" stroke="#CFE5FF" stroke-width="8"/>`,
 phone:`<rect x="44" y="8" width="112" height="188" rx="26" fill="#071233"/><rect x="54" y="18" width="92" height="168" rx="18" fill="#fff"/><path d="M100 58c-20 0-30 14-30 32 0 20-6 26-10 32h80c-4-6-10-12-10-32 0-18-10-32-30-32Z" fill="#FFC800"/><path d="M88 128a12 12 0 0 0 24 0Z" fill="#E5A400"/><circle cx="130" cy="58" r="15" fill="#FF4B4B"/>`,
 chat:`<path d="M34 30h118a22 22 0 0 1 22 22v52a22 22 0 0 1-22 22H84l-34 32v-32H34a22 22 0 0 1-22-22V52a22 22 0 0 1 22-22Z" fill="#C9DDF5"/><path d="M34 22h118a22 22 0 0 1 22 22v52a22 22 0 0 1-22 22H84l-34 32v-32H34a22 22 0 0 1-22-22V44a22 22 0 0 1 22-22Z" fill="#fff"/><g fill="#0172FD"><circle cx="60" cy="70" r="10"/><circle cx="93" cy="70" r="10"/><circle cx="126" cy="70" r="10"/></g>`,
 heart:`<path d="M100 178C40 138 18 108 18 74a42 42 0 0 1 82-16 42 42 0 0 1 82 16c0 34-22 64-82 104Z" fill="#D93636"/><path d="M100 170C40 130 18 100 18 66a42 42 0 0 1 82-16 42 42 0 0 1 82 16c0 34-22 64-82 104Z" fill="#FF4B4B"/><ellipse cx="54" cy="58" rx="14" ry="9" transform="rotate(-36 54 58)" fill="#fff" opacity=".55"/>`,
 trophy:`<path d="M46 40H18c0 34 16 52 42 54M154 40h28c0 34-16 52-42 54" fill="none" stroke="#E5A400" stroke-width="13"/><path d="M44 20h112v46c0 38-22 62-56 62S44 104 44 66Z" fill="#FFC800"/><path d="M60 20h22v98C66 108 60 90 60 66Z" fill="#FFE57A"/><rect x="88" y="124" width="24" height="30" fill="#E5A400"/><rect x="58" y="150" width="84" height="32" rx="10" fill="#E5A400"/><rect x="58" y="144" width="84" height="30" rx="10" fill="#FFC800"/>`,
 card:`<rect x="10" y="50" width="180" height="120" rx="20" fill="#2B70C9"/><rect x="10" y="40" width="180" height="120" rx="20" fill="#7CD4FF"/><rect x="10" y="66" width="180" height="26" fill="#071233"/><rect x="28" y="112" width="66" height="14" rx="7" fill="#fff"/><rect x="28" y="134" width="40" height="10" rx="5" fill="#fff" opacity=".7"/>`,
 warn:`<circle cx="100" cy="108" r="78" fill="#D93636"/><circle cx="100" cy="98" r="78" fill="#FF4B4B"/><rect x="88" y="50" width="24" height="60" rx="12" fill="#fff"/><circle cx="100" cy="136" r="14" fill="#fff"/>`,
 check:`<circle cx="100" cy="108" r="78" fill="#46A302"/><circle cx="100" cy="98" r="78" fill="#58CC02"/><path d="m64 98 26 26 48-48" fill="none" stroke="#fff" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/>`,
 gift:`<rect x="26" y="88" width="148" height="100" rx="14" fill="#D93636"/><rect x="26" y="80" width="148" height="98" rx="14" fill="#FF4B4B"/><rect x="16" y="58" width="168" height="42" rx="12" fill="#FF6B6B"/><rect x="86" y="58" width="28" height="120" fill="#FFC800"/><path d="M100 58C62 58 50 40 58 26s36-4 42 32c6-36 34-46 42-32s-4 32-42 32Z" fill="none" stroke="#FFC800" stroke-width="13" stroke-linejoin="round"/>`,
 receipt:`<path d="M44 14h112v170l-19-14-18 14-19-14-19 14-18-14-19 14Z" fill="#fff"/><g fill="#C9DDF5"><rect x="62" y="38" width="76" height="12" rx="6"/><rect x="62" y="64" width="50" height="12" rx="6"/><rect x="62" y="90" width="60" height="12" rx="6"/></g><rect x="62" y="120" width="76" height="18" rx="9" fill="#58CC02"/>`,
 cal:`<rect x="22" y="40" width="156" height="146" rx="22" fill="#C9DDF5"/><rect x="22" y="32" width="156" height="146" rx="22" fill="#fff"/><path d="M22 54a22 22 0 0 1 22-22h112a22 22 0 0 1 22 22v22H22Z" fill="#FF4B4B"/><rect x="56" y="16" width="14" height="34" rx="7" fill="#071233"/><rect x="130" y="16" width="14" height="34" rx="7" fill="#071233"/><g fill="#D7E6F8">${[0,1,2,3].map(i=>`<rect x="${42+i*31}" y="92" width="22" height="22" rx="7"/><rect x="${42+i*31}" y="124" width="22" height="22" rx="7"/>`).join('')}</g><rect x="104" y="124" width="22" height="22" rx="7" fill="#FF9600"/>`,
 bars:`<g><rect x="20" y="112" width="42" height="74" rx="12" fill="#7CD4FF"/><rect x="79" y="70" width="42" height="116" rx="12" fill="#FFC800"/><rect x="138" y="22" width="42" height="164" rx="12" fill="#58CC02"/></g>`,
 coins:`<g>${[0,1,2,3].map(i=>`<ellipse cx="100" cy="${166-i*28}" rx="66" ry="24" fill="#E5A400"/><ellipse cx="100" cy="${156-i*28}" rx="66" ry="24" fill="#FFC800"/>`).join('')}<ellipse cx="100" cy="72" rx="46" ry="14" fill="#FFE57A"/></g>`,
 cloud:`<path d="M56 130a38 38 0 0 1 4-76 50 50 0 0 1 94 12 33 33 0 0 1-2 64Z" fill="#DCE9F8"/><g stroke="#7CD4FF" stroke-width="10" stroke-linecap="round"><path d="m66 150-8 24M102 150l-8 24M138 150l-8 24"/></g>`,
 moon:`<path d="M128 24a78 78 0 1 0 50 112A66 66 0 0 1 128 24Z" fill="#FFE57A"/>`,
 medal:`<path d="M62 6h34l18 70H84ZM138 6h-34L86 76h30Z" fill="#FF4B4B"/><circle cx="100" cy="132" r="58" fill="#E5A400"/><circle cx="100" cy="124" r="58" fill="#FFC800"/><circle cx="100" cy="124" r="42" fill="#FFE57A"/><path d="m100 94 9 19 21 3-15 15 4 21-19-10-19 10 4-21-15-15 21-3Z" fill="#E5A400"/>`,
 pause:`<circle cx="100" cy="108" r="78" fill="#B4C7DE"/><circle cx="100" cy="98" r="78" fill="#fff"/><rect x="70" y="66" width="22" height="64" rx="9" fill="#0172FD"/><rect x="108" y="66" width="22" height="64" rx="9" fill="#0172FD"/>`,
};
const B='#0172FD';
const S={
 verify:[B,tey('hmm',.5,430)+at(800,215,1.25,8,P.mail)+star(210,120,1.6)+star(240,270,1)+star(620,80,1.2,'#FFC800')],
 password:[B,tey('oops',.8,560)+at(250,215,1.1,-8,P.lock)+at(870,215,1.1,-22,P.key)+star(390,80,1.2,'#FFC800')+star(730,320,1)],
 security:['#071233',tey('shades',.62,430,1.36,{coat:'blue',mouth:'flat'}).replace(/$/,'')+at(800,210,1.25,6,P.shield)+star(210,120,1.6,'#7CD4FF')+star(620,90,1,'#7CD4FF')],
 welcome:[B,conf(46,77)+tey('yes',.2,560,1.2)],
 lesson:[B,`<path d="M470 330C560 330 560 230 650 230S750 130 850 130" fill="none" stroke="#3D94FF" stroke-width="26" stroke-linecap="round" stroke-dasharray="2 44"/>`+tey('point',.4,240)+at(520,320,.85,0,P.play)+at(715,215,.75,0,P.locked)+at(900,115,.7,0,P.locked)+star(610,110,1.4,'#FFC800')],
 resume:[B,tey('sulk',1,250)+at(520,320,.8,0,P.node)+at(715,220,.9,0,P.play)+at(920,120,.7,0,P.locked)+star(600,110,1.4,'#FFC800')],
 streak:['#C93A00',tey('guilt',1,360,1.36,{coat:'blue'})+at(740,230,1.5,0,P.flame)+at(970,110,.55,0,P.moon)+star(150,120,1.3,'#FFE57A')+star(180,270,.9,'#FFE57A')+star(930,270,1.1,'#FFE57A')],
 week:[B,tey('fire',.14,360)+at(790,225,1.35,0,P.bars)+star(150,110,1.4,'#FFC800')+star(960,100,1.4,'#FFC800')+star(600,90,1)],
 leagueUp:['#7B3FE4',conf(34,991)+tey('yes',.2,360,1.2)+at(800,225,1.4,0,P.trophy)],
 league:['#7B3FE4',tey('nice',.7,360)+at(800,225,1.3,0,P.trophy)+star(150,120,1.4)+star(980,130,1.2)],
 award:['#7B3FE4',conf(38,4242)+tey('bow',2,360)+at(790,215,1.4,0,P.medal)],
 chat:[B,tey('hey',.5,360)+at(790,190,1.3,3,P.chat)+at(960,310,.5,10,P.heart)+star(150,120,1.3)],
 phone:[B,tey('point',.4,360)+at(800,215,1.75,8,P.phone)+star(150,120,1.4,'#FFC800')+star(980,140,1.2)],
 missing:['#3E5C8A',tey('sad',1,560,1.36,{coat:'blue'})+at(260,140,1.1,0,P.cloud)+at(870,220,1,8,P.cal)],
 back:[B,tey('hey',.1,360)+at(810,215,1.25,6,P.cal)+star(150,120,1.4,'#FFC800')+star(620,90,1.1)],
 paid:['#2F8F00',conf(24,313)+tey('yes',.2,360,1.2,{coat:'blue'})+at(800,215,1.45,6,P.receipt)],
 card:['#D9480F',tey('oops',.8,360,1.36,{coat:'blue'})+at(790,215,1.4,-7,P.card)+at(920,115,.55,8,P.warn)+star(150,130,1.3)],
 time:[B,tey('point',.4,360)+at(800,215,1.4,6,P.cal)+star(150,120,1.4,'#FFC800')+star(980,120,1.2)],
 paused:['#3E5C8A',tey('sad',1,360,1.36,{coat:'blue'})+at(790,225,1.35,0,P.pause)+star(150,130,1.3,'#9DB8DC')+star(970,120,1.1,'#9DB8DC')],
 gift:[B,tey('nice',.7,360)+at(800,220,1.45,5,P.gift)+star(150,120,1.5,'#FFC800')+star(600,90,1.2)+star(990,110,1.3)],
 done:[B,tey('nice',.7,360)+at(800,220,1.3,0,P.check)+star(150,120,1.3,'#FFC800')+star(970,110,1.2)],
 studio:['#071233',tey('point',.4,360,1.36,{coat:'blue'})+at(800,225,1.35,0,P.bars)+star(150,120,1.4,'#7CD4FF')+star(980,110,1.2,'#7CD4FF')],
 payout:['#071233',tey('yes',.2,360,1.2,{coat:'blue'})+at(800,235,1.35,0,P.coins)+star(150,120,1.4,'#FFC800')+star(980,110,1.2,'#FFC800')],
};
const shade=(h,a)=>'#'+[1,3,5].map(i=>Math.max(0,Math.round(parseInt(h.slice(i,i+2),16)*a)).toString(16).padStart(2,'0')).join('');
// small icons for the cards, 88x88 shown at 40-44
const I={flame:P.flame,trophy:P.trophy,heart:P.heart,check:P.check,cal:P.cal,gift:P.gift,shield:P.shield,card:P.card,phone:P.phone,chat:`<circle cx="100" cy="100" r="96" fill="#0172FD"/>`+at(100,104,.62,0,P.chat),
 play:P.play,bolt:`<path d="M116 8 34 112h56l-14 80 90-112h-58Z" fill="#E5A400"/><path d="M116 2 34 106h56l-14 78 90-110h-58Z" fill="#FFC800" stroke="#FFC800" stroke-width="8" stroke-linejoin="round"/>`,
 book:`<path d="M100 48C78 30 46 28 16 34v128c30-6 62-4 84 14 22-18 54-20 84-14V34c-30-6-62-4-84 14Z" fill="#0172FD"/><path d="M100 48C78 30 46 28 28 32v116c26-4 52 0 72 14Z" fill="#7CD4FF"/><path d="M100 48c22-18 54-20 72-16v116c-26-4-52 0-72 14Z" fill="#CFE5FF"/>`,
 friends:`<circle cx="68" cy="66" r="34" fill="#CE82FF"/><path d="M8 176c0-40 26-66 60-66s60 26 60 66Z" fill="#CE82FF"/><circle cx="140" cy="78" r="28" fill="#58CC02"/><path d="M92 180c0-34 20-58 48-58s50 24 50 58Z" fill="#58CC02"/>`,
 bell:`<path d="M100 20c-38 0-56 26-56 60 0 38-12 48-22 62h156c-10-14-22-24-22-62 0-34-18-60-56-60Z" fill="#FFC800"/><path d="M76 154a24 24 0 0 0 48 0Z" fill="#E5A400"/>`,
 mute:`<path d="M100 20c-38 0-56 26-56 60 0 38-12 48-22 62h156c-10-14-22-24-22-62 0-34-18-60-56-60Z" fill="#C3CFDF"/><path d="M34 34l132 132" stroke="#FF4B4B" stroke-width="20" stroke-linecap="round"/>`,
 day:`<circle cx="100" cy="100" r="80" fill="none" stroke="#FFB020" stroke-width="16" stroke-dasharray="26 20"/>`,
};
(async()=>{const b=await chromium.launch();fs.mkdirSync(OUT+'/scene',{recursive:true});fs.mkdirSync(OUT+'/icon',{recursive:true});
const p=await b.newPage({viewport:{width:1120,height:440}});
for(const [n,[c,svg]] of Object.entries(S)){await p.setContent(`<body style="margin:0;background:${c};width:1120px;height:440px;position:relative;overflow:hidden"><svg width="1120" height="440" style="position:absolute;inset:0"><circle cx="560" cy="430" r="400" fill="#fff" opacity=".07"/><circle cx="560" cy="430" r="280" fill="#fff" opacity=".07"/><rect y="406" width="1120" height="34" fill="${c}"/><ellipse cx="560" cy="406" rx="470" ry="20" fill="${shade(c,.8)}"/>${svg}</svg></body>`);await p.waitForTimeout(60);await p.screenshot({path:`${OUT}/scene/${n}.png`});}
const lp=await b.newPage({viewport:{width:132,height:132}});await lp.setContent(`<body style="margin:0">${fs.readFileSync(ROOT + '/frontend/public/Tey Logo and icons/tey-look.svg','utf8').replace('width="1024" height="1024">','width="132" height="132">')}</body>`);await lp.screenshot({path:OUT+'/look.png'});
const q=await b.newPage({viewport:{width:88,height:88}});
for(const [n,g] of Object.entries(I)){await q.setContent(`<body style="margin:0;background:transparent"><svg width="88" height="88" viewBox="-4 -4 208 208">${g}</svg></body>`);await q.screenshot({path:`${OUT}/icon/${n}.png`,omitBackground:true});}
await b.close();
// Flat art: a small palette keeps each scene under 25 KB.
for(const n of Object.keys(S))fs.writeFileSync(`${OUT}/scene/${n}.png`,await sharp(`${OUT}/scene/${n}.png`).png({palette:true,colours:200,dither:0,effort:10}).toBuffer());
// Each colour must match SCENES in backend/src/email/templates/shared.ts.
for(const [n,[c]] of Object.entries(S))console.log(n,c)})();

