// Back to top. On every page: shows after about one screen, 48 px, jumps straight there with Reduce Motion.
{const b=document.createElement('button'),s=document.createElement('style');b.id='up';b.type='button';b.setAttribute('aria-label','Back to top');
b.innerHTML='<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 11.5 10 5.5l6 6"/></svg>';
s.textContent='#up{position:fixed;z-index:25;right:max(16px,env(safe-area-inset-right));bottom:calc(var(--up,20px) + env(safe-area-inset-bottom));width:48px;height:48px;margin:0;padding:0;display:grid;place-items:center;border-radius:50%;border:1px solid #f6efe259;background:#10131fe6;color:#f6efe2;cursor:pointer;opacity:0;visibility:hidden;transition:opacity .3s,visibility .3s}#up.on{opacity:1;visibility:visible}#up:hover{background:#232840}@media(prefers-reduced-motion:reduce){#up{transition:none}}@media print{#up{display:none}}';
document.head.append(s);document.body.append(b);
const f=()=>b.classList.toggle('on',scrollY>innerHeight*.9);addEventListener('scroll',f,{passive:true});addEventListener('resize',f);f();
const go=()=>{scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});const h=document.querySelector('a[href]');h&&h.focus({preventScroll:true})};b.onclick=go;
// The Spiiin name at the top does the same on the home page.
document.querySelectorAll('a[href="#top"]').forEach(a=>a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey)return;e.preventDefault();history.replaceState(null,'',location.pathname+location.search);go()}))}
