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
    else{const x1=k==='L'?m:w-m, end=h, cross=Math.abs(x1-x0)<w*.2?0:phone?190:s.id==='stories'?110:360, b=(phone?5:14)*(x1<w/2?1:-1), mid=(cross+end)/2;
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

// Opened with an address such as /#questions: on an iPhone the title could end up behind the logo.
// Line the title up again once the page has settled, unless the reader has already moved.
if(location.hash.length>1&&performance.getEntriesByType('navigation')[0]?.type==='navigate'){
  let moved=false; ['touchstart','wheel','keydown','pointerdown'].forEach(n=>addEventListener(n,()=>moved=true,{once:true,passive:true}));
  const line=()=>{const t=document.getElementById(location.hash.slice(1)); if(t&&!moved)t.scrollIntoView({behavior:'instant',block:'start'})};
  addEventListener('load',()=>document.fonts.ready.then(()=>{requestAnimationFrame(line);setTimeout(line,350)}));
}

// Windows: the menu on a phone, and a closer look at each game, light and story.
const shut=d=>{d.close()}; $$('dialog').forEach(d=>{d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-shut]'))shut(d)});d.addEventListener('close',()=>{if($('dialog[open]'))return;root.classList.remove('held');$('.media',d)?.replaceChildren();$('.pv',d)?.replaceChildren()})});
const open=d=>{if(!d.open)d.showModal();root.classList.add('held')};
// iPhone Safari can drag the page behind an open window. Only a part of the window that really scrolls may take the finger.
document.addEventListener('touchmove',e=>{if(!root.classList.contains('held')||e.touches.length>1||!e.cancelable)return; const s=e.target.closest?.('.pics,.txt'); if(!s||(s.scrollWidth<=s.clientWidth+1&&s.scrollHeight<=s.clientHeight+1))e.preventDefault()},{passive:false});
// Someone who zooms in on purpose can still move around in every direction.
window.visualViewport?.addEventListener('resize',()=>root.classList.toggle('zoomed',visualViewport.scale>1.15));
$('.menu').addEventListener('click',()=>open($('#menu')));
const D=JSON.parse($('#data').textContent), show=$('#show'), media=$('.media',show); let group=[], idx=0, from=null;
const film=d=>{const v=document.createElement('video');v.muted=v.defaultMuted=true;Object.assign(v,{loop:true,playsInline:true,controls:calm.matches,autoplay:!calm.matches,preload:'auto'});if(d.i)v.poster=d.i;v.src=d.v;v.setAttribute('aria-label',d.a||d.n);if(!calm.matches)v.play().catch(()=>v.controls=true);return v}; // real play from the app, loaded only when a window opens
// A window of pictures to swipe through. Each one loads just before it is needed, and only the clip in view plays.
let eye;
let seat;
function reel(d){
  const box=document.createElement('div'), dots=document.createElement('div'), wide=matchMedia('(min-width:701px)').matches, lite=navigator.connection?.saveData; eye?.disconnect();
  box.className='pics'; box.tabIndex=0; box.setAttribute('role','group'); box.setAttribute('aria-label',d.n+', '+d.m.length+' pictures'); dots.className='dots'; dots.setAttribute('aria-hidden','true');
  d.m.forEach((p,n)=>{const f=document.createElement('figure'), i=new Image(); if(p.w){f.className='sl spin'; f.load=f.play=()=>{}; f.setAttribute('aria-label',p.a); wheel({},f); box.append(f); dots.append(document.createElement('i')); return} /* p.w? the wheel you can spin */ f.className='sl '+(p.k||'')+(p.l&&wide?' wide':''); i.alt=p.a; i.decoding='async'; f.append(i); f.load=()=>{if(!i.src)i.src=p.l&&wide?p.l:p.i}; if(n<2)f.load();
    f.play=()=>{if(p.v&&!lite&&!f.v){f.v=film({...p,n:d.n});f.append(f.v)}else if(!calm.matches)f.v?.play().catch(()=>{})}; box.append(f); dots.append(document.createElement('i'))});
  media.append(box,dots);
  eye=new IntersectionObserver(es=>es.forEach(e=>{const f=e.target,on=e.intersectionRatio>.55; f.classList.toggle('on',on); if(on){f.load();f.nextElementSibling?.load();f.play()}else f.v?.pause(); dots.children[[...box.children].indexOf(f)].classList.toggle('on',on)}),{root:box,threshold:[0,.56]});
  [...box.children].forEach(f=>eye.observe(f));
  /* few pictures leave a gap at the side: keep the ✕ off the picture's edge */
  if(wide){seat?.disconnect(); seat=new ResizeObserver(()=>{const r=box.lastElementChild?.getBoundingClientRect(), g=r&&box.scrollWidth<=box.clientWidth+1?box.getBoundingClientRect().right-r.right:0; $('.x',show).style.right=g>0&&g<78?g+14+'px':''}); seat.observe(box)} else $('.x',show).style.right='';
}
const turn=n=>{const b=$('.pics',show); if(!b)return go(n); const f=b.children, end=n>0?b.scrollLeft+b.clientWidth>=b.scrollWidth-4:b.scrollLeft<4; if(end){if(group.length>1)go(n);else b.scrollTo({left:n>0?0:b.scrollWidth});return}
  const at=[...f].findIndex(x=>x.offsetLeft-f[0].offsetLeft>=b.scrollLeft-4); b.scrollTo({left:f[Math.max(0,Math.min(f.length-1,at+n))].offsetLeft-f[0].offsetLeft,behavior:calm.matches?'auto':'smooth'})};
function fill(){
  const k=group[idx], d=D[k]; $('h2',show).textContent=d.n; $('.say',show).textContent=d.t; const p=$('.who',show); p.textContent=d.p||''; p.hidden=!d.p; $$('.step',show).forEach(b=>b.hidden=group.length<2); show.dataset.kind=k;
  const how=$('.how2',show); how.replaceChildren(...(d.s||[]).map(t=>{const l=document.createElement('li');l.textContent=t;return l})); how.hidden=!d.s;
  // A story shows the light or game it belongs to, and the way back.
  const to=$('.goto',show), q=D[d.g]; to.hidden=!q; $('.pv',to).replaceChildren();
  if(q){$('small',to).textContent=q.p?'Play it in':'Find it in'; $('b',to).textContent=q.n; const x=q.v&&!calm.matches&&!navigator.connection?.saveData?film(q):Object.assign(new Image(),{src:q.i,alt:''}); x.removeAttribute('aria-label'); x.setAttribute('aria-hidden','true'); $('.pv',to).dataset.k=d.g; $('.pv',to).append(x)}
  const bk=$('.tostory',show); bk.hidden=!from||!!q; if(from)bk.textContent='Back to '+D[from.g[from.i]].n;
  show.classList.toggle('gal',!!d.m); if(!d.m){seat?.disconnect();$('.x',show).style.right=''} media.replaceChildren(); media.className='media '+(d.c||''); if(d.m){if(d.w){p.textContent=d.w;p.hidden=false} how.hidden=true; $$('.step',show).forEach(b=>b.hidden=false); return reel(d)} if(k==='roulette')return wheel(d);
  if(d.f){ // Candle has two looks: the flame from the app, and the fireworks
    const two=(x,t)=>{const f=document.createElement('figure'),c=document.createElement('figcaption');c.textContent=t;f.append(x,c);return f}, i=Object.assign(new Image(),{src:d.i,alt:d.a});
    const fl=navigator.connection?.saveData?Object.assign(new Image(),{src:d.f,alt:'A candle flame'}):film({...d,i:d.f,a:'A candle flame, moving'}); media.classList.add('duo'); media.append(two(fl,'Flame'),two(i,'Fireworks')); return}
  if(d.v&&!navigator.connection?.saveData)media.append(film(d));
  else{const i=new Image();i.src=d.i;i.alt=d.a||'';media.append(i)}
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-open]');if(!b)return;const s=b.closest('section');group=$$('[data-open]',s).map(x=>x.dataset.open);idx=group.indexOf(b.dataset.open);from=null;fill();open(show)});
$('.goto',show).onclick=()=>{const g=D[group[idx]].g, b=$$('.card [data-open],.row7 [data-open]').find(x=>x.dataset.open===g); from={g:group,i:idx}; group=b?$$('[data-open]',b.closest('section')).map(x=>x.dataset.open):[g]; idx=group.indexOf(g); fill(); $('.tostory',show).focus({preventScroll:true})};
$('.tostory',show).onclick=()=>{({g:group,i:idx}=from); from=null; fill(); $('.goto',show).focus({preventScroll:true})};
const go=n=>{idx=(idx+n+group.length)%group.length;fill()}; $('.prev',show).onclick=()=>turn(-1); $('.nextb',show).onclick=()=>turn(1);
show.addEventListener('keydown',e=>{if((group.length>1||$('.pics',show))&&(e.key==='ArrowLeft'||e.key==='ArrowRight')){e.preventDefault();turn(e.key==='ArrowLeft'?-1:1)}});
// The wheel from the app. It turns at about one turn a second at most and blurs while it is fast, so nothing flickers.
function wheel(d,host=media){
  const N=['Quick dance','Funny face','Bunny hop','Sing a song','Strike a pose','High five'], box=document.createElement('div'), out=document.createElement('p'), btn=document.createElement('button'), I=(n,c)=>{const i=new Image();i.src='img/'+n+'.webp?v=abc0e867';i.alt='';i.className=c;i.draggable=false;return i};
  const w=I('wheel-spin','turn'), b=I('wheel-blur','turn blur'); box.className='wheel'; box.append(w,b,I('wheel-hub','hub'),I('wheel-pin','pin')); out.className='got'; out.setAttribute('role','status'); out.textContent='Silly Moves'; btn.className='btn'; btn.type='button'; btn.textContent='Spin'; host.append(box,out,btn);
  let a=0, on=false; const turn=()=>{if(on)return; on=true; btn.disabled=true; out.textContent='\u00a0';
    const k=Math.floor(Math.random()*6), want=(360-k*60+(Math.random()-.5)*40+360)%360, from=a%360, D=((want-from+360)%360)+720, T=calm.matches?0:3*D/390*1000, t0=performance.now(); let pa=from,pt=t0;
    const f=now=>{if(!box.isConnected)return;const u=T?Math.min(1,(now-t0)/T):1, e=(u<.12?u*u/.24:.06+.88/3*(1-Math.pow((1-u)/.88,3)))/(.06+.88/3); a=from+D*e; const v=Math.abs(a-pa)/Math.max(1,now-pt)*1000/360; pa=a;pt=now; w.style.transform=b.style.transform=`rotate(${a}deg)`; b.style.opacity=u<1?Math.min(1,Math.max(0,(v-.12)/.35)):0;
      if(u<1)requestAnimationFrame(f);else{on=false;btn.disabled=false;btn.textContent='Spin again';out.textContent=N[k]}}; requestAnimationFrame(f)};
  btn.onclick=turn; box.onclick=turn;
  if(d.v){const s=document.createElement('button');s.type='button';s.className='see';s.textContent='See it in the app';s.onclick=()=>{const b=document.createElement('button');b.type='button';b.className='see back';b.textContent='Spin it here';b.onclick=()=>{media.replaceChildren();wheel(d);$('.see',media)?.focus()};media.replaceChildren(film(d),b);b.focus()};media.append(s)}
}

// The film: muted, starts only without Reduce Motion or Data Saver, and can always be paused.
const src=innerWidth<=700?hero.dataset.filmPhone:hero.dataset.film;
if(src){
  const v=document.createElement('video'), b=document.createElement('button'); Object.assign(v,{src,muted:true,loop:true,playsInline:true,preload:'none',className:'film'}); v.setAttribute('aria-hidden','true');
  const show=()=>b.textContent=v.paused?'Play film':'Pause film'; b.className='playbtn'; b.onclick=()=>v.paused?v.play().catch(()=>{}):v.pause(); v.onplay=v.onpause=show; show(); v.hidden=true; v.onplaying=()=>v.hidden=false;
  heroBg.append(v); stage.append(b);
  if(!calm.matches&&!navigator.connection?.saveData)addEventListener('load',()=>v.play().catch(()=>{}));
  new IntersectionObserver(([e])=>{if(!e.isIntersecting)v.pause()}).observe(stage);
}
// Reviews: real ones from the App Store only, shown once there are 3 or more. Until then the space invites one.
fetch('reviews.json?v=cd0d4cc3').then(r=>r.json()).then(L=>{if(L.length<3)return;const s=$('#reviews'),box=$('.rv',s);box.replaceChildren();s.classList.add('full');
  L.slice(0,3).forEach(r=>{const q=document.createElement('blockquote'),p=document.createElement('p'),c=document.createElement('cite');p.textContent=r.text;c.textContent=`${r.stars} of 5 stars. ${r.name}, ${r.date}`;q.append(p,c);box.append(q)})}).catch(()=>{});
}
