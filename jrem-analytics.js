/* JREM · Estadísticas agregadas de navegación y acciones públicas.
   Solo nombres y códigos de catálogo. Sin lectura de formularios ni identificación. */
(() => {
  'use strict';
  const host = 'encisofloresjesusnorberto-blip.github.io';
  if (window.self !== window.top || location.hostname !== host || location.protocol !== 'https:' ||
      window.jremAnalyticsLoaded || navigator.globalPrivacyControl ||
      [navigator.doNotTrack, window.doNotTrack, navigator.msDoNotTrack].some(s => ['1','yes'].includes(String(s)))) return;
  try { if (localStorage.getItem('umami.disabled')) return; } catch {}
  window.jremAnalyticsLoaded = true;
  const page = location.pathname.replace(/^\//, '').replace(/index\.html$/, '') || 'inicio';
  const diagrams = ['jrem','redes','sistema-operativo','seguridad','conexiones','almacenamiento',
    'automatizacion','prometheus-grafana','api-permisos','kafka','power-bi'];
  const diagram = path => diagrams[Number(path.match(/arquitectura-(\d\d)\.html$/)?.[1])-1];
  const dashboards = new Set(['01-database-performance','02-business-intelligence','03-dataops','04-compliance',
    '05-cloud-infrastructure','06-data-governance','07-finops','08-availability-dr','09-aiops','10-modernization',
    'demo-flota','demo-rac','demo-rac-template','demo-guard','demo-detalle','demo-awr','demo-incidentes','demo-highup','demo-replica','demo-salud']);
  const panels = ['RESUMEN','PERFORMANCE','STORAGE','INSTANCIAS','latency','growth','LOGS','comparison','history','all'];
  const panel = url => panels.find(k => k === url.searchParams.get('tab'));
  const slug = page.replace(/\.html$/, '');
  const pages = {inicio:'Portal', 'J-Desaing/':'J-Desaing','dba.html':'JREM DBA','portafolio.html':'Portafolio',
    'dashboards.html':'Dashboards y analítica','panel.html':'Monitor'};
  const title = Object.hasOwn(pages,page) ? pages[page] : diagram(page) ? 'Arquitectura · '+diagram(page) :
    dashboards.has(slug) ? 'Dashboard · '+slug : null;
  if (!title) return;
  const path = page === 'inicio' ? '/' : '/'+page;
  let source = '';
  try {
    const ref = new URL(document.referrer);
    if (/^https?:$/.test(ref.protocol) && ref.hostname !== host) source = ref.origin+'/';
  } catch {}
  const queue = [];
  let ready = false, unavailable = false;
  function send(name, data) {
    if (unavailable) return;
    if (!ready) {
      if (queue.length < 32) queue.push([name,data]);
      return;
    }
    try {
      window.umami.track(props => ({
        website:props.website, hostname:host, language:props.language, screen:props.screen,
        url:path, title, referrer:source, ...(name ? {name,data} : {})
      }))?.catch?.(() => {});
    } catch { /* Un bloqueo del proveedor no interrumpe la navegación. */ }
  }
  // Una vista por documento principal. Los cambios de filtro o de hash son acciones.
  send();
  if (page === 'inicio' && new URLSearchParams(location.search).get('utm_source') === 'linkedin') {
    send('entrada_linkedin');
  }
  const script = document.createElement('script');
  script.src = 'https://cloud.umami.is/script.js';
  script.defer = true;
  script.referrerPolicy = 'origin';
  Object.assign(script.dataset, {
    websiteId:'2aaabbb8-9cde-4861-9ff6-76479ebabf13', domains:host, autoTrack:'false',
    excludeSearch:'true', excludeHash:'true', doNotTrack:'true'
  });
  script.onload = () => {
    ready = Boolean(window.umami?.track);
    unavailable = !ready;
    for (const event of queue.splice(0)) send(...event);
  };
  script.onerror = () => { unavailable = true; queue.length = 0; };
  document.head.append(script);

  function clicks(doc, fn) {
    doc.addEventListener('click', e => {
      if (e.target?.closest && !e.target.closest('input,textarea,[contenteditable=true]')) fn(e.target);
    }, {capture:true,passive:true});
  }
  function sections(labels) {
    // Medir la sección que queda centrada después de la transición o del scroll.
    const elements = Object.keys(labels).map(id => document.getElementById(id)).filter(Boolean);
    let last = 'inicio', timer;
    function settled() {
      if (document.hidden) return;
      const center = innerHeight / 2;
      const current = elements.find(el => {
        const box = el.getBoundingClientRect();
        return box.top <= center && box.bottom > center;
      });
      if (!current || last === current.id) return;
      last = current.id;
      send('seccion_vista',{seccion:labels[last]});
    }
    function schedule() { clearTimeout(timer); timer = setTimeout(settled,450); }
    window.addEventListener('scroll',schedule,{passive:true});
    window.addEventListener('resize',schedule);
    document.addEventListener('visibilitychange',schedule);
    schedule();
  }
  function portal() {
    sections({inicio:'inicio',aplicaciones:'aplicaciones',guia:'guia',ecosistema:'perfil',
      'detalle-perfil':'experiencia',detalle:'informacion',universo:'universo'});
    const apps = ['dba','dashboards',null,'portafolio',null,null,'design',null];
    const cv = document.getElementById('detalle-perfil');
    const topics = ['resumen','trayectoria-1','trayectoria-2','inm','imss','santander','especializacion',
      'tecnologia-1','tecnologia-2','certificaciones','formacion','competencias',
      'oracle','postgresql','mysql-mariadb','sql-server','mongodb','multimotor','gcp','aws','couchbase','oci'];
    const areas = ['cloud','alta-disponibilidad','automatizacion','observabilidad','seguridad','ia','itsm'];
    const codes = new Map([['oci','1Z0-1085-26'],['arch','CB131'],['admin','CB100'],['aidb','1Z0-1195-26']]);
    clicks(document, el => {
      const card = el.closest('#cards button.card');
      const link = el.closest('a');
      if (card) {
        const destino = apps[Array.from(card.parentElement.children).indexOf(card)];
        if (destino) send('aplicacion_seleccionada',{destino});
      }
      if (!link) return;
      if (link.matches('a.cv-download')) send('cv_clic_descarga');
      if (link.hostname === 'www.linkedin.com') send('linkedin_clic');
      const codigo = codes.get(link.querySelector('[data-cv-cert-art]')?.dataset.cvCertArt);
      if (codigo) send('credencial_clic',{codigo});
      if (link.matches('#project .visit')) {
        const destino = new Map([['/dba.html','dba'],['/portafolio.html','portafolio'],
          ['/dashboards.html','dashboards'],['/J-Desaing/','design']]).get(link.pathname);
        if (destino) send('aplicacion_seleccionada',{destino});
      }
    });
    if (!cv) return;
    function choice() {
      const active = cv.querySelector('[data-cv-slide]:not([hidden])');
      const topic = topics[Number(active?.dataset.cvSlide)];
      const area = areas[Number(active?.querySelector('[data-area][aria-pressed=true]')?.dataset.area)];
      return topic && [topic,area];
    }
    let last = choice()?.join('/');
    const watch = new MutationObserver(() => {
      const selected = choice();
      if (!selected || selected.join('/') === last) return;
      last = selected.join('/');
      const [tema,area] = selected;
      send('experiencia_consulta',area ? {tema,area} : {tema});
    });
    watch.observe(cv,{subtree:true,attributes:true,attributeFilter:['hidden','aria-pressed']});
  }
  function bindDiagram(doc, model) {
    clicks(doc, el => {
      const format = el.closest('#export-menu [data-format]')?.dataset.format;
      if (['png','jpeg','webp','svg','svg-light','svg-dark','webm'].includes(format)) {
        send('arquitectura_exportar_clic',{modelo:model,formato:format});
      }
      const view = el.closest('#node-view [data-mode]');
      if (view && view.getAttribute('aria-pressed') !== 'true' && ['cards','icons'].includes(view.dataset.mode)) {
        send('arquitectura_estilo',{modelo:model,vista:view.dataset.mode});
      }
    });
  }
  function catalog() {
    sections({inicio:'inicio',catalogo:'catalogo',flujos:'arquitecturas'});
    clicks(document, el => {
      if (el.closest('#contact-open')) send('contacto_abrir');
      const anchor = el.closest('a[href]');
      if (!anchor || anchor.host !== host) return;
      const key = anchor.pathname.slice(1).replace(/\.html$/, '');
      const dashboard = key === 'panel' ? panel(new URL(anchor.href)) : dashboards.has(key) ? key : null;
      if (dashboard) send('dashboard_seleccionado',{dashboard});
    });
    const frame = document.getElementById('archframe');
    if (!frame) return;
    let active, visible = false, last, timer;
    function report() {
      if (document.hidden || !visible || !active || last === active) return;
      last = active;
      send('arquitectura_vista',{modelo:active});
    }
    // Cuenta la arquitectura cuando se muestra, nunca al precargar el iframe.
    function update() { clearTimeout(timer); timer = setTimeout(report,350); }
    const bound = new WeakSet();
    function loaded() {
      const doc = frame.contentDocument;
      if (!doc || doc.readyState !== 'complete' || bound.has(doc)) return;
      const id = diagram(doc.location.pathname);
      if (!id) return;
      bound.add(doc);
      active = id;
      bindDiagram(doc,id);
      update();
    }
    frame.addEventListener('load',loaded);
    loaded();
    if (window.IntersectionObserver) {
      new IntersectionObserver(([entry]) => {
        visible = entry.intersectionRatio >= .35;
        update();
      },{threshold:[0,.35]}).observe(frame);
    } else { visible = true; update(); }
    document.addEventListener('visibilitychange',update);
  }
  function dba() {
    const motors = new Map(['Oracle','PostgreSQL','MariaDB','MySQL','MongoDB','SQL Server'].map(v => [v.toUpperCase(), v]));
    const modules = new Map([['Inventario','inventario'],['Monitoreo','monitoreo'],['Upgrades','upgrades'],
      ['Upgrades & Parches','upgrades'],['Reportes','reportes'],['Administrador','administrador'],
      ['Alertas','alertas'],['Configuración','configuracion'],['Ayuda','ayuda']]);
    clicks(document, el => {
      const icon = el.closest('div.group.cursor-pointer')?.querySelector('img[alt]');
      const button = el.closest('button');
      const label = button?.textContent.trim() || '';
      const motor = motors.get(icon?.alt) || (button?.closest('aside') && motors.get(label.toUpperCase()));
      if (motor) send('dba_motor',{motor});
      else if (label.startsWith('Entrar como visitante')) send('dba_entrada_visitante');
      else if (modules.has(label)) send('dba_modulo_clic',{modulo:modules.get(label)});
    });
  }
  function hashNavigation(routes, name) {
    let previous;
    function read() {
      const key = location.hash.slice(1).split('?')[0].replace(/^\//,'');
      const selected = routes.find(x => x === key);
      if (selected && previous !== selected) send(name,{seccion:selected});
      previous = selected;
    }
    window.addEventListener('hashchange',read);
    window.addEventListener('popstate',read);
    // Los enlaces del portafolio también pueden navegar mediante history.pushState.
    if (window.navigation) window.navigation.addEventListener('currententrychange',read);
    else {
      new MutationObserver(read).observe(document.body,{childList:true,subtree:true});
    }
    read();
  }
  function portfolio() {
    hashNavigation(['courses','repo','explore','explorar','documentacion','monitor','jn','otros',
      'explorar/data-warehousing','explorar/microservices-data','dashboard/progress','dashboard/time',
      'dashboard/streak','dashboard/engines','dashboard/sql-optimization','dashboard/high-availability',
      'dashboard/nosql-modeling','dashboard/kernel-sync',
      ...['sql-server','oracle','mongodb','postgres','mariadb','aurora','snowflake','databricks','mysql',
         'ibm-db2','azure-sql','google-cloud-sql','sqlite'].map(x=>'explore/'+x),
      ...['distributed-systems','postgres-internals','kernel-security','embedded-systems'].map(x=>'courses/'+x)
    ],'portafolio_consulta');
    const names = ['Distributed Systems Architecture','PostgreSQL Internals','Kernel Security Auditing',
      'Embedded System Design','Big Data Engineering','Kubernetes in Production'];
    clicks(document,el => {
      const btn = el.closest('main button');
      if (!btn || btn.textContent.trim().toLowerCase() !== 'details') return;
      const title = btn.parentElement?.parentElement?.querySelector('h3')?.textContent.trim();
      if (names.includes(title)) send('curso_detalles_clic',{curso:title});
    });
  }
  function design() {
    const categories = ['closets','cocinas','muebles','puertas','interiores','entretenimiento','muros',
      'plafones','pisos','iluminacion','comercial','banos','dormitorios','salas'];
    hashNavigation(['portafolio','materiales','colecciones','studio','proceso','cotizar',
      ...categories.map(x=>'servicio/'+x)],'design_consulta');
    clicks(document,el => {
      const tile = el.closest('button[data-bank-service],button[data-detail]');
      const type = tile?.dataset.bankService || tile?.dataset.detail?.split('|')[0];
      if (categories.includes(type)) send('design_ver_proyecto',{categoria:type});
    });
  }
  if (page === 'inicio') portal();
  else if (page === 'dashboards.html') catalog();
  else if (page === 'dba.html') dba();
  else if (page === 'portafolio.html') portfolio();
  else if (page === 'J-Desaing/') design();
  else if (diagram(page)) {
    send('arquitectura_vista',{modelo:diagram(page)});
    bindDiagram(document,diagram(page));
  } else if (dashboards.has(slug)) send('dashboard_abierto',{dashboard:slug});
  else if (page === 'panel.html') send('dashboard_abierto',{dashboard:panel(new URL(location.href)) || 'RESUMEN'});
})();
