// Moving scenes: water, clouds, leaves, snow, sparks and cars, drawn over the still pictures.
// Only scenes on screen are drawn. No video files. Everything stays still with Reduce Motion.
{
const calm=matchMedia('(prefers-reduced-motion:reduce)'), phone=innerWidth<=700, t=phone?'p':'l';let slow=phone?2:1, calmed=false;
const rnd=(n,k=1)=>{const s=Math.sin(n*127.1+k*311.7)*43758.5453;return s-Math.floor(s)}, live=new Set();
const SET={top:{water:'m01',h:.545,amp:.0055},how:{water:'m04',h:.5,amp:.005,stars:.30},games:{water:'m03',h:.45,cloud:1,sparks:'255,206,214'},'games-2':{sparks:'255,150,70'},'games-3':{leaves:1},lights:{flies:1},characters:{water:'mcast',h:.48,amp:.0045},stories:{water:'m06',h:phone?.50:.395,amp:.0055},private:{cars:1},home:{snow:1}};
const VS='attribute vec2 p;varying vec2 u;void main(){u=vec2(p.x,-p.y)*.5+.5;gl_Position=vec4(p,0,1);}';
const FS=`precision highp float;varying vec2 u;uniform sampler2D I,M;uniform float t,h,a,r,c;
float H(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*37.);}
float N(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(H(i),H(i+vec2(1,0)),f.x),mix(H(i+vec2(0,1)),H(i+vec2(1,1)),f.x),f.y);}
void main(){float m=texture2D(M,u).r;if(m<.02){gl_FragColor=vec4(0);return;}
vec3 k;if(c>.5){vec2 q=vec2(u.x*r,u.y)*7.;vec2 o=vec2(N(q+vec2(0,-t*.22))-.5,N(q*1.3+vec2(9,-t*.30))-.5)*.026;k=texture2D(I,u+o*m).rgb;k*=.95+.10*N(q*.8+vec2(3,-t*.25));}
else{float p=max(0.,(u.y-h)/(1.-h)),d=1./(p+.07);vec2 q=vec2((u.x-.5)*r*d*5.,d*9.);
float n=N(q*vec2(1.,1.6)+vec2(t*.35,t*.9)),e=N(q*vec2(2.1,3.4)+vec2(-t*.5,t*1.3));
vec2 o=vec2((n+e*.6-.8)*1.1,(e-.5)*.8)*a*(.3+p*1.1);k=texture2D(I,u+o*m).rgb;
float s=smoothstep(.60,.86,n*.55+e*.5),l=dot(k,vec3(.3,.59,.11));k+=k*s*(.35+1.1*smoothstep(.12,.6,l));k*=.95+.10*n;}
gl_FragColor=vec4(k,1.)*m;}`;
const load=s=>new Promise((y,n)=>{const i=new Image();i.onload=()=>y(i);i.onerror=n;i.src=s});
const layer=(bg,cls)=>{const c=document.createElement('canvas');c.className=cls;c.setAttribute('aria-hidden','true');bg.append(c);return c};
async function water(bg,img,o){
  const m=await load(`img/${o.water}-${t}.webp?v=641a1e75`), c=layer(bg,'fx'), W=Math.min(img.naturalWidth,phone?900:1440); c.width=W; c.height=Math.round(W*img.naturalHeight/img.naturalWidth);
  const g=c.getContext('webgl',{alpha:true,antialias:false,depth:false,powerPreference:'low-power'}); if(!g){c.remove();return}
  const P=g.createProgram(); for(const [k,s] of [[g.VERTEX_SHADER,VS],[g.FRAGMENT_SHADER,FS]]){const x=g.createShader(k);g.shaderSource(x,s);g.compileShader(x);g.attachShader(P,x)} g.linkProgram(P); if(!g.getProgramParameter(P,g.LINK_STATUS)){c.remove();return} g.useProgram(P);
  g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer()); g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW); const l=g.getAttribLocation(P,'p'); g.enableVertexAttribArray(l); g.vertexAttribPointer(l,2,g.FLOAT,false,0,0);
  [img,m].forEach((x,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,g.createTexture());g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,x);for(const [a,b] of [[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR]])g.texParameteri(g.TEXTURE_2D,a,b)});
  const U=n=>g.getUniformLocation(P,n); g.uniform1i(U('I'),0);g.uniform1i(U('M'),1);g.uniform1f(U('h'),o.h);g.uniform1f(U('a'),o.amp||0);g.uniform1f(U('r'),c.width/c.height);g.uniform1f(U('c'),o.cloud?1:0); const T=U('t');
  g.viewport(0,0,c.width,c.height); let lost=false; c.addEventListener('webglcontextlost',()=>{lost=true;c.remove()});
  return s=>{if(lost)return;g.uniform1f(T,s%900);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);g.drawArrays(g.TRIANGLES,0,3)};
}
const soft=(c,r=32)=>{const k=document.createElement('canvas'),g=k.getContext('2d');k.width=k.height=r*2;const f=g.createRadialGradient(r,r,0,r,r,r);f.addColorStop(0,`rgba(${c},1)`);f.addColorStop(.16,`rgba(${c},.85)`);f.addColorStop(.42,`rgba(${c},.16)`);f.addColorStop(1,`rgba(${c},0)`);g.fillStyle=f;g.fillRect(0,0,r*2,r*2);return k};
async function bits(bg,img,o){
  const c=layer(bg,'fx'), g=c.getContext('2d'), A=img.naturalWidth/img.naturalHeight, b=bg.getBoundingClientRect(), z=Math.max(bg.offsetHeight,bg.offsetWidth/A), k=Math.min(1.75,devicePixelRatio||1); c.height=Math.min(1500,Math.round(z*k)); c.width=Math.round(c.height*A);
  const W=c.width, H=c.height, u=c.height/z, F=[];   // u = canvas pixels in one page pixel
  const dot=(s,x,y,r,a)=>{if(a<=.01)return;g.globalAlpha=Math.min(1,a);g.drawImage(s,x-r,y-r,r*2,r*2)};
  if(o.stars){const s=soft('214,206,255');F.push(T=>{g.globalCompositeOperation='lighter';for(let i=0;i<(phone?16:30);i++){const w=.5+.5*Math.sin(T*(.8+rnd(i,3)*.6)+i*2);dot(s,rnd(i)*W,rnd(i,2)*o.stars*H,(3+4*rnd(i,4))*u,w*w*.8)}})}
  if(o.snow){const s=soft('235,242,255'),n=phone?58:110;F.push(T=>{g.globalCompositeOperation='source-over';for(let i=0;i<n;i++){const d=rnd(i,3),v=.028+.05*d,y=(rnd(i)+T*v)%1.04-.02,x=(rnd(i,2)+Math.sin(T*.5+i)*.012+T*.006*(d-.3)+1)%1;dot(s,x*W,y*H,(2.2+6.5*d*d)*u,.35+.5*d)}})}
  if(o.flies){const s=soft('255,190,232'),n=phone?22:40;F.push(T=>{g.globalCompositeOperation='lighter';for(let i=0;i<n;i++){const x=rnd(i)+Math.sin(T*.16+i*3)*.035+Math.sin(T*.31+i)*.012,y=.28+rnd(i,2)*.6+Math.sin(T*.21+i*5)*.03,w=.5+.5*Math.sin(T*(.7+rnd(i,5)*.5)+i*1.7);dot(s,x*W,y*H,(4+7*rnd(i,4))*u,.12+.8*w)}})}
  if(o.sparks){const s=soft(o.sparks),n=phone?20:36;F.push(T=>{g.globalCompositeOperation='lighter';for(let i=0;i<n;i++){const v=.018+.03*rnd(i,3),q=(rnd(i)+T*v)%1,x=rnd(i,2)+Math.sin(T*.4+i*2)*.02+q*.06,y=1-q*.75;dot(s,x*W,y*H,(2.5+4.5*rnd(i,4))*u,Math.sin(Math.PI*q)*.85)}})}
  if(o.leaves){const s=await load('img/leaves.webp?v=abc0e867'),n=phone?13:24;F.push(T=>{g.globalCompositeOperation='source-over';for(let i=0;i<n;i++){const d=rnd(i,3),v=.035+.045*d,q=(rnd(i)+T*v)%1.12-.06,x=(rnd(i,2)+q*.10+Math.sin(T*.8+i*2)*.028+1)%1,r=(13+30*d*d)*u*(phone?.85:1),f=Math.cos(T*(.9+rnd(i,6))+i);g.globalAlpha=Math.min(1,(1-Math.abs(q-.5)*1.85)*6+.0)*.96;if(g.globalAlpha<.02)continue;g.save();g.translate(x*W,q*H);g.rotate(Math.sin(T*.7+i)*1.1+i);g.scale(.25+.75*Math.abs(f),1);g.drawImage(s,96*(i%6),0,96,96,-r,-r,r*2,r*2);g.restore()}})}
  if(o.cars){const R=(await (await fetch('road.json?v=d263947a')).json())[t],wh=soft('255,244,224'),rd=soft('255,58,34'),fh=t==='l'?1.207:.94,n=phone?13:17;
    const S=[0];for(let j=1;j<R[0].length/4;j++)S.push(S[j-1]+(j<15?24:75)); const D=S[S.length-1];
    F.push(T=>{g.globalCompositeOperation='lighter';R.forEach((L,a)=>{const red=a>2;for(let i=0;i<n;i++){const v=(20+7*rnd(a,8))*(1+(i%3)*.0),q=((i+rnd(i*7+a)*.7)/n*D+T*v*(red?1:-1)%D+D*4)%D;let j=1;while(S[j]<q)j++;const f=(q-S[j-1])/(S[j]-S[j-1]),A=4*(j-1),B=4*j,mx=m=>L[A+m]+(L[B+m]-L[A+m])*f,vis=mx(3)*Math.min(1,(D-q)/160,q/12);if(vis<.02)continue;
      const x=mx(0)/1e4*W,y=mx(1)/1e4*H,p=mx(2)/3e4*fh*H,s=Math.max(1*u,.85*p),r=Math.max(2.5*u,2*p),k=red?rd:wh;dot(k,x-s,y,r,vis*(red?.95:.9));dot(k,x+s,y,r,vis*(red?.95:.9));if(!red)dot(k,x,y+r*.7,r*1.9,vis*.2)}})})}
  return F.length?T=>{g.globalAlpha=1;g.globalCompositeOperation='source-over';g.clearRect(0,0,W,H);F.forEach(f=>f(T))}:null;
}
async function build(s){
  const o=SET[s.id], bg=s.querySelector('.bg'), img=bg.querySelector('img'); s.fx=[]; try{await img.decode()}catch(e){} if(!img.naturalWidth)await new Promise(r=>img.addEventListener('load',r,{once:true}));
  if(o.water&&!calm.matches){const f=await water(bg,img,o);if(f)s.fx.push(f)} if(o.stars||o.snow||o.flies||o.sparks||o.leaves||o.cars){if(!calm.matches||o.cars){const f=await bits(bg,img,o);if(f)s.fx.push(f)}}
  s.fx.forEach(f=>f(20)); requestAnimationFrame(()=>bg.classList.add('alive'));
}
let on=0, n=0, ema=16, prev=0, bad=0, t0=performance.now(); const frame=now=>{on=0;if(!live.size||calm.matches)return;on=requestAnimationFrame(frame);
  // A slow device gets fewer frames first, then keeps the still picture.
  if(now-prev<400)ema+=(now-prev-ema)*.03;prev=now;if(ema>38&&n>90){slow++;ema=16;n=1;if(++bad>2){live.forEach(s=>s.querySelectorAll('.fx').forEach(c=>c.style.opacity=0));calmed=true;cancelAnimationFrame(on);return}}
  if(n++%slow||document.documentElement.classList.contains('held'))return;const T=20+(now-t0)/1000;for(const s of live)s.fx&&s.fx.forEach(f=>f(T))};
const wake=()=>{if(!calmed&&!on&&live.size&&!calm.matches)on=requestAnimationFrame(frame)};
const near=new IntersectionObserver(es=>es.forEach(e=>{const s=e.target;if(e.isIntersecting&&!s.fx&&!calmed)build(s).then(wake,()=>{})}),{rootMargin:'50% 0px'});
const see=new IntersectionObserver(es=>{es.forEach(e=>{const s=e.target.closest('section');e.isIntersecting?live.add(s):live.delete(s)});wake()});
const start=()=>Object.keys(SET).forEach(k=>{const s=document.getElementById(k);if(s){near.observe(s);see.observe(s.querySelector('.bg'))}});
calm.addEventListener('change',wake); document.readyState==='complete'?start():addEventListener('load',start);
}
