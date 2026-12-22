
/* Fondo: spatial grid, squared-distance rejection, adaptive density and frame pacing */
(function(){
 const cv=document.getElementById('fx'),g=cv.getContext('2d');let w=0,h=0,P=[],m={x:-999,y:-999},ratio=1;
 function size(){w=innerWidth;h=innerHeight;ratio=jremPerf.level==='lite'?.8:1;cv.width=Math.round(w*ratio);cv.height=Math.round(h*ratio);g.setTransform(ratio,0,0,ratio,0,0);const n=Math.min(jremPerf.settings.particles,Math.floor(w*h/16000));P=Array.from({length:n},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35}))}
 size();addEventListener('resize',size);addEventListener('jremquality',size);addEventListener('pointermove',e=>{if(e.pointerType!=='touch'){m.x=e.clientX;m.y=e.clientY}},{passive:true});document.addEventListener('pointerleave',()=>{m.x=m.y=-999});
 jremLoop(cv,(dt)=>{g.clearRect(0,0,w,h);const L=document.documentElement.dataset.theme!=='dark',bins=new Map(),key=(x,y)=>x+','+y;
 g.fillStyle=L?'rgba(10,60,255,.7)':'rgba(61,232,255,.7)';
 for(let i=0;i<P.length;i++){const p=P[i];p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1;g.fillRect(p.x,p.y,1.8,1.8);const k=key(Math.floor(p.x/120),Math.floor(p.y/120));if(!bins.has(k))bins.set(k,[]);bins.get(k).push(i)}
 function line(p,x,y,color){g.strokeStyle=color;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(x,y);g.stroke()}
 for(let i=0;i<P.length;i++){const p=P[i],cx=Math.floor(p.x/120),cy=Math.floor(p.y/120);for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const ids=bins.get(key(cx+dx,cy+dy));if(!ids)continue;for(const j of ids){if(j<=i)continue;const q=P[j],x=p.x-q.x,y=p.y-q.y,d2=x*x+y*y;if(d2<14400)line(p,q.x,q.y,(L?'rgba(15,23,42,':'rgba(120,150,255,')+(.16*(1-Math.sqrt(d2)/120))+')')}}const x=p.x-m.x,y=p.y-m.y,d2=x*x+y*y;if(d2<25600)line(p,m.x,m.y,(L?'rgba(10,60,255,':'rgba(139,92,246,')+(.4*(1-Math.sqrt(d2)/160))+')')}
 });
})();
