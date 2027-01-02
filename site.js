{
const $$=(s,r=document)=>[...r.querySelectorAll(s)], $=(s,r=document)=>r.querySelector(s), root=document.documentElement, calm=matchMedia('(prefers-reduced-motion:reduce)');
const hero=$('#top'), stage=$('.stage',hero), heroBg=$('.bg',hero), copy=$('.copy',hero), qr=$('.qr',hero), main=$('#main');

// Scenes start dim and come up slowly the first time they are on screen. They never flash or go dark again.
const seen=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');seen.unobserve(e.target)}}),{rootMargin:'0px 0px -18% 0px'});
root.classList.add('lit');$$('.sc').forEach(s=>seen.observe(s));

// One thread of light runs down the whole page. The faint line stays behind; a small canvas carries the bright end:
// a soft core, a halo, a tail that gets thinner and fades, and a few sparks. It ends in the round window of the last scene.
const NS='http://www.w3.org/2000/svg', el=(t,a)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);return e};
const cv=document.createElement('canvas'), g=cv.getContext('2d'); cv.className='comet'; cv.setAttribute('aria-hidden','true'); main.append(cv);
let parts=[], vh=0, W=0, dpr=1, phone=false, X=[], Y=[], L=[], T=600, CH=700, PAD=96, cur=-1, run=0, last=0, glow;
const cub=(a,b,c,d,t)=>{const u=1-t;return u*u*u*a+3*u*u*t*b+3*u*t*t*c+t*t*t*d};
const at=(A,B,v)=>{let lo=0,hi=A.length-1;if(v<=A[0])return B[0];if(v>=A[hi])return B[hi];while(hi-lo>1){const m=lo+hi>>1;A[m]<v?lo=m:hi=m}return B[lo]+(B[hi]-B[lo])*(v-A[lo])/(A[hi]-A[lo]||1)};
function sprite(){ // the glow, drawn once
  const r=phone?58:84, c=document.createElement('canvas'), q=c.getContext('2d'); c.width=c.height=r*2*dpr; q.scale(dpr,dpr); q.translate(r,r);
  const f=q.createRadialGradient(0,0,0,0,0,r); for(let i=0;i<=14;i++){const k=i/14, a=Math.exp(-k*k*9)*.34+Math.exp(-k*k*70)*.5; f.addColorStop(k,`rgba(255,${Math.round(214-60*k)},${Math.round(150-86*k)},${(a*(1-k)).toFixed(4)})`)}
  q.fillStyle=f; q.fillRect(-r,-r,r*2,r*2); return {c,r};
}
function draw(){
  const w=root.clientWidth, H=innerHeight; if(w===W&&parts.length&&parts.every(p=>p.h===p.s.offsetHeight)){vh=H;return tick()}
  W=w; vh=H; phone=w<=700; dpr=Math.min(3,devicePixelRatio||1); T=phone?430:680; PAD=phone?70:96; CH=T+PAD*2; $$('.ln').forEach(e=>e.remove()); X=[];Y=[];L=[];
  const up=phone?110:180, m=phone?9:Math.max(26,w*.022), m0=main.getBoundingClientRect().top; let x0=w*(phone?.62:.54);
  parts=$$('[data-line]').map(s=>{
    const h=s.offsetHeight, k=s.dataset.line, top=s.getBoundingClientRect().top-m0-up, off=up;
    let S;
    if(k==='C'){const b=$('.bg',s), i=$('img',b), W2=b.offsetWidth, H2=b.offsetHeight, a=phone?PHW:DKW, z=Math.max(W2/a[2],H2/a[3]), wx=W2/2+(a[0]-.5)*a[2]*z, wy=b.offsetTop+H2/2+(a[1]-.5)*a[3]*z+off; S=[[x0,0,x0,wy*.72,x0+(wx-x0)*.42,wy,wx,wy]]}
    else{const x1=k==='L'?m:w-m, end=h, cross=Math.abs(x1-x0)<w*.2?0:phone?190:360, b=(phone?5:14)*(x1<w/2?1:-1), mid=(cross+end)/2;
      S=cross?[[x0,0,x0,cross*.62,x1,cross*.3,x1,cross]]:[]; S.push([x1,cross,x1,cross+(mid-cross)*.6,x1+b,cross+(mid-cross)*.6,x1+b,mid],[x1+b,mid,x1+b,mid+(end-mid)*.4,x1,mid+(end-mid)*.4,x1,end]); if(!cross)S[0][0]=S[0][2]=x0; x0=x1}
    const l0=L.length?L[L.length-1]:0; S.forEach(c=>{const n=Math.max(12,Math.round((Math.abs(c[6]-c[0])+c[7]-c[1])/9));for(let i=X.length?1:0;i<=n;i++){const x=cub(c[0],c[2],c[4],c[6],i/n),y=top+cub(c[1],c[3],c[5],c[7],i/n),j=X.length-1;L.push(j<0?0:L[j]+Math.hypot(x-X[j],y-Y[j]));X.push(x);Y.push(y)}});
    const len=L[L.length-1]-l0, v=el('svg',{class:'ln',width:w,height:h+off,'aria-hidden':'true',style:'top:'+-off+'px'}), p=el('path',{d:'M'+S[0].slice(0,2)+S.map(c=>'C'+c.slice(2)).join(''),pathLength:1000}); v.append(p); s.append(v);
    return {s,h,l0,len,p,was:-1};
  });
  cv.width=w*dpr; cv.height=CH*dpr; cv.style.height=CH+'px'; glow=sprite(); cur=-1; tick();
}
const DKW=[.541,.394,2240,1260], PHW=[.617,.396,900,1452]; // where the round window is in the last picture
const rnd=n=>{const s=Math.sin(n*127.1+11.7)*43758.5453;return s-Math.floor(s)};
function paint(s){
  const hy=at(L,Y,s), hx=at(L,X,s), oy=hy-CH+PAD, n=Math.round(T/(phone?7:9)), P=[];
  cv.style.transform=`translate3d(0,${oy}px,0)`; g.setTransform(dpr,0,0,dpr,0,0); g.clearRect(0,0,W,CH); if(s<=1)return; g.translate(0,-oy); g.globalCompositeOperation='lighter';
  for(let i=0;i<=n;i++){const q=s-T*(1-i/n);if(q>=0)P.push([at(L,X,q),at(L,Y,q),i/n])} if(P.length<3)return;
  const a=P[0], b=P[P.length-1], N=P.map((p,i)=>{const c=P[Math.max(0,i-1)],d=P[Math.min(P.length-1,i+1)],l=Math.hypot(d[0]-c[0],d[1]-c[1])||1;return[-(d[1]-c[1])/l,(d[0]-c[0])/l]});
  const born=Math.min(1,s/T);
  for(const [w,al,c,e] of (phone?[17,14,11.5,9.2,7.2,5.6,4.2]:[27,22.5,18.5,15,12,9.2,6.8]).map((w,i)=>[w,.012+i*.0095,`255,${152+i*8},${62+i*11}`,1.15]).concat(phone?[[2.3,.95,'255,244,222',1.5]]:[[3,.95,'255,244,222',1.5]])){
    const f=g.createLinearGradient(a[0],a[1],b[0],b[1]+.01); for(let i=0;i<=6;i++)f.addColorStop(i/6,`rgba(${c},${(al*Math.pow(i/6,1.7)*(.4+.6*born)).toFixed(4)})`);
    g.fillStyle=f; g.beginPath(); P.forEach((p,i)=>{const r=w/2*Math.pow(p[2],e)+.12;g.lineTo(p[0]+N[i][0]*r,p[1]+N[i][1]*r)}); for(let i=P.length-1;i>=0;i--){const p=P[i],r=w/2*Math.pow(p[2],e)+.12;g.lineTo(p[0]-N[i][0]*r,p[1]-N[i][1]*r)} g.fill();
  }
  for(let i=Math.floor(s/26);i>(s-T*.72)/26&&i>0;i--){const k=(s-i*26)/(T*.72), q=i*26, sd=rnd(i)-.5, d=sd*(phone?16:30)*(.35+k), r=(.5+rnd(i+.5)*.9)*(phone?.85:1.1); g.globalAlpha=Math.max(0,Math.sin(Math.PI*Math.min(1,k*1.25+.04)))*(.25+.55*rnd(i+.3)); g.fillStyle='#ffdca0'; g.beginPath(); g.arc(at(L,X,q)+d,at(L,Y,q)+(rnd(i+.7)-.5)*18+k*12,r,0,7); g.fill()}
  g.globalAlpha=1; g.drawImage(glow.c,hx-glow.r,hy-glow.r,glow.r*2,glow.r*2);
  g.save(); g.translate(hx,hy); g.rotate(s/900); const R=phone?17:25; for(let i=0;i<4;i++){g.rotate(Math.PI/2);const f=g.createLinearGradient(0,0,R*(i%2?.62:1),0);f.addColorStop(0,'rgba(255,240,210,.75)');f.addColorStop(1,'rgba(255,200,120,0)');g.fillStyle=f;g.beginPath();g.moveTo(0,-1.1);g.quadraticCurveTo(R*.25,-.25,R*(i%2?.62:1),0);g.quadraticCurveTo(R*.25,.25,0,1.1);g.fill()} g.restore();
  const c=phone?3.4:4.6, f=g.createRadialGradient(hx,hy,0,hx,hy,c); f.addColorStop(0,'#fff');f.addColorStop(.55,'rgba(255,250,236,.98)');f.addColorStop(1,'rgba(255,226,170,0)'); g.fillStyle=f; g.beginPath(); g.arc(hx,hy,c,0,7); g.fill();
}
function trail(s){for(const p of parts){const t=Math.min(1,Math.max(0,(s-p.l0)/p.len)); if(t===p.was)continue; p.was=t; p.p.style.strokeDasharray='1000 1000'; p.p.style.strokeDashoffset=1000*(1-t); p.p.style.visibility=t?'':'hidden'}}
function step(now){
  const goal=at(Y,L,scrollY+vh*.66-(main.offsetTop||0)), dt=Math.min(64,now-last||16); last=now;
  cur=cur<0||Math.abs(goal-cur)>vh*3?goal:cur+(goal-cur)*(1-Math.exp(-dt/95)); if(Math.abs(goal-cur)<.35)cur=goal;
  trail(cur); paint(cur); run=cur===goal?0:requestAnimationFrame(step);
}
function tick(){
  const y=scrollY;
  if(calm.matches){trail(1e9);cv.hidden=true;heroBg.style.transform=copy.style.opacity=qr.style.opacity='';stage.style.removeProperty('--out');return}
  cv.hidden=false; if(!run&&L.length){last=performance.now();run=requestAnimationFrame(step)}
  const r=Math.min(1,Math.max(0,y/Math.max(1,hero.offsetHeight-vh)));
  if(r!==tick.r){tick.r=r;heroBg.style.transform=`scale(${1+r*.42})`;copy.style.opacity=qr.style.opacity=Math.max(0,1-r*1.9);copy.style.visibility=qr.style.visibility=r>.55?'hidden':'';stage.style.setProperty('--out',r)}
}
let wait=0; addEventListener('scroll',()=>{if(!wait)wait=requestAnimationFrame(()=>{wait=0;tick()})},{passive:true});
const size=new ResizeObserver(()=>draw()); size.observe(document.body); addEventListener('resize',draw); calm.addEventListener('change',()=>{tick.r=-1;parts.forEach(p=>p.was=-1);tick()});
addEventListener('load',()=>draw());

// Addresses of parts that are no longer on the page go to the closest part that is.
{const to={how:'games','games-2':'games','games-3':'games',stories:'lights',reviews:'questions',private:'questions'}[location.hash.slice(1)]; if(to)history.replaceState(null,'','#'+to)}
// Opened with an address such as /#questions: on an iPhone the title could end up behind the logo.
// Line the title up again once the page has settled, unless the reader has already moved.
if(location.hash.length>1&&performance.getEntriesByType('navigation')[0]?.type==='navigate'){
  let moved=false; ['touchstart','wheel','keydown','pointerdown'].forEach(n=>addEventListener(n,()=>moved=true,{once:true,passive:true}));
  const line=()=>{const t=document.getElementById(location.hash.slice(1)); if(t&&!moved)t.scrollIntoView({behavior:'instant',block:'start'})};
  addEventListener('load',()=>document.fonts.ready.then(()=>{requestAnimationFrame(line);setTimeout(line,350)}));
}

// Windows: the menu on a phone, and a closer look at each game and light.
const shut=d=>{d.close()}; $$('dialog').forEach(d=>{d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-shut]'))shut(d)});d.addEventListener('close',()=>{if($('dialog[open]'))return;root.classList.remove('held');$('.media',d)?.replaceChildren()})});
const open=d=>{if(!d.open)d.showModal();root.classList.add('held')};
// iPhone Safari can drag the page behind an open window. Only a part of the window that really scrolls may take the finger.
document.addEventListener('touchmove',e=>{if(!root.classList.contains('held')||e.touches.length>1||!e.cancelable)return; const s=e.target.closest?.('.txt'); if(!s||(s.scrollWidth<=s.clientWidth+1&&s.scrollHeight<=s.clientHeight+1))e.preventDefault()},{passive:false});
// Someone who zooms in on purpose can still move around in every direction.
window.visualViewport?.addEventListener('resize',()=>root.classList.toggle('zoomed',visualViewport.scale>1.15));
$('.menu').addEventListener('click',()=>open($('#menu')));
const D=JSON.parse($('#data').textContent), show=$('#show'), media=$('.media',show), lite=navigator.connection?.saveData; let group=[], idx=0;
// One short silent clip from the app for each card. It loads only when its window opens. Nothing on this page can be played by hand.
function fill(){
  const k=group[idx], d=D[k], p=$('.who',show); $('h2',show).textContent=d.n; p.textContent=d.p||''; p.hidden=!d.p; show.dataset.kind=k;
  let x; if(lite)x=Object.assign(new Image(),{src:d.i,alt:d.a});
  else{x=document.createElement('video'); x.muted=x.defaultMuted=true; Object.assign(x,{loop:true,playsInline:true,controls:calm.matches,autoplay:!calm.matches,preload:'auto',poster:d.i,src:d.v}); x.setAttribute('aria-label',d.a); if(!calm.matches)x.play().catch(()=>x.controls=true)}
  x.className=d.k; media.replaceChildren(x);
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-open]');if(!b)return;group=$$('[data-open]').map(x=>x.dataset.open);idx=group.indexOf(b.dataset.open);fill();open(show)});
const go=n=>{idx=(idx+n+group.length)%group.length;fill()}; $('.prev',show).onclick=()=>go(-1); $('.nextb',show).onclick=()=>go(1);
show.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();go(e.key==='ArrowLeft'?-1:1)}});

// The film: muted, starts only without Reduce Motion or Data Saver, and can always be paused.
const src=matchMedia('(max-width:700px),(max-width:1279px) and (orientation:portrait)').matches?hero.dataset.filmPhone:hero.dataset.film;
if(src){
  const v=document.createElement('video'), b=document.createElement('button'); Object.assign(v,{src,muted:true,loop:true,playsInline:true,preload:'none',className:'film'}); v.setAttribute('aria-hidden','true');
  const show=()=>{b.setAttribute('aria-label',v.paused?'Play film':'Pause film');b.classList.toggle('off',v.paused)}; b.className='playbtn'; b.onclick=()=>{b.held=!v.paused;v.paused?v.play().catch(()=>{}):v.pause()}; v.onplay=v.onpause=show; show(); v.hidden=true; v.onplaying=()=>v.hidden=false;
  heroBg.append(v); stage.append(b);
  if(!calm.matches&&!navigator.connection?.saveData)addEventListener('load',()=>v.play().catch(()=>{}));
  new IntersectionObserver(([e])=>{if(!e.isIntersecting)v.pause();else if(!calm.matches&&!lite&&!b.held)v.play().catch(()=>{})}).observe(stage);
}
}
