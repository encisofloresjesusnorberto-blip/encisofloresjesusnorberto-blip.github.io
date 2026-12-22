
/* V2.10 — shared core geometry, materials and animation state; no duplicate model. */
let jremSharedCore;
function getJremSharedCore(){
 if(jremSharedCore)return jremSharedCore;
 const S=new THREE.Scene();
  const amb=new THREE.AmbientLight(0x6f8fd8,.7),dl=new THREE.DirectionalLight(0xffffff,1.3),pl1=new THREE.PointLight(0x4c8dff,2.2,20),pl2=new THREE.PointLight(0xffb454,1.1,20);
  dl.position.set(4,5,6);pl1.position.set(-5,-2,3);pl2.position.set(5,-3,-2);S.add(amb,dl,pl1,pl2);
  const G=new THREE.Group();G.position.y=.5;S.add(G);const dummy=new THREE.Object3D();
  function tex(st){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);
    st.forEach(s=>g.addColorStop(s[0],s[1]));x.fillStyle=g;x.fillRect(0,0,128,128);return new THREE.CanvasTexture(c)}
  const glowT=tex([[0,'rgba(120,170,255,.9)'],[.35,'rgba(60,110,255,.35)'],[1,'rgba(40,80,255,0)']]);
  const dotT=tex([[0,'#fff'],[.55,'#fff'],[1,'rgba(255,255,255,0)']]);
  const spr=()=>new THREE.SpriteMaterial({map:glowT,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true});

  /* Núcleo */
  const coreMat=new THREE.ShaderMaterial({uniforms:{t:{value:0},L:{value:0},e:{value:0}},
    vertexShader:'varying vec3 vN,vV,vP;void main(){vP=position;vec4 mv=modelViewMatrix*vec4(position,1.);vN=normalize(normalMatrix*normal);vV=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}',
    fragmentShader:'uniform float t,L,e;varying vec3 vN,vV,vP;void main(){float f=pow(1.-max(dot(vN,vV),0.),2.2);vec3 c=mix(mix(vec3(.08,.28,.95),vec3(.02,.1,.62),L),mix(vec3(.86,.93,1.),vec3(.03,.05,.16),L),f);float p=.88+.12*sin(t*2.);float n=sin(vP.x*14.+t*9.)*sin(vP.y*13.-t*7.)*sin(vP.z*15.+t*8.);float v=smoothstep(.5,.9,abs(n));vec3 o=c*p*(.7+f*1.3)*(1.+e*.8);o+=vec3(.55,.8,1.)*v*(.35+e*1.2);o=mix(o,mix(vec3(1.),vec3(.2,.5,1.),L),e*e*.35);gl_FragColor=vec4(o,1.);}'});
  const core=new THREE.Mesh(new THREE.SphereGeometry(.68,64,64),coreMat);G.add(core);
  const halo=new THREE.Sprite(spr());halo.scale.set(5.2,5.2,1);G.add(halo);
  const flash=new THREE.Sprite(spr());flash.material.opacity=0;G.add(flash);
  const lattice=new THREE.Mesh(new THREE.IcosahedronGeometry(1,2),new THREE.MeshBasicMaterial({wireframe:true,transparent:true}));G.add(lattice);
  const shell=new THREE.Mesh(new THREE.IcosahedronGeometry(1.3,1),new THREE.MeshPhysicalMaterial({metalness:.25,roughness:.08,transparent:true,flatShading:true,side:THREE.DoubleSide,depthWrite:false}));
  const edges=new THREE.LineSegments(new THREE.EdgesGeometry(shell.geometry),new THREE.LineBasicMaterial({transparent:true}));shell.add(edges);G.add(shell);

  /* Descargas eléctricas */
  const ARCS=16,SEG=10,arcPos=new Float32Array(ARCS*SEG*6),arcGeo=new THREE.BufferGeometry();
  arcGeo.setAttribute('position',new THREE.BufferAttribute(arcPos,3));
  const arcMat=new THREE.LineBasicMaterial({transparent:true,depthWrite:false});
  const arcs=new THREE.LineSegments(arcGeo,arcMat);arcs.frustumCulled=false;G.add(arcs);
  let nextArc=0;
  function zap(r0,reach){let k=0;
    for(let a=0;a<ARCS;a++){
      const th=Math.random()*6.2832,ph=Math.acos(2*Math.random()-1),d=new THREE.Vector3(Math.sin(ph)*Math.cos(th),Math.sin(ph)*Math.sin(th),Math.cos(ph));
      const u=new THREE.Vector3(Math.random()-.5,Math.random()-.5,Math.random()-.5).cross(d).normalize(),w=d.clone().cross(u),len=reach*(.55+Math.random()*.45);
      let prev=d.clone().multiplyScalar(r0);
      for(let s=1;s<=SEG;s++){const f=s/SEG,j=Math.sin(f*Math.PI)*.3,p=d.clone().multiplyScalar(r0+len*f).addScaledVector(u,(Math.random()-.5)*j).addScaledVector(w,(Math.random()-.5)*j);
        arcPos.set([prev.x,prev.y,prev.z,p.x,p.y,p.z],k);k+=6;prev=p}}}
  const PER=3.6;
  function pulse(t){const ph=(t%PER)/PER;let s,e;
    if(ph<.5){const x=ph/.5;s=1-.66*x*x*(3-2*x);e=x}
    else if(ph<.62){const x=(ph-.5)/.12,c1=1.70158,c3=c1+1;s=.34+.66*(1+c3*Math.pow(x-1,3)+c1*Math.pow(x-1,2));e=1}
    else{const x=ph-.62;s=1+.05*Math.exp(-x*10)*Math.sin(x*50);e=Math.max(0,1-x/.3)}
    return [s,e]}

  /* Estructura que cambia de forma */
  const M=200,HOLD=5,MORPH=2.4,CY=HOLD+MORPH;
  const SH=[
    {n:'Círculo',f:u=>[2*Math.cos(u),2*Math.sin(u),0]},
    {n:'Infinito',f:u=>{const s=Math.sin(u),c=Math.cos(u),d=1+s*s;return[3.3*c/d,3.3*s*c/d,1.1*s]}},
    {n:'Nudo trébol',f:u=>[.68*(Math.sin(u)+2*Math.sin(2*u)),.68*(Math.cos(u)-2*Math.cos(2*u)),-1.1*Math.sin(3*u)]},
    {n:'Bobina toroidal',f:u=>{const r=2+.5*Math.cos(9*u);return[r*Math.cos(u),r*Math.sin(u),.5*Math.sin(9*u)]}},
    {n:'Lissajous',f:u=>[2.4*Math.sin(3*u+1.2),2.1*Math.sin(2*u),1.5*Math.sin(5*u)]}
  ].map(s=>{const a=new Float32Array(M*3);for(let i=0;i<M;i++)a.set(s.f(i/M*6.2832),i*3);return {n:s.n,a}});
  const beadMat=new THREE.MeshStandardMaterial({metalness:.5,roughness:.35});
  const beads=new THREE.InstancedMesh(new THREE.SphereGeometry(.05,10,10),beadMat,M);
  const nodeMat=new THREE.MeshBasicMaterial();
  const nodes=new THREE.InstancedMesh(new THREE.SphereGeometry(.1,14,14),nodeMat,M/10);
  const lg=new THREE.BufferGeometry();lg.setAttribute('position',new THREE.BufferAttribute(new Float32Array(M*3),3));
  const lp=lg.attributes.position.array,lineMat=new THREE.LineBasicMaterial({transparent:true}),curve=new THREE.LineLoop(lg,lineMat);
  [beads,nodes,curve].forEach(o=>{o.frustumCulled=false;G.add(o)});
  let curName='';

  /* Anillos, marcas y satélites */
  const ringMat=new THREE.MeshStandardMaterial({emissiveIntensity:.6});
  const rings=[[2.75,.05,4.2,.4,.2],[3.15,.04,3.4,1.2,-.5]].map(([r,tb,arc,rx,ry])=>{
    const m=new THREE.Mesh(new THREE.TorusGeometry(r,tb,16,140,arc),ringMat);m.rotation.set(rx,ry,0);G.add(m);return m});
  const T=120,tickMat=new THREE.MeshBasicMaterial(),ticks=new THREE.InstancedMesh(new THREE.BoxGeometry(.02,.02,.14),tickMat,T);
  for(let i=0;i<T;i++){const a=i/T*6.2832;dummy.position.set(Math.cos(a)*3.55,0,Math.sin(a)*3.55);dummy.lookAt(0,0,0);dummy.scale.set(1,1,i%10===0?2.2:1);dummy.updateMatrix();ticks.setMatrixAt(i,dummy.matrix)}
  ticks.rotation.x=.35;G.add(ticks);
  const satC=[[0xffb454,0xd6e6ff,0x4c8dff],[0x0a3cff,0x0a0f1f,0x0a3cff]];
  const sats=[[2.2,.5,.2,.012],[3.0,1.4,-.4,-.009],[3.7,-.7,.6,.007]].map(([r,rx,rz,sp])=>{
    const tilt=new THREE.Group(),spin=new THREE.Group();tilt.rotation.set(rx,0,rz);tilt.add(spin);
    const pts=[];for(let i=0;i<=128;i++){const a=i/128*6.2832;pts.push(new THREE.Vector3(Math.cos(a)*r,0,Math.sin(a)*r))}
    const lm=new THREE.LineBasicMaterial({transparent:true});spin.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),lm));
    const sm=new THREE.MeshBasicMaterial(),s=new THREE.Mesh(new THREE.SphereGeometry(.1,20,20),sm);s.position.x=r;
    const hm=spr(),h=new THREE.Sprite(hm);h.scale.set(.7,.7,1);s.add(h);spin.add(s);G.add(tilt);return {spin,sp,line:lm,sph:sm,halo:hm}});

  /* Flujo de datos y polvo (puntos redondos) */
  const N=520,dir=[],prog=new Float32Array(N),fp=new Float32Array(N*3);
  for(let i=0;i<N;i++){const a=Math.random()*6.283,b=Math.acos(2*Math.random()-1);dir.push([Math.sin(b)*Math.cos(a),Math.sin(b)*Math.sin(a),Math.cos(b)]);prog[i]=Math.random()}
  const fg=new THREE.BufferGeometry();fg.setAttribute('position',new THREE.BufferAttribute(fp,3));
  const flowMat=new THREE.PointsMaterial({size:.05,map:dotT,transparent:true,depthWrite:false});G.add(new THREE.Points(fg,flowMat));
  const D=700,dp=new Float32Array(D*3);
  for(let i=0;i<D;i++){const r=6+Math.random()*6,a=Math.random()*6.283,b=Math.acos(2*Math.random()-1);dp.set([r*Math.sin(b)*Math.cos(a),r*Math.sin(b)*Math.sin(a),r*Math.cos(b)],i*3)}
  const dg=new THREE.BufferGeometry();dg.setAttribute('position',new THREE.BufferAttribute(dp,3));
  const dustMat=new THREE.PointsMaterial({size:.04,map:dotT,transparent:true,depthWrite:false}),dust=new THREE.Points(dg,dustMat);S.add(dust);

  /* Tema: en claro se usa salida lineal y sin tone mapping para que los colores oscuros no se laven */
  function setBlend(m,add){m.blending=add?THREE.AdditiveBlending:THREE.NormalBlending}
  function applyTheme3D(l){
    const ink=l?0x0a0f1f:0xd6e6ff,blue=l?0x0a3cff:0x4c8dff;

    coreMat.uniforms.L.value=l?1:0;
    lattice.material.color.setHex(ink);lattice.material.opacity=l?.7:.35;
    shell.material.color.setHex(l?0x0b1a4d:0x2a5cff);shell.material.opacity=l?.32:.26;
    edges.material.color.setHex(ink);edges.material.opacity=l?.95:.75;
    beadMat.color.setHex(l?0x0a1230:0xbcd4ff);beadMat.emissive.setHex(l?0x000000:0x1a3a99);
    nodeMat.color.setHex(l?0x0a3cff:0xffb454);
    lineMat.color.setHex(blue);lineMat.opacity=l?.9:.6;
    ringMat.color.setHex(l?0x16225a:0x9bb8ff);ringMat.emissive.setHex(l?0x0a1f78:0x0a2a7a);ringMat.metalness=l?.5:.9;ringMat.roughness=l?.35:.25;
    tickMat.color.setHex(ink);
    sats.forEach((s,i)=>{s.sph.color.setHex(satC[l?1:0][i]);s.line.color.setHex(blue);s.line.opacity=l?.5:.22;setBlend(s.halo,!l);s.halo.opacity=l?.4:1});
    halo.material.opacity=l?.2:1;setBlend(halo.material,!l);
    arcMat.color.setHex(l?0x1e5bff:0xbfe0ff);arcMat.opacity=.9;setBlend(arcMat,!l);
    flash.material.color.setHex(l?0x0a3cff:0xffffff);setBlend(flash.material,!l);
    flowMat.color.setHex(l?0x0a3cff:0x8fb8ff);flowMat.size=l?.07:.05;flowMat.opacity=l?.85:.9;setBlend(flowMat,!l);
    dustMat.color.setHex(l?0x334155:0xaac4ff);dustMat.opacity=l?.55:.6;
    amb.color.setHex(l?0xffffff:0x6f8fd8);amb.intensity=l?1.2:.7;dl.intensity=l?1.4:1.3;pl2.color.setHex(l?0xffffff:0xffb454);pl2.intensity=l?.6:1.1;
    S.traverse(o=>{[].concat(o.material||[]).forEach(m=>m.needsUpdate=true)});
  }
  addEventListener('themechange',e=>applyTheme3D(e.detail!=='dark'));
  applyTheme3D(document.documentElement.dataset.theme!=='dark');


 const ease=x=>x*x*(3-2*x);let time=0;
 function update(dt,vx=0,vy=0){time+=dt/60;const t=time;
coreMat.uniforms.t.value=t;
    G.rotation.y+=(.0065+vy)*dt;G.rotation.x+=(.0021+vx)*dt;G.rotation.z+=.0015*dt;core.rotation.y+=.018*dt;core.rotation.x+=.011*dt;
    lattice.rotation.set(t*.2,t*.3,0);shell.rotation.set(-t*.1,t*.12,0);
    const [sc,en]=pulse(t);core.scale.setScalar(sc);coreMat.uniforms.e.value=en;
    halo.scale.setScalar((5.2+Math.sin(t*2)*.25)*(.75+.25*sc));
    flash.scale.setScalar(1.4+en*2.4);flash.material.opacity=Math.pow(en,3)*.9;
    if(t>nextArc){const r0=.68*sc;zap(r0,(1.25-r0)*(.65+.35*en));nextArc=t+.045+Math.random()*.06;arcGeo.attributes.position.needsUpdate=true}
    arcMat.opacity=(.5+.5*Math.random())*(.55+.45*en);
    /* transformación de forma */
    const q=t%(CY*SH.length),i=Math.floor(q/CY),l=q-i*CY,k=l<HOLD?0:ease((l-HOLD)/MORPH);
    const A=SH[i].a,B=SH[(i+1)%SH.length].a,nm=SH[k<.5?i:(i+1)%SH.length].n;
    if(nm!==curName){curName=nm;if(document.getElementById('fname'))document.getElementById('fname').textContent='Forma: '+nm}
    for(let j=0;j<M;j++){const j3=j*3,x=A[j3]+(B[j3]-A[j3])*k,y=A[j3+1]+(B[j3+1]-A[j3+1])*k,z=A[j3+2]+(B[j3+2]-A[j3+2])*k;
      lp[j3]=x;lp[j3+1]=y;lp[j3+2]=z;
      dummy.position.set(x,y,z);dummy.scale.setScalar(.7+.9*Math.pow(.5+.5*Math.sin(j/M*18.85-t*3),6));dummy.updateMatrix();beads.setMatrixAt(j,dummy.matrix);
      if(j%10===0){dummy.scale.setScalar(1);dummy.updateMatrix();nodes.setMatrixAt(j/10,dummy.matrix)}}
    beads.instanceMatrix.needsUpdate=true;nodes.instanceMatrix.needsUpdate=true;lg.attributes.position.needsUpdate=true;
    rings.forEach((r,n)=>{r.rotation.z+=.003*(n%2?-1:1)*(n+1)*dt});ticks.rotation.y=-t*.08;
    sats.forEach(s=>s.spin.rotation.y+=s.sp*2*dt);
    for(let n=0;n<N;n++){prog[n]=(prog[n]+.004*dt)%1;const r=1.4+(1-prog[n])*5,d=dir[n];fp[n*3]=d[0]*r;fp[n*3+1]=d[1]*r;fp[n*3+2]=d[2]*r}
    fg.attributes.position.needsUpdate=true;dust.rotation.y=t*.02;

 }
 function quality(){fg.setDrawRange(0,jremPerf.settings.flow);dg.setDrawRange(0,jremPerf.settings.dust)}
 function render(R,C){const light=document.documentElement.dataset.theme!=='dark';const enc=R.outputEncoding,tone=R.toneMapping,exposure=R.toneMappingExposure;
 R.outputEncoding=light?THREE.LinearEncoding:THREE.sRGBEncoding;R.toneMapping=light?THREE.NoToneMapping:THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.15;
 try{R.render(S,C)}finally{R.outputEncoding=enc;R.toneMapping=tone;R.toneMappingExposure=exposure}}
 quality();addEventListener('jremquality',quality);
 return jremSharedCore={update,render};
}

/* Lazy Three.js loader: one library, independently initialized scenes */
(function(){
 function initCore(){
/* Figura 3D final: núcleo de datos */
(function(){
  const cv=document.getElementById('stage'),fname=document.getElementById('fname');
  const R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true});
  R.setPixelRatio(Math.min(devicePixelRatio,jremPerf.settings.dpr));R.toneMappingExposure=1.15;
  const S=new THREE.Scene(),C=new THREE.PerspectiveCamera(45,1,.1,100);C.position.set(0,0,9.5);
  const shared=getJremSharedCore();
  let vx=0,vy=0,drag=false,lx=0,ly=0,tx=0,ty=0,vis=false;
  cv.addEventListener('pointerdown',e=>{drag=true;lx=e.clientX;ly=e.clientY;cv.setPointerCapture(e.pointerId)});
  cv.addEventListener('pointerup',()=>drag=false);cv.addEventListener('pointercancel',()=>drag=false);
  cv.addEventListener('pointermove',e=>{
    const r=cv.getBoundingClientRect();tx=((e.clientX-r.left)/r.width-.5)*.6;ty=((e.clientY-r.top)/r.height-.5)*.4;
    if(drag){vy+=(e.clientX-lx)*.0016;vx+=(e.clientY-ly)*.0016;lx=e.clientX;ly=e.clientY}});
  function fit(){if(!jremPerf.allow3D)return;const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;R.setPixelRatio(Math.min(devicePixelRatio,jremPerf.settings.dpr));R.setSize(w,h,false);C.aspect=w/h;C.position.z=w<700?13:9.5;C.updateProjectionMatrix();}
  fit();addEventListener('resize',fit);addEventListener('jremquality',fit);
  const wake=jremLoop(cv,(dt,t)=>{
    shared.update(dt,vx,vy);vx*=Math.pow(.94,dt);vy*=Math.pow(.94,dt);
    const smooth=1-Math.pow(.96,dt);C.position.x+=(tx*3-C.position.x)*smooth;C.position.y+=(-ty*3-C.position.y)*smooth;C.lookAt(0,0,0);
    shared.render(R,C)},{is3D:true,active:()=>previousCoreOwner==='stage'});
  cv.addEventListener('pointermove',wake);cv.addEventListener('webglcontextlost',e=>{e.preventDefault();dispatchEvent(new CustomEvent('jrem3dfailure',{detail:'core'}))});cv.addEventListener('webglcontextrestored',()=>{dispatchEvent(new CustomEvent('jrem3drestored',{detail:'core'}));wake()});
})();
 }
 const entries=[{key:'core',canvas:document.getElementById('stage'),fallback:document.getElementById('stageFallback'),status:document.getElementById('stageStatus'),button:document.getElementById('retry3D'),init:initCore},{key:'universe',canvas:document.getElementById('universeCanvas'),fallback:document.getElementById('universeFallback'),status:document.getElementById('universeStatus'),button:document.getElementById('retryUniverse'),init:window.initJremUniverse}];
 let dependency=null;
 function load(){if(window.THREE&&THREE.REVISION==='128')return Promise.resolve();if(dependency)return dependency;dependency=new Promise((resolve,reject)=>{const script=document.createElement('script');script.src='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';script.async=true;const fail=()=>{clearTimeout(timer);script.remove();dependency=null;reject(new Error('Three.js no disponible'))};const timer=setTimeout(fail,12000);script.onload=()=>{clearTimeout(timer);if(window.THREE&&THREE.REVISION==='128')resolve();else fail()};script.onerror=fail;document.head.append(script)});return dependency}
 function present(e,msg){e.fallback.hidden=false;e.status.textContent=msg;e.canvas.style.visibility='hidden';if(e.key==='universe')document.getElementById('universeLabels').style.visibility='hidden'}
 function ready(e){e.fallback.hidden=true;e.canvas.style.visibility='visible';if(e.key==='universe')document.getElementById('universeLabels').style.visibility='visible'}
 async function check(e){if(!jremPerf.allow3D){present(e,'Modo Lite · gráfico 3D bajo demanda.');return}if(e.failed){present(e,'WebGL o conexión no disponibles. Puedes reintentar.');return}if(e.ready){ready(e);return}if(!e.visible||document.hidden){present(e,'Gráfico 3D en espera.');return}if(e.loading)return;if(!jremPerf.network().online&&!window.THREE){present(e,'Sin conexión. El gráfico se puede activar cuando regrese la red.');return}e.loading=true;present(e,'Cargando gráfico 3D…');try{await load();if(!jremPerf.allow3D||!e.visible||document.hidden)return;e.init();e.ready=true;ready(e)}catch(err){console.warn('JREM 3D:',err);e.failed=true;present(e,'No se pudo cargar WebGL o Three.js. La navegación sigue disponible.')}finally{e.loading=false;if(!jremPerf.allow3D)present(e,'Modo Lite · gráfico 3D bajo demanda.');else if(!e.ready&&!e.failed&&e.visible&&!document.hidden&&jremPerf.network().online)check(e)}}
 entries.forEach(e=>{e.visible=false;e.button.onclick=()=>{if(e.contextLost){location.reload();return}e.failed=false;if(!jremPerf.allow3D)jremPerf.setMode('balanced');check(e)};present(e,'Gráfico 3D en espera.');new IntersectionObserver(a=>{e.visible=a[0].isIntersecting;check(e)},{threshold:0}).observe(e.canvas)});
 ['jremquality','online'].forEach(name=>addEventListener(name,()=>entries.forEach(e=>{if(name==='online')e.failed=false;check(e)})));document.addEventListener('visibilitychange',()=>entries.forEach(check));
 addEventListener('jrem3dfailure',ev=>{const e=entries.find(x=>x.key===ev.detail);if(e){e.failed=true;e.contextLost=true;present(e,'Contexto WebGL perdido. Recarga para reintentar.')}});addEventListener('jrem3drestored',ev=>{const e=entries.find(x=>x.key===ev.detail);if(e){e.failed=false;e.contextLost=false;check(e)}});
})();
