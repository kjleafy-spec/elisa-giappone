// Letters, reading help, saved progress, small helpers
import{L,RECIPES,SONGS,MNEMO}from'./lessons.js';import{PIC}from'./pics.js';
export const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
export const h=t=>{const d=document.createElement('template');d.innerHTML=t.trim();return d.content.firstElementChild};
export const sleep=t=>new Promise(r=>setTimeout(r,t));
export const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
export const pick=(a,n)=>shuf(a).slice(0,n);
export const pic=(n,c='')=>{const p=PIC[n];return p?`<svg class="pic ${c}" viewBox="0 0 ${p[1]} 32" aria-hidden="true">${p[0]}</svg>`:''};
const T='あa いi うu えe おo かka きki くku けke こko さsa しshi すsu せse そso たta ちchi つtsu てte とto なna にni ぬnu ねne のno はha ひhi ふfu へhe ほho まma みmi むmu めme もmo やya ゆyu よyo らra りri るru れre ろro わwa をo んn がga ぎgi ぐgu げge ごgo ざza じji ずzu ぜze ぞzo だda ぢji づzu でde どdo ばba びbi ぶbu べbe ぼbo ぱpa ぴpi ぷpu ぺpe ぽpo ゃya ゅyu ょyo ぁa ぃi ぅu ぇe ぉo っ·'.split(' ');
const R=Object.fromEntries(T.map(t=>[t[0],t.slice(1)]));
export const hira=s=>[...s].map(c=>c>='ァ'&&c<='ヶ'?String.fromCharCode(c.charCodeAt(0)-96):c).join('');
export const isKana=c=>/[ぁ-ゖァ-ヶー]/.test(c);
// split into sounds: きゃ, ティ and コー stay in one piece
export const units=w=>{const o=[];for(const c of w){if(/[ゃゅょぁぃぅぇぉャュョァィゥェォー]/.test(c)&&o.length)o[o.length-1]+=c;else o.push(c)}return o};
const one=(u,nx)=>{const q=[...hira(u)].filter(c=>c!='ー'),lo=/ー/.test(u);let r;if(q[0]=='っ'){const n=nx?one(nx):'';r=n.startsWith('ch')?'t':n[0]||''}else{r=R[q[0]]??q[0]??'';if(q[1]){const s=R[q[1]]||'';if('ゃゅょ'.includes(q[1]))r=/^(sh|ch|j)/.test(r)?r.replace(/i$/,'')+s[1]:r.replace(/i$/,'')+s;else r=(q[0]=='う'?'w':r.replace(/[aeiou]$/,''))+s}}return lo?r.replace(/[aeiou]$/,v=>({a:'ā',e:'ē',i:'ī',o:'ō',u:'ū'})[v]):r};
const WA=/^(こんにち|こんばん)は$/;
export const roma=w=>{if(w=='は')return'wa';if(w=='へ')return'e';const u=units(w);let s=u.map((c,i)=>one(c,u[i+1])).join('');return WA.test(w)?s.replace(/ha$/,'wa'):s};
export const romaL=k=>k.split(' ').map(roma).join(' ');
// ---------- progress
export const W=[],WI={};L.forEach((l,i)=>l.w.forEach(w=>{if(WI[w.k]==null){WI[w.k]=W.length;W.push({...w,f:'l'+String(i+1).padStart(2,'0'),n:i})}}));
export const file=i=>'l'+String(i+1).padStart(2,'0');
const KEY='elisa-giappone-1';export const today=()=>{const d=new Date;return Math.floor((d-d.getTimezoneOffset()*6e4)/864e5)};
const blank=()=>({st:Array(L.length).fill(0),bx:Array(W.length).fill(0),du:Array(W.length).fill(0),ka:'',ki:Array(RECIPES.length).fill(0),so:Array(SONGS.length).fill(0),days:[],help:'auto',fx:1});
export let S=blank();try{S={...S,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{}
export const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
export const reset=()=>{Object.assign(S,blank());save()};
export const mark=()=>{const t=today();if(S.days.at(-1)!=t){S.days.push(t);if(S.days.length>400)S.days.shift()}save()};
export const streak=()=>{const t=today();let n=0,d=S.days.includes(t)?t:t-1;while(S.days.includes(d)){n++;d--}return n};
const GAP=[0,1,2,4,8,16];
export const grade=(k,ok)=>{const i=WI[k];if(i==null)return;S.bx[i]=ok?Math.min(5,S.bx[i]+(S.bx[i]&&S.du[i]>today()?0:1)):1;S.du[i]=today()+(ok?GAP[S.bx[i]]:0);save()};
export const seen=()=>W.filter((w,i)=>S.bx[i]>0),due=()=>W.filter((w,i)=>S.bx[i]>0&&S.du[i]<=today()).sort((a,b)=>S.bx[WI[a.k]]-S.bx[WI[b.k]]);
export const learn=c=>{if(!S.ka.includes(c)){S.ka+=c;save()}};
export const known=c=>{if(!isKana(c))return true;if(S.ka.includes(c))return true;const b=c.normalize('NFD'),k=c>='ァ';if(b.length>1)return S.ka.includes(b[0])&&S.ka.includes(k?'ガ':'が');const g='ャュョッァィゥェォ'.indexOf(c);return g>=0&&S.ka.includes('ヤユヨツアイウエオ'[g])&&S.ka.includes('ょ')};
// Japanese text with the reading on top of letters she has not met yet
export const jp=(k,o={})=>`<span class="jp ${o.c||''}" lang="ja">${k.split(' ').map(w=>{const u=units(w);return`<span class="w">${u.map((c,i)=>{let r=w=='は'?'wa':w=='へ'?'e':one(c,u[i+1]);if(WA.test(w)&&i==u.length-1)r='wa';const s=o.help??S.help,v=s=='no'?0:s=='si'?1:![...c].every(known);return`<span class="u">${`<i class="${v?'':'off'}">${isKana(c[0])?r:''}</i>`}${c}</span>`}).join('')}</span>`}).join('')}</span>`;
export const code=()=>{const p=a=>a.join('');return'KON1.'+p(S.st)+'.'+p(S.bx).replace(/0{3,}/g,m=>'x'+m.length.toString(36).padStart(2,'0'))+'.'+p(S.ki)+p(S.so)+'.'+S.days.slice(-60).map((d,i,a)=>i?(d-a[i-1]).toString(36):d.toString(36)).join('-')};
export const load=t=>{const m=t.trim().replace(/\s+/g,'').match(/^KON1\.(\d+)\.([\dx a-z]+)\.(\d{8})\.([\da-z-]*)$/);if(!m||m[1].length!=L.length)return false;const b=m[2].replace(/x(..)/g,(_,n)=>'0'.repeat(parseInt(n,36)));if(b.length!=W.length)return false;S.st=[...m[1]].map(Number);S.bx=[...b].map(Number);S.du=S.bx.map(()=>today());S.ki=[...m[3].slice(0,4)].map(Number);S.so=[...m[3].slice(4)].map(Number);let a=0;S.days=m[4]?m[4].split('-').map((x,i)=>a=i?a+parseInt(x,36):parseInt(x,36)):[];S.ka='';S.st.forEach((s,i)=>s&&[...L[i].ka].forEach(learn));save();return true};
export{L,RECIPES,SONGS,MNEMO};
