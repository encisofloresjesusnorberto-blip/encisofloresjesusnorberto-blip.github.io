
const apps=[{"name": "DBA JREM", "desc": "Administración centralizada de bases de datos.", "path": "database", "icon": "database", "summary": "Reúne la operación diaria de las bases de datos con el seguimiento de laboratorios técnicos.", "items": ["Monitor y explorador de motores, instancias y sesiones.", "Espacio, rendimiento, respaldos, seguridad y auditoría.", "Cursos, repositorio, documentación, soporte y configuración.", "Progreso de laboratorios, tiempo promedio y racha de actividad."]}, {"name": "Dashboards multimotor", "desc": "Catálogo de tableros por motor y entorno.", "path": "dashboards", "icon": "chart", "summary": "El menú inicial permite elegir el tablero adecuado para cada plataforma y pasar de la vista general al diagnóstico.", "items": ["Oracle, PostgreSQL, MySQL, MariaDB, SQL Server y MongoDB.", "Disponibilidad, carga, sesiones y alertas.", "Consumo de recursos, almacenamiento y tendencias de crecimiento."]}, {"name": "Arquitectura de Datos", "desc": "Diseño guiado de arquitecturas de datos.", "path": "architecture", "icon": "graph", "summary": "Proyecto próximo. Un lienzo de diagramación inspirado en draw.io para diseñar una arquitectura desde el origen hasta el consumo.", "items": ["Colocar fuentes, procesos, almacenes y consumidores.", "Conectar componentes y definir el flujo de datos.", "Revisar dependencias, seguridad y puntos de falla."]}, {"name": "Portafolio JREM", "desc": "Vista general de cursos y rutas de aprendizaje.", "path": "portfolio", "icon": "portfolio", "summary": "Un catálogo para identificar qué aprender, qué conocimientos previos se requieren y cómo continuar.", "items": ["Cursos agrupados por tema y nivel.", "Objetivos, temarios y requisitos de cada curso.", "Rutas sugeridas y laboratorios relacionados."]}, {"name": "DRP Dashboards", "desc": "Seguimiento de réplicas y recuperación.", "path": "data-guard", "icon": "shield", "summary": "Tableros para supervisar los planes de recuperación ante desastres (Disaster Recovery Plans, DRP).", "items": ["Estado de las bases primarias y sus réplicas.", "Última secuencia recibida y aplicada por hilo.", "Retrasos de transporte y aplicación, brechas y alertas de Data Guard."]}, {"name": "JREM", "desc": "Biblioteca de tecnología y documentación.", "path": "jrem", "icon": "book", "summary": "Repositorio de guías y documentos para estudiar infraestructura, plataformas de datos y redes.", "items": ["Bases de datos, nube, almacenamiento y seguridad de la información.", "Redes y modelo OSI (Open Systems Interconnection) en siete capas.", "Física, enlace de datos, red, transporte, sesión, presentación y aplicación."]}, {"name": "J-Desaing", "desc": "Interiorismo, mobiliario y acabados.", "path": "design-studio", "icon": "design", "summary": "Sitio de ejemplo para explorar propuestas de diseño de interiores por espacio, material y estilo.", "items": ["Galerías de cocinas, vestidores, salas y dormitorios.", "Materiales, paletas de color y niveles de acabado.", "Cotización orientativa según medidas y selección de materiales."]}, {"name": "MyLIve", "desc": "Viajes, fotografías y recuerdos personales.", "path": "mylive", "icon": "camera", "summary": "Proyecto próximo. Un archivo personal para recorrer los lugares que he visitado a lo largo de mi vida.", "items": ["Catálogo de destinos por lugar y año.", "Álbumes de fotografías y videos de cada viaje.", "Historias y recuerdos asociados a cada destino."]}];
const APP_URLS={"database": "./dba.html", "dashboards": null, "architecture": null, "portfolio": "./portafolio.html", "data-guard": null, "jrem": null, "design-studio": null, "mylive": null};
apps.forEach(a=>a.url=APP_URLS[a.path]||null);const icons={chart:'<path d="M6 5v37h36M14 34V22m10 12V10m10 24V16"/>',graph:'<path d="M17 4h14v10H17zM4 32h14v11H4zM30 32h14v11H30zM24 14v9H11v9m13-9h13v9"/>',book:'<path d="M24 12Q16 5 4 8v30q12-3 20 4 8-7 20-4V8q-12-3-20 4v30"/>',camera:'<path d="M4 14h10l5-7h10l5 7h10v26H4z"/><circle cx="24" cy="26" r="9"/>',database:'<ellipse cx="24" cy="10" rx="16" ry="6"/><path d="M8 10v28c0 8 32 8 32 0V10M8 23c0 8 32 8 32 0"/>',shield:'<path d="M24 4 42 11v13c0 12-18 20-18 20S6 36 6 24V11Z M15 24l6 6 13-14"/>',design:'<path d="M5 20 24 5l19 15v23H5Z M15 43V26h18v17 M5 20h38"/>',portfolio:'<rect x="5" y="13" width="38" height="29" rx="4"/><path d="M16 13V6h16v7 M5 25h38 M21 23h6v5h-6Z"/>',cloud:'<path d="M12 36a9 9 0 0 1-2-18A15 15 0 0 1 39 21a8 8 0 0 1-1 15Z"/>',code:'<path d="m16 12-12 12 12 12 M32 12l12 12-12 12 M28 7 20 41"/>'};
const drawer=document.querySelector('#drawer'),detail=document.querySelector('#detail');
function showDetail(title,lines=[],extra=''){detail.hidden=false;detail.innerHTML=`<h3>${title}</h3>${lines.map(line=>`<p>${line}</p>`).join('')}${extra}`;detail.scrollIntoView({block:'nearest'});}
const pick=document.getElementById('pick'),project=document.getElementById('project');
function describe(i){
 const app=apps[i];
 Array.from(pick.children).forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
 project.innerHTML='<svg aria-hidden="true" viewBox="0 0 48 48">'+icons[app.icon]+'</svg><h3>'+app.name+'</h3><p>'+app.summary+'</p><ul>'+app.items.map(x=>'<li>'+x+'</li>').join('')+'</ul><a href="#aplicaciones">↑ Volver al directorio</a>'+(app.url?' <a class="visit">Abrir proyecto ↗</a>':'');
 if(app.url)project.querySelector('.visit').href=app.url
}
apps.forEach((app,i)=>{const b=document.createElement('button');b.textContent=app.name;b.onclick=()=>describe(i);pick.append(b)});describe(0);
function selectApp(app){if(app.url){location.href=app.url;return}describe(apps.indexOf(app));const link=document.createElement('a');link.href='#guia';link.hidden=true;document.body.append(link);link.click();link.remove();pick.children[apps.indexOf(app)].focus({preventScroll:true})}
apps.forEach((a,i)=>{let b=document.createElement('button');b.className='card reveal';b.innerHTML=`<span class="num">0${i+1} / JREM</span><span class="symbol" aria-hidden="true"><svg viewBox="0 0 48 48">${icons[a.icon]}</svg></span><h3>${a.name}</h3><p>${a.desc}</p><span class="arrow">EXPLORAR &nbsp; ↗</span>`;b.onclick=()=>selectApp(a);document.querySelector('#cards').append(b);if(matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)').matches){b.addEventListener('pointermove',e=>{let r=b.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;b.style.setProperty('--cx',`${(0.5-y)*16}deg`);b.style.setProperty('--cy',`${(x-0.5)*16}deg`);b.style.setProperty('--mx',`${x*100}%`);b.style.setProperty('--my',`${y*100}%`)});b.addEventListener('pointerleave',()=>{b.style.setProperty('--cx','0deg');b.style.setProperty('--cy','0deg')})}});
const openDrawer=()=>{drawer.classList.remove('app-preview');document.getElementById('drawerTitle').textContent='Preferencias';detail.hidden=true;if(!drawer.open)drawer.showModal()};document.querySelector('#openMenu').onclick=openDrawer;document.querySelector('#closeMenu').onclick=()=>drawer.close();drawer.addEventListener('click',e=>{if(e.target===drawer){let r=drawer.getBoundingClientRect();if(e.clientX<r.left)drawer.close()}});if('IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion:reduce)').matches){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('pending');observer.unobserve(e.target)}}),{threshold:.08});document.querySelectorAll('.reveal').forEach(e=>{e.classList.add('pending');observer.observe(e)})}

const motionToggle=document.querySelector('#motionToggle');
const motionPreference=matchMedia('(prefers-reduced-motion:reduce)');
const jremMotionStopped=()=>document.body.classList.contains('motion-paused')||motionPreference.matches;
function syncMotionButton(){const paused=document.body.classList.contains('motion-paused');motionToggle.setAttribute('aria-pressed',String(paused));motionToggle.textContent=paused?'Reanudar efectos ▶':'Pausar efectos Ⅱ';}
motionToggle.addEventListener('click',()=>{document.body.classList.toggle('motion-paused');syncMotionButton();});syncMotionButton();
const themeToggle=document.querySelector('#themeToggle');
const JREM_THEMES=['dark','light','paper'];
function setVisualTheme(m,save){m=JREM_THEMES.includes(m)?m:'dark';document.documentElement.dataset.theme=m;themeToggle.value=m;if(save){try{localStorage.setItem('jrem-visual-theme',m)}catch(e){}}dispatchEvent(new CustomEvent('themechange',{detail:m}));}
let savedTheme=null;try{savedTheme=localStorage.getItem('jrem-visual-theme')}catch(e){}setVisualTheme(savedTheme,false);
themeToggle.addEventListener('change',()=>setVisualTheme(themeToggle.value,true));
document.getElementById('profileEditBtn').addEventListener('click',()=>showDetail('Editar perfil',['Esta opción es representativa por ahora.','Más adelante permitirá administrar nombre, foto y algunos datos visibles del portal.']));
document.getElementById('helpBtn').addEventListener('click',()=>showDetail('Ayuda',['Utiliza las secciones para recorrer el portal y entra a cada proyecto desde los rectángulos de la sección Aplicaciones o desde el ecosistema 3D.','El icono de engrane concentra las preferencias visuales, mientras que el resto del portal permanece en modo demostración.']));
document.getElementById('contactBtn').addEventListener('click',()=>{drawer.close();document.querySelector('nav a[href="#ecosistema"]').click();});
document.getElementById('logoutBtn').addEventListener('click',()=>{showDetail('Salir',['No hay una sesión activa en este momento.','Puedes cerrar este panel o seguir explorando el portal en modo visitante.']);setTimeout(()=>drawer.close(),600);});
// Contenido intercambiable de la sección 4.
const topicContent={
 engineering:{title:'Data Engineering',intro:'Construcción y operación de plataformas de datos, desde la ingesta hasta la disponibilidad de información confiable.',items:['Diseño de pipelines ETL y ELT.','Procesamiento batch y streaming.','Calidad, observabilidad y orquestación.']},
 architecture:{title:'Data Architecture',intro:'Diseño de ecosistemas escalables que conectan fuentes, almacenamiento, procesamiento, gobierno y consumo.',items:['Data Lake, Lakehouse y Data Warehouse.','Modelado, integración y gobierno de datos.','Arquitecturas cloud y multinube.']},
 devops:{title:'DevOps & Automation',intro:'Automatización de infraestructura y procesos para entregar plataformas consistentes, seguras y repetibles.',items:['Infraestructura como código y CI/CD.','Observabilidad, monitoreo y automatización.','Contenedores y orquestación.']},
 database:{title:'Database Administration',intro:'Administración, disponibilidad, seguridad y rendimiento de plataformas de bases de datos.',items:['Instalación, configuración y hardening.','Backup, recovery, alta disponibilidad y replicación.','Performance tuning y capacity planning.']},
 cloud:{title:'Cloud Infrastructure',intro:'Diseño y operación de infraestructura moderna sobre proveedores cloud y entornos híbridos.',items:['AWS, Oracle Cloud y Google Cloud.','Redes, cómputo, almacenamiento e identidad.','Resiliencia, seguridad y optimización de costos.']}
};
function selectTopic(key){const d=topicContent[key];if(!d)return;const panel=document.querySelector('#dynamicPanel');panel.innerHTML=`<div class="dynamic-index">0${Object.keys(topicContent).indexOf(key)+1} / SPECIALTY</div><h3>${d.title}</h3><p>${d.intro}</p><ul>${d.items.map(x=>`<li>${x}</li>`).join('')}</ul>`;document.querySelectorAll('.dynamic-tab').forEach(b=>{const active=b.dataset.topic===key;b.classList.toggle('active',active);b.setAttribute('aria-selected',String(active));});}
document.querySelectorAll('.dynamic-tab').forEach(b=>b.addEventListener('click',()=>selectTopic(b.dataset.topic)));

/* V2.8 — Adaptive Performance Engine. No network probes, no telemetry. */
const jremPerf=(()=>{
 const root=document.documentElement,connection=navigator.connection||navigator.mozConnection||navigator.webkitConnection;
 const coarse=matchMedia('(pointer:coarse)'),small=matchMedia('(max-width:760px)');
 const presets={lite:{fps:20,particles:25,dpr:1,flow:130,dust:175,grid:4},balanced:{fps:30,particles:50,dpr:1.25,flow:260,dust:350,grid:2},ultra:{fps:60,particles:90,dpr:2,flow:520,dust:700,grid:1}};
 let mode='auto',level,ceiling=2,reason='',lastDrop=0;
 try{const saved=localStorage.getItem('jrem-quality');if(['auto','lite','balanced','ultra'].includes(saved))mode=saved}catch(_){}
 const names=['lite','balanced','ultra'];
 function network(){return {type:connection?.type||'unknown',effective:connection?.effectiveType||'unknown',save:!!connection?.saveData,down:connection?.downlink,rtt:connection?.rtt,online:navigator.onLine!==false}}
 function auto(){const n=network();if(!n.online||n.save||n.type==='cellular'||['slow-2g','2g','3g'].includes(n.effective)||(Number.isFinite(n.down)&&n.down<1.5)||(Number.isFinite(n.rtt)&&n.rtt>450))return ['lite','Ahorro de datos / conexión limitada'];if(motionPreference.matches)return ['lite','Preferencia de movimiento reducido'];if((coarse.matches||small.matches)&&!['wifi','ethernet'].includes(n.type))return ['lite','Red móvil o no identificada: carga bajo demanda'];if((navigator.deviceMemory||8)<=2||(navigator.hardwareConcurrency||8)<=2)return ['lite','Recursos del dispositivo limitados'];if(['wifi','ethernet'].includes(n.type)&&!coarse.matches&&!small.matches&&(navigator.hardwareConcurrency||0)>=8)return ['ultra','Red conocida y equipo con recursos suficientes'];return ['balanced','Perfil preventivo / red no identificada o equipo móvil']}
 const select=document.getElementById('qualitySelect'),info=document.getElementById('qualityInfo');
 function update(reset=false){if(reset)ceiling=2;const a=auto(),n=network(),next=mode==='auto'?names[Math.min(names.indexOf(a[0]),ceiling)]:mode;reason=mode==='auto'?(next!==a[0]?'Reducción automática por fluidez':a[1]):'Selección manual';if(!n.online&&next!=='lite')reason+=' / sin conexión';const changed=level!==next;level=next;root.dataset.quality=level;select.value=mode;info.textContent='Perfil activo: '+level.toUpperCase()+'\nRed: '+(n.online?({wifi:'Wi-Fi',cellular:'Datos móviles',ethernet:'Ethernet'}[n.type]||'No identificada'):'Sin conexión')+' · calidad '+(n.effective==='unknown'?'no disponible':n.effective)+'\nAhorro de datos: '+(connection&&'saveData'in connection?(n.save?'sí':'no'):'no informado')+'\n'+reason;if(changed||reset)dispatchEvent(new Event('jremquality'));}
 function setMode(value){mode=value;try{localStorage.setItem('jrem-quality',mode)}catch(_){}update(true)}
 if(select)select.addEventListener('change',()=>setMode(select.value));
 addEventListener('online',()=>update(true));addEventListener('offline',()=>update(true));connection?.addEventListener?.('change',()=>update(true));[coarse,small,motionPreference].forEach(q=>q.addEventListener?.('change',()=>update(true)));
 function poor(){if(mode!=='auto'||level==='lite'||performance.now()-lastDrop<5000)return;lastDrop=performance.now();ceiling=Math.max(0,names.indexOf(level)-1);update()}
 update(true);
 return {get mode(){return mode},get level(){return level},get settings(){return presets[level]},get allow3D(){return level!=='lite'},network,setMode,poor,update};
})();
// One scheduled callback per visible effect. No loops when hidden or paused.

/* Only the most visible 3D section owns the animation; cancel on exit. */
function jremCoreOwner(){
 const top=document.querySelector('header').getBoundingClientRect().bottom;
 const score=id=>{const r=document.getElementById(id).getBoundingClientRect();return Math.max(0,Math.min(innerHeight,r.bottom)-Math.max(top,r.top))*Math.max(0,Math.min(innerWidth,r.right)-Math.max(0,r.left));};
 const h=score('stage'),u=score('universeCanvas');return h>0&&h>=u?'stage':u>0?'universeCanvas':null;
}
let previousCoreOwner;
function syncCoreOwner(){const owner=jremCoreOwner();if(owner===previousCoreOwner)return;previousCoreOwner=owner;document.getElementById('stage').classList.toggle('jrem-core-away',owner!=='stage');dispatchEvent(new Event('jremcoreowner'));}
addEventListener('scroll',syncCoreOwner,{passive:true});addEventListener('resize',syncCoreOwner);syncCoreOwner();

function jremLoop(canvas,draw,{is3D=false,active=()=>true}={}){
 let visible=false,id=0,dirty=true,last=0,time=0,rendered=0,sampleStart=0,sampleCount=0,poorWindows=0;
 const allowed=()=>visible&&active()&&!document.hidden&&(!is3D||(jremPerf.allow3D&&canvas.dataset.contextLost!=='1'));
 function stop(){if(id)cancelAnimationFrame(id);id=0;last=0;rendered=0;sampleStart=0;sampleCount=0;poorWindows=0}
 function wake(){dirty=true;if(!allowed()){stop();return}if(!id)id=requestAnimationFrame(frame)}
 function frame(now){id=0;if(!allowed()){stop();return}const paused=jremMotionStopped();if(paused&&!dirty){stop();return}
  const interval=1000/jremPerf.settings.fps;if(is3D&&!paused){if(!sampleStart)sampleStart=now;sampleCount++;if(now-sampleStart>=2000){const rate=sampleCount*1000/(now-sampleStart);poorWindows=rate<Math.min(42,jremPerf.settings.fps*.85)?poorWindows+1:0;sampleStart=now;sampleCount=0;if(poorWindows>=2){jremPerf.poor();poorWindows=0}}}
  if(!allowed()){stop();return}
  if((paused&&dirty)||!rendered||now-rendered>=interval-1.5){const dt=paused?0:last?Math.min((now-last)/1000,.1):0;last=now;rendered=now;time+=dt;dirty=false;draw(dt*60,time);}
  if(!paused&&allowed()&&!id)id=requestAnimationFrame(frame);else if(paused)stop();
 }
 const observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)wake();else stop()},{threshold:0});observer.observe(canvas);canvas.addEventListener('webglcontextlost',()=>{canvas.dataset.contextLost='1';stop()});canvas.addEventListener('webglcontextrestored',()=>{delete canvas.dataset.contextLost;wake()});
 ['jremquality','themechange','resize','jremmotion','jremcoreowner'].forEach(e=>addEventListener(e,wake));document.addEventListener('visibilitychange',wake);
 return wake;
}
motionToggle.addEventListener('click',()=>dispatchEvent(new Event('jremmotion')));motionPreference.addEventListener?.('change',()=>dispatchEvent(new Event('jremmotion')));
document.getElementById('fallbackLogo').src=document.querySelector('.brand img').src;
 const planetData=[
  {id:'engineering',name:'DATA ENGINEERING',label:'Engineering',color:0x36d5f0,r:3.5,a:.1,size:.38,desc:'El movimiento de los datos: ingesta, transformación, procesamiento y entrega.'},
  {id:'architecture',name:'DATA ARCHITECTURE',label:'Architecture',color:0x9b7bff,r:5.2,a:1.45,size:.48,desc:'El diseño estructural de plataformas, dominios, almacenamiento e integración.'},
  {id:'devops',name:'DEVOPS',label:'DevOps',color:0x8b5cf6,r:4.15,a:2.75,size:.34,desc:'Automatización, despliegue, observabilidad y operación continua.'},
  {id:'database',name:'DATABASE',label:'Database',color:0x4c8dff,r:6.2,a:4.1,size:.52,desc:'Administración, disponibilidad, seguridad y rendimiento de datos.'},
  {id:'cloud',name:'CLOUD',label:'Cloud',color:0x3de8ff,r:3.95,a:5.25,size:.4,desc:'Infraestructura cloud, redes, cómputo y servicios multinube.'}
 ];
 const selector=document.getElementById('planetSelector'),planetDetail=document.getElementById('planetDetail');let selected='engineering';function selectPlanet(id){const d=planetData.find(x=>x.id===id);if(!d)return;selected=id;planetDetail.innerHTML=`<span class="planet-kicker">0${planetData.indexOf(d)+1} / SELECTED PLANET</span><strong>${d.label}</strong><p>${d.desc}</p><a href="#detalle" class="planet-more">Explorar especialidad ↗</a>`;selector.querySelectorAll('button').forEach(b=>b.classList.toggle('active',b.dataset.planet===id));selectTopic(id);}
 selector.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{document.getElementById('universo')?.classList.add('universe-heading-dismissed');selectPlanet(b.dataset.planet)}));

// Inicializador del universo 3D; se invoca cuando Three.js r128 ya está disponible.
window.initJremUniverse=function(){
 const canvas=document.getElementById('universeCanvas');if(!canvas||canvas.dataset.ready==='1'||!window.THREE)return;const THREE=window.THREE,renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,jremPerf.settings.dpr));renderer.setClearColor(0x000000,0);
 const scene=new THREE.Scene();scene.fog=new THREE.FogExp2(0x10091f,.014);const camera=new THREE.PerspectiveCamera(43,1,.1,100);camera.position.set(0,7.8,16.4);camera.lookAt(0,-.05,0);
 scene.add(new THREE.AmbientLight(0x9b7bff,.85));const keyLight=new THREE.PointLight(0xd7b8ff,2.5,35);keyLight.position.set(0,5,2);scene.add(keyLight);const rim=new THREE.PointLight(0x6425ff,3,30);rim.position.set(-7,2,-5);scene.add(rim);
 const root=new THREE.Group();scene.add(root);

 // Manto espacio-tiempo: una superficie circular extensa, formada por líneas
 // curvas densas. La depresión central crea el efecto de gravedad de la referencia.
 const waveN=160,waveSize=32,vertices=[],indices=[];
 for(let iz=0;iz<=waveN;iz++){
   for(let ix=0;ix<=waveN;ix++){
     const x=(ix/waveN-.5)*waveSize*2,z=(iz/waveN-.5)*waveSize*2;
     vertices.push(x,0,z);
   }
 }
 const waveGeo=new THREE.BufferGeometry();
 waveGeo.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
 const waveLines=[];
 for(let iz=0;iz<=waveN;iz++)for(let ix=0;ix<waveN;ix++){
   const a=iz*(waveN+1)+ix;waveLines.push(a,a+1);
 }
 for(let ix=0;ix<=waveN;ix++)for(let iz=0;iz<waveN;iz++){
   const a=iz*(waveN+1)+ix;waveLines.push(a,a+waveN+1);
 }
 waveGeo.setIndex(waveLines);
 const waveMat=new THREE.LineBasicMaterial({color:0x8c55ed,transparent:true,opacity:.58,depthWrite:false});
 const grid=new THREE.LineSegments(waveGeo,waveMat);grid.position.y=-.72;root.add(grid);
 const wavePos=waveGeo.attributes.position;
 // Precompute stationary wave terms; retain original formula via angle addition.
 const terms=new Float32Array(wavePos.count*8);
 for(let i=0;i<wavePos.count;i++){const x=wavePos.getX(i),z=wavePos.getZ(i),r=Math.hypot(x,z),fade=Math.exp(-r*.018),k=i*8;terms.set([-1.45*Math.exp(-r*r/23),Math.sin(r*.92)*.19*fade,Math.cos(r*.92)*.19*fade,Math.sin(r*.43)*.12*fade,Math.cos(r*.43)*.12*fade,Math.sin(x*.42+z*.31)*.055,Math.cos(x*.42+z*.31)*.055,0],k)}
 waveGeo.boundingSphere=new THREE.Sphere(new THREE.Vector3(0,0,0),46);
 const gridIndices={1:waveGeo.index};for(const step of [2,4]){const a=[];for(let z=0;z<=waveN;z+=step)for(let x=0;x<waveN;x+=step){const i=z*(waveN+1)+x;a.push(i,i+step)}for(let x=0;x<=waveN;x+=step)for(let z=0;z<waveN;z+=step){const i=z*(waveN+1)+x;a.push(i,i+step*(waveN+1))}gridIndices[step]=new THREE.Uint16BufferAttribute(a,1)}
 let stride=1;

 // Bruma de color y partículas lejanas.
 const starGeo=new THREE.BufferGeometry(),starPos=[];
 for(let i=0;i<1150;i++){const r=9+Math.random()*27,a=Math.random()*Math.PI*2;starPos.push(Math.cos(a)*r,Math.random()*10-2,Math.sin(a)*r)}
 starGeo.setAttribute('position',new THREE.Float32BufferAttribute(starPos,3));
 const stars=new THREE.Points(starGeo,new THREE.PointsMaterial({color:0xc4b5fd,size:.026,transparent:true,opacity:.7}));scene.add(stars);
 const nebula=new THREE.Mesh(new THREE.PlaneGeometry(48,38),new THREE.MeshBasicMaterial({color:0x180b35,transparent:true,opacity:.17,depthWrite:false}));
 nebula.rotation.x=-Math.PI/2;nebula.position.y=-1.2;scene.add(nebula);
 // Shared dynamic core replaces the former central planet and its rings.
 const shared=getJremSharedCore();
 const coreCamera=new THREE.PerspectiveCamera(45,1,.1,100);
 coreCamera.position.set(0,0,23);
 const planets=[];
 function makePlanetMap(base,accent,seed){
   const c=document.createElement('canvas');c.width=256;c.height=128;const g=c.getContext('2d');
   const grad=g.createLinearGradient(0,0,256,128);grad.addColorStop(0,'#050713');grad.addColorStop(.24,base);grad.addColorStop(.58,accent);grad.addColorStop(1,'#070916');g.fillStyle=grad;g.fillRect(0,0,256,128);
   for(let j=0;j<32;j++){const y=(j*19+seed*13)%128;g.beginPath();g.ellipse((j*37+seed*23)%256,y,35+(j%5)*12,3+(j%4)*2,(j%7)*.12,0,Math.PI*2);g.strokeStyle=j%2?'rgba(255,255,255,.12)':'rgba(5,8,25,.24)';g.lineWidth=2+(j%3);g.stroke()}
   const glow=g.createRadialGradient(80,34,2,110,60,120);glow.addColorStop(0,'rgba(255,255,255,.55)');glow.addColorStop(.25,'rgba(255,255,255,.08)');glow.addColorStop(1,'rgba(0,0,0,.5)');g.fillStyle=glow;g.fillRect(0,0,256,128);
   return new THREE.CanvasTexture(c);
 }

 function applyUniverseSceneryTheme(l){
 }
 addEventListener("themechange",e=>applyUniverseSceneryTheme(e.detail!=="dark"));applyUniverseSceneryTheme(document.documentElement.dataset.theme!=="dark");
 const planetLooks=[
   ['#1c9fc5','#5b4ce0'],['#5630ad','#1d9fc2'],['#168eaa','#552b92'],['#4c3ca4','#8c58d7'],['#236aaf','#35c7d5']
 ];
 planetData.forEach((d,i)=>{
   const pivot=new THREE.Group();pivot.rotation.y=d.a;root.add(pivot);
   const orbit=new THREE.Mesh(new THREE.TorusGeometry(d.r,.009,6,220),new THREE.MeshBasicMaterial({color:0x9871e8,transparent:true,opacity:.22}));
   orbit.rotation.x=Math.PI/2;root.add(orbit);
   const look=planetLooks[i%planetLooks.length],map=makePlanetMap(look[0],look[1],i+1);
   const mat=new THREE.MeshPhysicalMaterial({map,metalness:.42,roughness:.24,clearcoat:1,clearcoatRoughness:.18,emissive:d.color,emissiveIntensity:.16});
   const mesh=new THREE.Mesh(new THREE.SphereGeometry(d.size*1.08,48,40),mat);
   mesh.position.set(d.r,0,0);mesh.userData.planet=d;pivot.add(mesh);
   const glow=new THREE.Mesh(new THREE.SphereGeometry(d.size*1.5,28,24),new THREE.MeshBasicMaterial({color:d.color,transparent:true,opacity:.14,side:THREE.BackSide,depthWrite:false}));mesh.add(glow);
   const moon=new THREE.Mesh(new THREE.SphereGeometry(d.size*.13,16,12),new THREE.MeshStandardMaterial({color:0xd9d5ed,metalness:.5,roughness:.3,emissive:0x44335f,emissiveIntensity:.3}));
   moon.position.set(d.size*1.25,d.size*.72,d.size*.25);mesh.add(moon);
   const hoverBase=.12+d.size*.1,hoverAmp=.08+d.size*.07;
   planets.push({data:d,pivot,mesh,orbit,phase:i*.9,hoverBase,hoverAmp});
 });

 const labels=document.getElementById('universeLabels');const labelEls={};planetData.forEach(d=>{const el=document.createElement('span');el.className='universe-label';el.textContent=d.name;labels.append(el);labelEls[d.id]=el;});
 const raycaster=new THREE.Raycaster(),pointer=new THREE.Vector2();let down=null,dragging=false,rotX=-.28,rotY=0,targetX=-.28,targetY=0;
 const dismissUniverseHeading=()=>document.getElementById('universo')?.classList.add('universe-heading-dismissed');
 canvas.addEventListener('pointerdown',e=>{dismissUniverseHeading();down={x:e.clientX,y:e.clientY,lastX:e.clientX,lastY:e.clientY};dragging=true;canvas.setPointerCapture(e.pointerId)});
 canvas.addEventListener('pointermove',e=>{if(!down)return;const dx=e.clientX-down.lastX,dy=e.clientY-down.lastY;if(Math.abs(e.clientX-down.x)+Math.abs(e.clientY-down.y)>5){dismissUniverseHeading();targetY+=dx*.006;targetX+=dy*.003;down.lastX=e.clientX;down.lastY=e.clientY;}});
 canvas.addEventListener('pointerup',e=>{if(!dragging)return;dragging=false;dismissUniverseHeading();const moved=down&&Math.hypot(e.clientX-down.x,e.clientY-down.y)>8;down=null;if(moved)return;const rect=canvas.getBoundingClientRect();pointer.x=((e.clientX-rect.left)/rect.width)*2-1;pointer.y=-((e.clientY-rect.top)/rect.height)*2+1;raycaster.setFromCamera(pointer,camera);const hits=raycaster.intersectObjects(planets.map(p=>p.mesh),false);if(hits.length)selectPlanet(hits[0].object.userData.planet.id);});
 canvas.addEventListener('pointercancel',()=>{dragging=false;down=null});
 function resize(){if(!jremPerf.allow3D)return;const w=canvas.clientWidth||600,h=canvas.clientHeight||420;renderer.setPixelRatio(Math.min(devicePixelRatio,jremPerf.settings.dpr));renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();coreCamera.aspect=w/h;coreCamera.position.z=w<700?24:23;coreCamera.updateProjectionMatrix();const step=jremPerf.settings.grid;if(step!==stride){stride=step;waveGeo.setIndex(gridIndices[step])}starGeo.setDrawRange(0,jremPerf.level==='ultra'?1150:jremPerf.level==='balanced'?575:0)}resize();new ResizeObserver(()=>{resize();wake()}).observe(canvas);addEventListener('jremquality',resize);
 const world=new THREE.Vector3();
 const wake=jremLoop(canvas,(dt,t)=>{const smooth=1-Math.pow(1-.035,dt);rotX+=(targetX-rotX)*smooth;rotY+=(targetY-rotY)*smooth;root.rotation.x=rotX;root.rotation.y=rotY+t*.025;stars.rotation.y=t*.006;
  const c1=Math.cos(t*1.05),s1=Math.sin(t*1.05),c2=Math.cos(t*.68),s2=Math.sin(t*.68),c3=Math.cos(t*.55),s3=Math.sin(t*.55);
  for(let z=0;z<=waveN;z+=stride)for(let x=0;x<=waveN;x+=stride){const i=z*(waveN+1)+x,k=i*8;wavePos.setY(i,terms[k]+terms[k+1]*c1-terms[k+2]*s1+terms[k+3]*c2-terms[k+4]*s2+terms[k+5]*c3-terms[k+6]*s3)}wavePos.needsUpdate=true;

  const cw=canvas.clientWidth,ch=canvas.clientHeight;root.updateMatrixWorld(true);planets.forEach(p=>{const orbitSpeed=.12/(p.data.r*.2),radial=p.data.r+Math.sin(t*.7+p.phase)*.18,bob=p.hoverBase+Math.abs(Math.sin(t*1.15+p.phase))*p.hoverAmp; p.pivot.rotation.y=p.data.a+t*orbitSpeed; p.mesh.position.set(radial,bob,0); p.mesh.rotation.y=t*.35; p.mesh.getWorldPosition(world);world.project(camera);const el=labelEls[p.data.id];el.style.transform=`translate3d(${(world.x*.5+.5)*cw}px,${(-world.y*.5+.5)*ch-25}px,0) translate(-50%,-50%)`;el.style.opacity=world.z<1?'1':'0';const pulse=p.data.id===selected?1.12+Math.sin(t*3)*.07:1;p.mesh.scale.setScalar(pulse)});
  renderer.render(scene,camera);
  shared.update(dt,(targetX-rotX)*.018,(targetY-rotY)*.018);
  const auto=renderer.autoClear;renderer.autoClear=false;
  try{renderer.clearDepth();shared.render(renderer,coreCamera)}finally{renderer.autoClear=auto}
 },{is3D:true,active:()=>previousCoreOwner==='universeCanvas'});
 canvas.dataset.ready='1';canvas.addEventListener('pointermove',wake);canvas.addEventListener('pointerup',wake);selector.addEventListener('click',wake);canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();dispatchEvent(new CustomEvent('jrem3dfailure',{detail:'universe'}))});canvas.addEventListener('webglcontextrestored',()=>{dispatchEvent(new CustomEvent('jrem3drestored',{detail:'universe'}));wake()});
};
