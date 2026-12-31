// Drawing letters with a finger, one stroke at a time
import{STROKES}from'./strokes.js';import{sfx}from'./sound.js';import{h}from'./core.js';
const N=24,{hypot,min,max}=Math,cache={};
const pts=(p,n=N)=>{const l=p.getTotalLength(),o=[];for(let i=0;i<n;i++){const q=p.getPointAtLength(l*i/(n-1));o.push([q.x,q.y])}return o};
const res=(a,n=N)=>{let L=0;for(let i=1;i<a.length;i++)L+=hypot(a[i][0]-a[i-1][0],a[i][1]-a[i-1][1]);const o=[a[0]];let d=0,k=1,p=a[0];for(let i=1;i<n-1;i++){const t=L*i/(n-1);while(k<a.length){const s=hypot(a[k][0]-p[0],a[k][1]-p[1]);if(d+s>=t){const u=(t-d)/(s||1);p=[p[0]+(a[k][0]-p[0])*u,p[1]+(a[k][1]-p[1])*u];d=t;break}d+=s;p=a[k];k++}o.push(p)}o.push(a.at(-1));return{o,L}};
export function judge(user,ref,len){if(user.length<2)return'short';const{o,L}=res(user);if(L<min(len*.35,9))return'short';const D=(a,b)=>hypot(a[0]-b[0],a[1]-b[1]);const mean=(s)=>{let t=0;for(let i=0;i<N;i++)t+=D(o[s?N-1-i:i],ref[i]);return t/N};const f=mean(0),b=mean(1),tol=len<16?17:20;if(b+4<f&&len>12&&b<tol)return'back';if(D(o[0],ref[0])>27||D(o[N-1],ref[N-1])>30||f>tol)return'off';if(L>len*2.2+14||L<len*.42)return'off';return'ok'}
// opts.mode: 'see' watch then trace, 'mem' from memory
export function pad(ch,{mode='see',onDone,onMiss}={}){const P=STROKES[ch]||[],el=h(`<div class="pad"><svg viewBox="0 0 109 109"><g class="grid"><path d="M54.500 3V106M3 54.500H106"/></g><g class="ghost">${mode=='see'?P.map(d=>`<path d="${d}"/>`).join(''):''}</g><g class="ink"></g><g class="hint"></g><polyline class="now"/></svg></div>`),sv=el.firstChild,G=s=>sv.querySelector(s),mk=(d,c='')=>{const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',d);if(c)p.setAttribute('class',c);return p};let k=0,miss=0,bad=0,cur=null,refs=[];
const ref=i=>refs[i]??=(()=>{const p=mk(P[i]);return{p:pts(p),l:p.getTotalLength()}})();
const hint=()=>{const g=G('.hint');g.innerHTML='';if(k>=P.length)return;const r=ref(k),p=mk(P[k],'go');p.style.setProperty('--l',r.l);g.append(p);const[a,b]=r.p[0];g.insertAdjacentHTML('beforeend',`<circle cx="${a}" cy="${b}" r="5.500"/><text x="${a}" y="${b+2.700}">${k+1}</text>`)};
if(mode=='see')requestAnimationFrame(hint);
const at=e=>{const r=sv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*109,(e.clientY-r.top)/r.height*109]};
el.onpointerdown=e=>{if(k>=P.length)return;e.preventDefault();try{el.setPointerCapture(e.pointerId)}catch{}cur=[at(e)]};
el.onpointermove=e=>{if(!cur)return;for(const q of e.getCoalescedEvents?.().length?e.getCoalescedEvents():[e])cur.push(at(q));G('.now').setAttribute('points',cur.map(p=>p.join()).join(' '))};
el.onpointerup=el.onpointercancel=()=>{if(!cur)return;const u=cur;cur=null;G('.now').setAttribute('points','');const r=ref(k),v=judge(u,r.p,r.l);if(v=='short'&&u.length<4)return;if(v=='ok'){G('.ink').append(mk(P[k]));sfx('stroke');k++;bad=0;G('.hint').innerHTML='';if(mode=='see')hint();if(k==P.length){el.classList.add('fin');onDone?.(miss)}}else{miss++;bad++;el.classList.remove('sh');void el.offsetWidth;el.classList.add('sh');onMiss?.(v);if(mode!='see'&&bad>1)hint()}};
el.redo=()=>{k=miss=bad=0;G('.ink').innerHTML='';el.classList.remove('fin');mode=='see'?hint():G('.hint').innerHTML=''};
el.play=async()=>{el.redo();G('.hint').innerHTML='';for(let i=0;i<P.length;i++){const p=mk(P[i],'draw');p.style.setProperty('--l',ref(i).l);G('.ink').append(p);await new Promise(r=>setTimeout(r,650))}await new Promise(r=>setTimeout(r,500));el.redo()};
el.test=()=>({k,n:P.length,p:k<P.length?ref(k).p:null});return el}
export const has=c=>!!STROKES[c];
