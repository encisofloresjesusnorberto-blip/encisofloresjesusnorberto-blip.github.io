
/* V2.7 — navegación secuencial por secciones (rueda, flechas, teclas, enlaces) */
(function(){
  const root=document.documentElement;
  const header=document.querySelector('header');
  const sections=Array.from(document.querySelectorAll('main>section'));
  if(!sections.length)return;
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const mobile=matchMedia('(max-width:760px), (max-width:950px) and (max-height:500px)');
  const coarse=matchMedia('(pointer:coarse)');
  const hh=()=>header?Math.round(header.getBoundingClientRect().height):0;
  const nav=header.querySelector('nav');
  const syncHeader=()=>{root.style.setProperty('--jrem-header-h',hh()+'px');root.style.setProperty('--jrem-bottom-h',mobile.matches?Math.ceil(nav.getBoundingClientRect().height)+'px':'0px')};
  syncHeader();
  if(header&&'ResizeObserver' in window){const ro=new ResizeObserver(syncHeader);ro.observe(header);ro.observe(nav);}

  const tops=()=>sections.map(s=>Math.max(0,Math.round(s.getBoundingClientRect().top+window.scrollY-hh())));
  function nearest(){
    const t=tops(),y=window.scrollY;let b=0,d=Infinity;
    t.forEach((v,i)=>{const k=Math.abs(v-y);if(k<d){d=k;b=i}});
    return b;
  }

  let animating=false,raf=0;
  const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
  function go(index,force){
    if(animating&&!force)return;
    const i=Math.max(0,Math.min(sections.length-1,index));
    const y=tops()[i],from=window.scrollY,dist=y-from;
    cancelAnimationFrame(raf);
    if(!dist||reduce.matches){window.scrollTo(0,y);animating=false;return}
    animating=true;
    const dur=Math.min(900,Math.max(520,Math.abs(dist)*.45)),t0=performance.now();
    (function step(now){
      const p=Math.min(1,(now-t0)/dur);
      window.scrollTo(0,from+dist*ease(p));
      if(p<1){raf=requestAnimationFrame(step)}else{window.scrollTo(0,y);animating=false}
    })(t0);
  }

  /* Rueda / touchpad: una sección por gesto */
  let lastWheel=0,waitIdle=false;
  function innerScrollable(el,dy){
    while(el&&el!==document.body&&el!==document.documentElement){
      const cs=getComputedStyle(el);
      if(/(auto|scroll)/.test(cs.overflowY)&&el.scrollHeight>el.clientHeight+1){
        if(dy>0&&el.scrollTop+el.clientHeight<el.scrollHeight-1)return true;
        if(dy<0&&el.scrollTop>0)return true;
      }
      el=el.parentElement;
    }
    return false;
  }
  window.addEventListener('wheel',e=>{
    if(mobile.matches||coarse.matches||e.ctrlKey||!e.deltaY)return;
    if(document.querySelector('dialog[open]'))return;
    if(innerScrollable(e.target,e.deltaY))return;
    const current=sections[nearest()],r=current.getBoundingClientRect();
    if((e.deltaY>0&&r.bottom>innerHeight+3)||(e.deltaY<0&&r.top<hh()-3))return;
    e.preventDefault();
    const now=performance.now(),gap=now-lastWheel;lastWheel=now;
    if(animating)return;
    if(waitIdle){if(gap>110)waitIdle=false;else return}
    waitIdle=true;
    go(nearest()+(e.deltaY>0?1:-1));
  },{passive:false});

  /* Teclado */
  window.addEventListener('keydown',e=>{
    if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
    const t=e.target;
    if(t&&(/INPUT|TEXTAREA|SELECT/.test(t.tagName)||t.isContentEditable))return;
    if(document.querySelector('dialog[open]'))return;
    let target=null;
    if(e.key==='ArrowDown'||e.key==='PageDown')target=nearest()+1;
    else if(e.key==='ArrowUp'||e.key==='PageUp')target=nearest()-1;
    else if(e.key==='Home')target=0;
    else if(e.key==='End')target=sections.length-1;
    if(target===null)return;
    e.preventDefault();
    go(target);
  },{passive:false});

  /* Enlaces internos (#aplicaciones, #detalle, ...) */
  document.addEventListener('click',e=>{
    const a=e.target.closest&&e.target.closest('a[href^="#"]');
    if(!a)return;
    const id=a.getAttribute('href').slice(1);
    const el=id&&document.getElementById(id);
    const sec=el&&el.closest('main>section');
    if(!sec)return;
    e.preventDefault();
    go(sections.indexOf(sec),true);
    try{history.replaceState(null,'','#'+id)}catch(_){}
  });

  /* Reajuste: si algo deja la página a medio camino (barra de scroll, redimensionar), vuelve a la sección más cercana */
  let settleT=0;
  function settle(){
    if(animating||mobile.matches||coarse.matches)return;
    const i=nearest();
    const r=sections[i].getBoundingClientRect();if(r.height>innerHeight-hh()+4 && r.top<hh() && r.bottom>innerHeight)return;
    if(Math.abs(tops()[i]-window.scrollY)>2)go(i);
  }
  window.addEventListener('scroll',()=>{clearTimeout(settleT);settleT=setTimeout(settle,160)},{passive:true});
  let rz=0;
  addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{syncHeader();if(!mobile.matches&&!coarse.matches){const i=nearest();window.scrollTo(0,tops()[i])}},120)});
  addEventListener('load',()=>{syncHeader();setTimeout(settle,150)});
})();
