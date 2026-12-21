/** One page to hear every sound, with the choices side by side: .preview/16-sounds.html. Run after mix-sounds.mjs. */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const dir = path.resolve(here, '../.preview/sounds/listen');
const pickedPath = path.join(here, 'sounds-picked.json');
const picked = fs.existsSync(pickedPath) ? JSON.parse(fs.readFileSync(pickedPath, 'utf8')) : {};

const GROUPS = [
  ['Answers', [['correct1', 'Right'], ['correct2', 'Right, 2 in a row'], ['correct3', '3 in a row'], ['correct4', '4 or 5 in a row'], ['correct5', '6 or more in a row'], ['wrong', 'Wrong'], ['heartLost', 'A heart is lost'], ['noHearts', 'Out of hearts'], ['hint', 'Hint'], ['skip', 'Skip'], ['combo', 'On a run'], ['comboBig', '10 or more in a row'], ['fixMistakes', "Let's fix your mistakes"]]],
  ['Big moments', [['complete', 'Lesson complete'], ['perfect', 'Perfect lesson'], ['streak', 'Streak lights up'], ['chestOpen', 'Chest opens'], ['award', 'Award won'], ['promoted', 'Up a league'], ['duelWin', 'Duel won'], ['course', 'New course'], ['pro', 'Trial starts']]],
  ['More moments', [['start', 'Lesson starts'], ['gate', 'Next part opens'], ['rankUp', 'Up the league table'], ['quest', 'Quest done'], ['streakSaved', 'Streak saved'], ['streakLost', 'Streak lost'], ['friend', 'New friend'], ['promise', 'A promise'], ['duelStart', 'Duel starts'], ['duelLose', 'Duel lost'], ['duelTie', 'Duel tied'], ['weekDone', 'League week over']]],
  ['Small things', [['charge', 'Hold to promise'], ['chestTap1', 'Chest, first knock'], ['chestTap2', 'Chest, second knock'], ['prize', 'Prize pops out'], ['coins', 'Coins'], ['buy', 'Bought'], ['like', 'Like'], ['cheer', 'Cheer'], ['nudge', 'Nudge'], ['sent', 'Sent'], ['saved', 'Saved'], ['plant', 'Something appears'], ['land', 'Tey lands'], ['stat', 'Score card'], ['error', 'Something went wrong']]],
  ['Touches', [['tap', 'Button'], ['next', 'Next'], ['back', 'Back'], ['tab', 'Tab'], ['select', 'Pick an answer'], ['tile', 'Word tile'], ['match', 'Join a pair'], ['sheetOpen', 'Card opens'], ['sheetClose', 'Card closes'], ['toggleOn', 'Switch on'], ['toggleOff', 'Switch off'], ['locked', 'Locked'], ['count', 'Counting up']]],
  ['Music', [['world', 'Welcome'], ['lesson', 'Lesson'], ['roll', 'On a run'], ['duel', 'Duel'], ['glow', 'Rewards']]],
];

const data = {};
const files = fs.readdirSync(dir);
const versions = (name) => files.filter((f) => f.startsWith(`${name}-`)).map((f) => path.parse(f).name.slice(name.length + 1)).sort();
for (const f of files) {
  if (f.endsWith('.mp3')) continue;
  data[path.parse(f).name] = execFileSync('ffmpeg', ['-loglevel', 'error', '-i', path.join(dir, f), '-c:a', 'libmp3lame', '-b:a', '96k', '-f', 'mp3', '-'], { maxBuffer: 1 << 26 }).toString('base64');
}
const row = ([name, label]) => {
  const all = versions(name);
  if (all.length === 0) return '';
  const mine = picked[name] ?? (all.includes('A') ? 'A' : 'B1');
  if (all.length === 1) return `<button class="one" data-p="${name}-${all[0]}">${label}</button>`;
  return `<div class="many"><b>${label}</b><span>${all.map((v, i) => `<button data-p="${name}-${v}" data-n="${name}"${v === mine ? ' class="on"' : ''}>${i + 1}</button>`).join('')}</span></div>`;
};
// A lesson as it's heard: [seconds, sound, what's happening].
const STORY = [
  [0, 'tab', 'Tab'], [0.7, 'tap', 'Start'], [1, 'start', 'The lesson starts'], [3.1, 'next', 'Next card'], [4, 'next', 'Next card'], [5, 'gate', 'Practice opens'], [7.2, 'select', 'Pick'], [7.9, 'correct1', 'Right'], [9.3, 'select', 'Pick'], [10, 'correct2', 'Right again'],
  [11.4, 'tile', 'Word'], [11.75, 'tile', 'Word'], [12.1, 'tile', 'Word'], [12.8, 'correct3', 'Three in a row'], [12.85, 'combo', 'Three in a row!'], [15.2, 'select', 'Pick'], [15.9, 'wrong', 'Not quite'], [16.5, 'heartLost', 'A heart goes'], [18.1, 'fixMistakes', 'Fix it'], [19.7, 'select', 'Pick'], [20.4, 'correct1', 'Right'],
  [22, 'complete', 'Lesson complete'], [24.6, 'stat', 'XP'], [24.9, 'stat', 'Coins'], [25.2, 'stat', 'Accuracy'], [26.9, 'streak', 'Streak'], [30, 'chestTap1', 'Knock'], [30.8, 'chestTap2', 'Knock'], [31.7, 'chestOpen', 'Chest!'], [32.5, 'prize', 'Prize'],
];
const html = `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Teyro sounds</title><style>
body{font:17px/1.45 system-ui,sans-serif;margin:0 auto;max-width:860px;padding:28px 20px 80px;color:#071233;background:#fff}h1{font-size:34px;margin:0 0 6px}h2{margin:38px 0 12px;font-size:23px}p{margin:0 0 14px;color:#42506b}
button{font:700 16px system-ui;border:2px solid #d5deeb;border-radius:14px;background:#fff;color:#071233;padding:12px 16px;cursor:pointer}button:hover{border-color:#0172fd}button.now{background:#e6f1ff;border-color:#0172fd}
.g{display:flex;flex-wrap:wrap;gap:10px}.many{flex:1 1 100%;display:flex;justify-content:space-between;align-items:center;gap:12px;padding:8px 0;border-bottom:1px solid #e8eef6}.many span{display:flex;gap:8px}.many .on{background:#0172fd;border-color:#0172fd;color:#fff}
#story{background:#0172fd;border-color:#0172fd;color:#fff;font-size:19px;padding:16px 26px}#say{display:inline-block;margin-left:14px;font-weight:700;color:#0172fd}#o{background:#f1f6ff;border-radius:14px;padding:14px 16px;font-weight:700}</style>
<h1>Teyro sounds</h1><p>Tap anything to hear it. Good speakers or headphones help.</p><p><button id="story">Play a whole lesson</button><span id="say" aria-live="polite"></span></p>
${GROUPS.map(([title, list]) => {
  const rows = list.map(row).join('');
  return rows && `<h2>${title}</h2>${/class="many"/.test(rows) ? '<p>Try each number. The last one you tap is your pick.</p>' : ''}<div class="g">${rows}</div>`;
}).join('')}
<h2>Your picks</h2><div id="o">You haven't changed any yet.</div>
<script>const D=${JSON.stringify(data)},S=${JSON.stringify(STORY)};const c=new AudioContext(),B={};const pick=${JSON.stringify(picked)},new_={};let playing=[],timers=[],telling=false;
const buf=async k=>B[k]??=await c.decodeAudioData(Uint8Array.from(atob(D[k]),x=>x.charCodeAt(0)).buffer);
const stop=()=>{playing.forEach(s=>{try{s.stop()}catch{}});playing=[];telling=false;timers.forEach(clearTimeout);timers=[];say.textContent='';document.querySelectorAll('.now').forEach(b=>b.classList.remove('now'))};
const at=async(k,t)=>{const s=c.createBufferSource();s.buffer=await buf(k);s.connect(c.destination);s.start(t);playing.push(s);return s};
document.querySelectorAll('[data-p]').forEach(b=>b.onclick=async()=>{const was=b.classList.contains('now');stop();await c.resume();if(was)return;b.classList.add('now');const s=await at(b.dataset.p,0);s.onended=()=>b.classList.remove('now');const n=b.dataset.n;if(n){b.parentNode.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));new_[n]=b.textContent;o.textContent=Object.entries(new_).map(([a,v])=>a+' '+v).join(', ')}});
story.onclick=async()=>{const on=telling;stop();if(on)return;telling=true;await c.resume();const v=n=>{const b=document.querySelector('[data-n="'+n+'"].on');return b?b.dataset.p:n+'-A'};await Promise.all(S.map(x=>buf(v(x[1]))));const t=c.currentTime+.15;S.forEach(([s,n,w])=>{at(v(n),t+s);timers.push(setTimeout(()=>say.textContent=w,(s+.15)*1000))});timers.push(setTimeout(stop,36000))};
</script></html>`;
const out = path.resolve(here, '../.preview/16-sounds.html');
fs.writeFileSync(out, html);
console.log(`${out} ${(html.length / 1e6).toFixed(1)} MB`);
