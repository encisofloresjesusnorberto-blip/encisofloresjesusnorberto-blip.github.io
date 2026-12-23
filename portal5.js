
const CV_DATA={"icons":{"1":"afa75b10bd56.webp","2":"e94ca77d68e6.webp","3":"2471ae5b9c7a.webp","4":"8acc65da4686.webp","5":"02e43b39495e.webp","6":"b925f053930e.webp","7":"c24dc43c9c36.webp","8":"56036b6bb12f.webp","9":"41b76f41c38d.webp","10":"8169b8709e62.webp"},"logos":{"oracle":["ef45c7a4d1a9.webp"],"pg":["5ca4ad19743a.webp"],"mysql":["fee9ca1c7e69.webp","90136e0905d1.webp"],"sql":["40b9226eb920.webp"],"mongo":["d9dfff093a59.webp"],"multi":["56036b6bb12f.webp"]},"chapters":[{"title":"Resumen profesional","desc":"Trayectoria en operación y modernización de infraestructuras críticas de datos.","icon":1},{"title":"Trayectoria sénior","desc":"Experiencia en operación empresarial, continuidad y proyectos de modernización.","icon":2},{"title":"Evolución profesional","desc":"Progresión técnica en banca, telecomunicaciones y servicios de datos.","icon":8},{"title":"Modernización Oracle 19c","desc":"Actualización de plataformas Oracle con estrategias de alta disponibilidad y migración.","icon":3},{"title":"Plataforma multimotor","desc":"Inventario centralizado, automatización, observabilidad y planificación de capacidad.","icon":4},{"title":"Migración OCI y AWS","desc":"Modernización de bases de datos e integración de entornos locales y nube.","icon":3},{"title":"Áreas de especialización","desc":"Competencias en arquitectura, operación, seguridad, resiliencia e ingeniería.","icon":1},{"title":"Infraestructura y plataformas","desc":"Tecnologías de bases de datos, integración, middleware y sistemas operativos.","icon":8},{"title":"Automatización y observabilidad","desc":"Herramientas de diagnóstico, automatización, IA, seguridad y gobierno.","icon":5},{"title":"Certificaciones","desc":"Credenciales de formación técnica y enlaces de consulta disponibles.","icon":2},{"title":"Formación e idiomas","desc":"Educación, desarrollo de software, redes y comunicación técnica.","icon":9},{"title":"Competencias profesionales","desc":"Colaboración, liderazgo técnico, gestión de riesgos y mejora continua.","icon":10},{"title":"Oracle Database","desc":"Administración y modernización de plataformas Oracle.","icon":1,"engine":"oracle"},{"title":"PostgreSQL","desc":"Integración, operación y resiliencia de PostgreSQL.","icon":1,"engine":"pg"},{"title":"MySQL / MariaDB","desc":"Administración de plataformas MySQL y MariaDB.","icon":1,"engine":"mysql"},{"title":"SQL Server","desc":"Operación e integración de Microsoft SQL Server.","icon":1,"engine":"sql"},{"title":"MongoDB","desc":"Plataformas documentales y ecosistemas MongoDB.","icon":1,"engine":"mongo"},{"title":"Multimotor","desc":"Gestión centralizada y arquitectura transversal de datos.","icon":1,"engine":"multi"},{"title":"Google Cloud Platform","desc":"Servicios de referencia para datos relacionales, analítica y automatización.","icon":3},{"title":"Amazon Web Services","desc":"Migración de bases Oracle y operación de motores administrados o alojados en máquinas virtuales.","icon":8},{"title":"Couchbase Capella","desc":"Plataforma de datos administrada en la nube. Administración y arquitectura de bases documentales.","icon":1},{"title":"Oracle Cloud Infrastructure","desc":"Servicios Oracle para modernización, migración y recuperación de plataformas de datos.","icon":6}],"areas":[{"title":"Cloud e integración de datos","desc":"Servicios cloud, movimiento, integración y transformación de datos.","icon":3},{"title":"Alta disponibilidad y recuperación","desc":"Replicación, respaldos, recuperación y continuidad de plataformas.","icon":6},{"title":"Automatización y DevOps","desc":"Scripting, orquestación, infraestructura como código y flujos de entrega.","icon":5},{"title":"Rendimiento y observabilidad","desc":"Diagnóstico, monitoreo, optimización y planificación de capacidad.","icon":4},{"title":"Seguridad y DevSecOps","desc":"Control de acceso, cifrado, gestión de secretos y auditoría.","icon":2},{"title":"Inteligencia artificial","desc":"Herramientas de IA, agentes y asistencia para ingeniería de datos.","icon":7},{"title":"Gestión de servicios e ITIL","desc":"Gestión de cambios, incidencias, riesgos y continuidad operativa.","icon":10}],"certArt":{"aws":"93da109439aa.webp","cb":"e9d2f95c9421.webp","oci":"81d50591b341.webp","aidb":"cd146e61915a.webp","admin":"7a1845891b9a.webp","arch":"37385231d4ac.webp"}};
(()=>{
 const s=document.getElementById('detalle-perfil'),tabs=[...s.querySelectorAll('.cv-tab')],slides=[...s.querySelectorAll('.cv-slide')],rail=s.querySelector('.cv-rail-window'),deck=s.querySelector('.cv-deck'),jump=s.querySelector('#cv-jump'),switches=[...s.querySelectorAll('[data-cv-track]')],visual=s.querySelector('.cv-context-visual');
 const q=id=>s.querySelector('#'+id);
 const memories={cert:9,career:0,tech:12,cloud:18};
 let track='career',current=0,area=0;
 const indexes=()=>track==='cert'?[9]:track==='cloud'?[18,19,20,21]:track==='career'?Array.from({length:12},(_,i)=>i).filter(i=>i!==9):Array.from({length:6},(_,i)=>12+i);
 const still=()=>matchMedia('(prefers-reduced-motion:reduce)').matches||document.body.classList.contains('motion-paused');
 const extra=[["Mi trabajo combina la administración de bases de datos con el cuidado de la infraestructura que las sostiene.", "En entornos de operación continua, coordino los cambios y reviso los riesgos antes de cada intervención.", "Mi recorrido por banca, telecomunicaciones y servicios de datos me ha llevado del soporte operativo a la modernización de plataformas.", "En los cambios de versión reviso la compatibilidad, preparo el plan de retorno y valido el servicio después de la migración.", "Un inventario común permite comparar motores, identificar alertas y anticipar necesidades de almacenamiento.", "Para elegir una ruta de migración considero el volumen de datos, la disponibilidad requerida y el tiempo de interrupción permitido.", "Organizo mi trabajo en torno a tres prioridades. Mantener el servicio disponible, proteger la información y mejorar el rendimiento.", "Reviso cómo se relacionan el motor, el sistema operativo y las aplicaciones para localizar el origen de una incidencia.", "Uso scripts para agilizar tareas repetitivas y métricas para comprobar si los cambios mejoran la operación.", "Estas credenciales documentan mi formación en nube y bases de datos. Las insignias con enlace permiten consultar la acreditación del emisor.", "La formación en software y redes me ayuda a entender cómo viajan los datos entre una aplicación y su base de datos.", "Al trabajar con otros equipos, documento los acuerdos, explico los riesgos y comparto los resultados de cada cambio."], ["Al trasladar datos entre entornos, reviso la compatibilidad de formatos y comparo los registros de origen y destino.", "Una prueba de restauración permite comprobar cuánto tarda la recuperación y qué datos podrían perderse ante una falla.", "Un proceso repetible facilita validar cada cambio, registrar el resultado y volver al estado anterior si algo falla.", "Comparo tiempos de respuesta, bloqueos y consumo de recursos para distinguir una consulta lenta de un problema de capacidad.", "Reviso quién tiene acceso, qué permisos necesita y cómo queda registrada cada operación sensible.", "La asistencia con scripts y diagnósticos requiere revisar las propuestas y probarlas con datos de ejemplo antes de usarlas.", "Documento el impacto de cada cambio, los pasos de validación y el plan de retorno para que los equipos puedan coordinarse."], ["Cloud SQL cubre la operación de bases relacionales. BigQuery permite analizar grandes conjuntos de datos sin administrar servidores.", "La elección entre RDS y EC2 depende del control que requiera el motor y de las tareas de administración que se quieran delegar.", "En una base documental, el diseño de los documentos y los índices influye en el tiempo de respuesta de las consultas.", "La planificación incluye elegir el servicio de base de datos, definir la red y comprobar que los respaldos permitan recuperar la operación."]];
 function syncContext(){
  const d=CV_DATA.chapters[current],a=track==='tech'?CV_DATA.areas[area]:null,brand=q('cv-engine-brand');
  q('cv-context-label').textContent=a?d.title:track==='cloud'?'Nube':'Experiencia profesional';
  q('cv-context-title').textContent=a?a.title:d.title;
  const desc=q('cv-context-desc');
  desc.textContent=a?a.desc:d.desc;
  const text=document.createElement('p');text.className='cv-explanation';
  text.textContent=a?extra[1][area]:track==='cloud'?extra[2][current-18]:extra[0][current];
  if(desc.nextElementSibling?.classList.contains('cv-explanation'))desc.nextElementSibling.remove();
  desc.after(text);
  const facts=["En el IMSS, el monitoreo preventivo ayudó a reducir un 90 % los incidentes de bases de datos.", "En el IMSS preparé proyecciones anuales de crecimiento a partir de históricos de consumo y rendimiento.", "En Banco Azteca y Afore Azteca trabajé con parches de Oracle y análisis de rendimiento mediante Enterprise Manager.", "En el INM utilicé Data Guard, Active Data Guard y GoldenGate para reducir las interrupciones durante la migración.", "Automaticé el 30 % de las tareas de extracción. El tiempo de ejecución de esos procesos bajó un 95 %.", "En Santander trabajé con Amazon RDS para Oracle y Oracle RAC sobre EC2.", "Combino pruebas de recuperación con análisis de capacidad para anticipar riesgos de disponibilidad.", "Mi experiencia incluye clústeres de alta disponibilidad y la operación de redes, almacenamiento y sistemas operativos.", "En el IMSS diseñé flujos con Ansible, Jenkins y Terraform para automatizar la operación.", "Las cinco credenciales cubren fundamentos de nube, bases de datos con IA y dos perfiles de Capella, arquitectura y administración.", "En la Universidad Tecnológica de Tecámac estudié desarrollo de software y redes Cisco entre 2014 y 2018.", "En Santander coordiné ventanas de mantenimiento, planes de reversión y revisiones posteriores a los cambios.", "Mi referencia para comparar servicios de nube es la migración de Oracle a OCI y AWS en Santander.", "En Santander participé en migraciones desde infraestructura local hacia RDS para Oracle y RAC sobre EC2.", "Mi formación en Capella abarca el diseño de arquitecturas y la administración de bases de datos.", "Para migrar a la nube evalué Data Pump, RMAN y Zero Downtime Migration según el destino."],examples=["En Santander preparé migraciones a OCI y AWS con validaciones de integridad y continuidad.", "Durante la modernización del INM utilicé replicación para reducir el tiempo de interrupción.", "En el IMSS reduje un 95 % el tiempo de ejecución de los procesos de extracción automatizados.", "En el IMSS creé un histórico para comparar tendencias de rendimiento y correlacionar incidentes.", "Implementé cifrado de datos y políticas de acceso basadas en el principio de mínimo privilegio.", "El análisis de tendencias y la detección temprana de incidencias forman parte de mi trabajo de monitoreo.", "En Santander evalué el impacto de cada cambio y preparé su reversión antes de la ventana de mantenimiento."];
  let note=s.querySelector('.cv-case');
  if(!note){note=document.createElement('div');note.className='cv-case';text.parentNode.append(note)}
  note.textContent=a?examples[area]:facts[current>=18?current-6:current];
  const visiblePanel=a?slides[current].querySelector('[data-area-panel="'+area+'"]'):null;
  q('cv-context-detail').textContent=a?visiblePanel.querySelectorAll('li').length+' tecnologías y conceptos · 7 especialidades':'';
  const srcs=a?CV_DATA.logos[d.engine]:[],engine=a?d.engine:'',icon=q('cv-context-icon');
  const brandChanged=brand.dataset.engine!==engine;
  if(brandChanged){brand.replaceChildren();brand.dataset.engine=engine;srcs.forEach((src,i)=>{const img=document.createElement('img');img.src=src;img.alt=d.engine==='mysql'?(i?'MariaDB':'MySQL'):d.title;brand.append(img)})}
  brand.hidden=!srcs.length;icon.hidden=!!srcs.length;visual.classList.toggle('cv-has-engine',!!srcs.length);
  const src=CV_DATA.icons[d.icon];
  const iconChanged=!srcs.length&&icon.getAttribute('src')!==src;
  if(iconChanged)icon.src=src;
  if(brandChanged||iconChanged){visual.classList.remove('cv-visual-enter');if(!still()){void visual.offsetWidth;visual.classList.add('cv-visual-enter')}}
 }
 function selectArea(n){
  area=n; const slide=slides[current];if(track!=='tech')return;
  slide.querySelectorAll('[data-area]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.area)===area)));
  slide.querySelectorAll('[data-area-panel]').forEach(p=>p.hidden=Number(p.dataset.areaPanel)!==area);
  const pane=slide.querySelector('.cv-area-content');pane.scrollTop=0;
  const strip=slide.querySelector('.cv-area-selector'),active=strip.querySelector('[aria-pressed="true"]');
  if(active&&strip.scrollWidth>strip.clientWidth){const a=active.getBoundingClientRect(),r=strip.getBoundingClientRect();if(a.left<r.left||a.right>r.right)strip.scrollTo({left:strip.scrollLeft+a.left-r.left-(r.width-a.width)/2,behavior:still()?'instant':'smooth'})}
  syncContext();
 }
 function show(n,dir=1){
  const ids=indexes();if(!ids.includes(n))return;
  current=n;memories[track]=n;const pos=ids.indexOf(n);
  deck.style.setProperty('--cv-direction',dir*15+'px');
  tabs.forEach((t,i)=>{t.hidden=!ids.includes(i);t.setAttribute('aria-pressed',String(i===current))});
  slides.forEach((p,i)=>p.hidden=i!==current);slides[current].scrollTop=0;
  s.querySelector('.cv-counter').textContent=String(pos+1).padStart(2,'0')+' / '+String(ids.length).padStart(2,'0');
  s.querySelector('.cv-chapter-name').textContent=tabs[current].getAttribute('aria-label');
  s.querySelector('.cv-progress span').style.width=(pos+1)/ids.length*100+'%';
  jump.value=String(current);
  if(track==='tech')selectArea(area);else syncContext();
  rail.scrollTo({left:tabs[current].offsetLeft+tabs[current].offsetWidth/2-rail.clientWidth/2,behavior:still()?'instant':'smooth'});
 }
 function step(dir){const ids=indexes(),p=ids.indexOf(current);show(ids[(p+dir+ids.length)%ids.length],dir)}
 function setTrack(t){
  track=t;s.dataset.trackView=t;switches.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.cvTrack===t)));
  jump.replaceChildren(...indexes().map((i,j)=>{const o=document.createElement('option');o.value=String(i);o.textContent=String(j+1).padStart(2,'0')+' · '+tabs[i].getAttribute('aria-label');return o}));
  show(memories[t]);
 }
 switches.forEach(b=>b.addEventListener('click',()=>setTrack(b.dataset.cvTrack)));
 tabs.forEach((b,i)=>b.addEventListener('click',()=>show(i,i>=current?1:-1)));
 slides.forEach(p=>p.querySelectorAll('[data-area]').forEach(b=>b.addEventListener('click',()=>selectArea(Number(b.dataset.area)))));
 q('cv-prev').addEventListener('click',()=>step(-1));q('cv-next').addEventListener('click',()=>step(1));jump.addEventListener('change',()=>show(Number(jump.value)));
 s.addEventListener('keydown',e=>{
  const sc=e.target.closest('.cv-area-content,.cv-slide:not(.cv-tech-slide)')||(e.target===deck?slides[current].querySelector('.cv-area-content')||slides[current]:null);
  const dy={ArrowDown:40,ArrowUp:-40,PageDown:sc?sc.clientHeight*.85:0,PageUp:sc?-sc.clientHeight*.85:0}[e.key];
  if(sc&&dy&&sc.scrollHeight>sc.clientHeight+1&&((dy>0&&sc.scrollTop+sc.clientHeight<sc.scrollHeight-1)||(dy<0&&sc.scrollTop>0))){e.preventDefault();e.stopPropagation();sc.scrollBy({top:dy,behavior:still()?'instant':'smooth'});return}
  if(e.target===jump||e.target.closest('.cv-area-selector')||e.target.closest('.cv-track-toggle')||!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
  e.preventDefault();e.stopPropagation();const ids=indexes();
  if(e.key==='Home'||e.key==='End')show(ids[e.key==='Home'?0:ids.length-1]);else step(e.key==='ArrowRight'?1:-1)
 });
 let start=null;
 deck.addEventListener('touchstart',e=>{start={x:e.changedTouches[0].clientX,y:e.changedTouches[0].clientY}},{passive:true});
 deck.addEventListener('touchend',e=>{if(!start)return;const dx=e.changedTouches[0].clientX-start.x,dy=e.changedTouches[0].clientY-start.y;start=null;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5)step(dx<0?1:-1)},{passive:true});
 // Brand art uses the original embedded assets, including the two supplied Oracle certification badges.
 s.querySelectorAll('[data-cv-logo]').forEach(img=>{const [key,index]=img.dataset.cvLogo.split(':');img.src=CV_DATA.logos[key][Number(index)]});
 s.querySelectorAll('[data-cv-cert-art]').forEach(img=>{img.src=CV_DATA.certArt[img.dataset.cvCertArt]});
 s.querySelectorAll('[data-cv-engine]').forEach(button=>button.addEventListener('click',()=>{memories.tech=Number(button.dataset.cvEngine);area=0;setTrack('tech');tabs[current].focus({preventScroll:true})}));
 setTrack('career');
})();

