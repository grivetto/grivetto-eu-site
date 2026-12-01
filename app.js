/* grivetto.eu — comportamenti: tema, lingua, menu, reveal, flotta live */
(() => {
  'use strict';

  const root = document.documentElement;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  /* ----------------------------------------------------------- tema */
  const storedTheme = localStorage.getItem('gv-theme');
  const sysDark = matchMedia('(prefers-color-scheme: dark)').matches;
  const setTheme = (t) => {
    root.dataset.theme = t;
    $('#theme').setAttribute('aria-pressed', String(t === 'dark'));
    localStorage.setItem('gv-theme', t);
  };
  setTheme(storedTheme || (sysDark ? 'dark' : 'light'));
  $('#theme').addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));

  /* ----------------------------------------------------------- header */
  const head = $('.site-head');
  const onScroll = () => {
    if (scrollY > 8) head.setAttribute('data-stuck', '');
    else head.removeAttribute('data-stuck');
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const nav = $('#nav');
  const menu = $('#menu');
  menu.addEventListener('click', () => {
    const open = nav.hasAttribute('data-open');
    nav.toggleAttribute('data-open', !open);
    menu.setAttribute('aria-expanded', String(!open));
  });
  $$('#nav a').forEach(a => a.addEventListener('click', () => {
    nav.removeAttribute('data-open');
    menu.setAttribute('aria-expanded', 'false');
  }));

  /* ----------------------------------------------------------- ancoraggi */
  const jump = (target) => {
    const el = document.querySelector(target);
    if (el) el.scrollIntoView({ block: 'start' });
  };
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href');
    if (!id || id === '#') return;
    const el = document.querySelector(id);
    if (!el) return;
    e.preventDefault();
    history.pushState(null, '', id);
    jump(id);
  });
  if (location.hash) setTimeout(() => jump(location.hash), 120);

  /* ----------------------------------------------------------- progetti */
  const more = $('#more');
  const moreBox = $('#more-projects');
  more?.addEventListener('click', () => {
    const open = !moreBox.hidden;
    moreBox.hidden = open;
    more.setAttribute('aria-expanded', String(!open));
    more.textContent = open ? dict[lang]['work.more'] : dict[lang]['work.less'];
    if (!open) moreBox.scrollIntoView({ block: 'nearest' });
  });

  /* ----------------------------------------------------------- reveal */
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px' });
  $$('[data-reveal]').forEach(el => io.observe(el));
  setTimeout(() => $$('[data-reveal]:not(.in)').forEach(el => {
    if (el.getBoundingClientRect().top < innerHeight) el.classList.add('in');
  }), 2500);

  /* ----------------------------------------------------------- lingua */
  const dict = {
    it: {
      'skip': 'Vai al contenuto',
      'nav.work': 'Lavoro', 'nav.fleet': 'Flotta', 'nav.services': 'Servizi', 'nav.profile': 'Profilo',
      'hero.kicker': 'Torino · dal 1993 · disponibile per collaborazioni',
      'hero.h1': "Trentatré anni dentro i sistemi.<br>La stessa cura <em>sull'interfaccia</em>.",
      'hero.sub': 'Senior IT Specialist e Full-Stack Architect. Amministrazione Linux/Unix, automazione e resilienza digitale — e frontend React che reggono il carico, non solo la demo.',
      'hero.cta1': 'Parliamo', 'hero.cta2': 'Vedi i lavori',
      'f.base': 'Base', 'f.since': 'Attivo dal', 'f.focus': 'Focus', 'f.status': 'Stato', 'f.status.v': 'Disponibile', 'f.mail': 'Email', 'f.tel': 'Telefono',
      'work.h2': 'Lavoro selezionato',
      'work.intro': 'Produzione, non mockup: prenotazioni, cataloghi, portali e archivi. Ogni progetto è online e raggiungibile.',
      'work.more': 'Mostra tutti i 21 progetti', 'work.less': 'Chiudi archivio', 'work.count': '8 in evidenza · 13 in archivio',
      'fleet.h2': 'Denaro<br><em>flotta algoritmica</em>',
      'fleet.p1': 'Sistema di trading algoritmico multi-exchange su <strong>Binance, Kraken e OKX</strong>: grid e DCA adattivi, difesa dai dump, orchestrazione senza presidio su nodi distribuiti.',
      'fleet.p2': 'Quattro macchine, watchdog separati, telemetria esposta in sola lettura. La parte noiosa — aggiornamenti, riavvii, stato dei servizi — è quella che tiene in piedi tutto il resto.',
      'fleet.cta1': 'Dashboard live', 'fleet.cta2': 'Codice',
      'svc.h2': 'Servizi', 'svc.intro': 'Consulenza diretta, senza catene di fornitori. Su Torino e da remoto.',
      'svc.1.h': 'Amministrazione Linux/Unix',
      'svc.1.p': 'RedHat, CentOS, Debian, Ubuntu. Cluster ad alta disponibilità, hardening, tuning delle prestazioni, gestione di ambienti che non possono fermarsi.',
      'svc.2.h': 'Infrastrutture scalabili',
      'svc.2.p': 'Progettazione e gestione di sistemi distribuiti: automazione, ridondanza, monitoraggio e ottimizzazione proattiva delle risorse.',
      'svc.3.h': 'Full-stack web',
      'svc.3.p': "Applicazioni React e Vite, CSS avanzato, accessibilità e performance misurate. Il frontend che sta sopra a un'infrastruttura fatta bene.",
      'svc.4.h': 'Sicurezza infrastrutturale',
      'svc.4.p': "Audit di rete, firewall (Check Point, iptables), VPN, IDS/IPS. Riduzione della superficie d'attacco prima che diventi un incidente.",
      'pr.h2': 'Profilo', 'pr.intro': 'Trentatré anni di mestiere, la curiosità di chi ha iniziato ieri.',
      'pr.quote': "L'architettura IT non è costruire sistemi: è ingegnerizzare ecosistemi che <em>reggono il tempo</em>.",
      'pr.quote.by': 'Filosofia di lavoro',
      'pr.p1': "Attivo nel mondo IT dal 1993: ho attraversato l'intera evoluzione del digitale, dalle prime connessioni italiane alle frontiere cloud-native. La costante è la curiosità, e la disciplina di chi studia ogni giorno.",
      'pr.p2': "Costruisco ambienti resilienti con <strong>amministrazione Linux/Unix</strong> e <strong>orchestrazione automatizzata</strong>. L'obiettivo è sempre lo stesso: far convivere ingegneria dei sistemi e frontend moderno, senza che l'innovazione scavi sotto le fondamenta.",
      'pr.p3': "Torino, on-site e da remoto. Lavoro con aziende e professionisti che hanno bisogno di qualcuno capace di tenere insieme il server e l'interfaccia, il backup e la call con il cliente.",
      'pr.p4': "Nel tempo libero archivio la preistoria di Internet italiana: CRS4, Video On Line, i primi siti. Serve a ricordare da dove arriva tutto questo.",
      'pr.t1': 'Prime reti e primi server. <b>Inizio del mestiere.</b>',
      'pr.t2': 'Sistemistica critica, cluster e sicurezza per ambienti <b>H24</b>.',
      'pr.t3': 'Automazione e orchestrazione: <b>far fare alla macchina</b> ciò che è ripetibile.',
      'pr.t4': 'Infrastrutture distribuite, AI applicata e <b>frontend che dura</b>.',
      'pr.q1': '«Una figura versatile, che colma il divario tra conoscenza profonda dell\'infrastruttura e sviluppo moderno. Un valore concreto su qualsiasi progetto.»',
      'pr.q1.by': 'Senior Software Architect',
      'pr.q2': '«Capacità fuori dal comune di adattarsi alle nuove tecnologie mantenendo i più alti standard di affidabilità dei sistemi.»',
      'pr.q2.by': 'IT Infrastructure Manager',
      'ct.kicker': 'Contatti',
      'ct.h2': 'Un sistema da mettere in piedi, o <em>da raddrizzare</em>.',
      'ct.p': 'Scrivimi cosa serve e con che tempi. Rispondo entro un giorno lavorativo, preventivo prima di iniziare.',
      'ct.mail': 'Email', 'ct.tel': 'Telefono', 'ct.cta': 'Scrivi una mail', 'ct.help': 'Help desk',
      'ft.addr': 'Via Nicola Fabrizi 76 int. 40 — 10145 Torino',
      'p.drpaws': 'Clinica veterinaria: prenotazioni, gestione pazienti e agenda.',
      'p.bike': 'Showroom digitale e catalogo della gamma corse 2026.',
      'p.essenza': 'Salone: esperienza di prenotazione e presentazione del servizio.',
      'p.soms': 'Archivio storico e portale della società operaia, dal 1888.',
      'p.lab': 'Cabina di comando e telemetria live della flotta Denaro.',
      'p.meccanico': 'Diagnosi predittiva assistita per officine.',
      'p.autoscuola': 'Quiz patente e percorso didattico online.',
      'p.manuela': 'Sito professionale in produzione, curato nel dettaglio.',
      'p.risto': 'Assistente AI per i flussi di sala e cucina.',
      'p.agency': 'Studio generativo per il workflow di agenzia.',
      'p.vet': 'Triage assistito e consulto per animali domestici.',
      'p.canarie': 'Guida intelligente e itinerari per le Canarie.',
      'p.viaggi': 'Pianificatore di viaggi e rotte intelligenti.',
      'p.illumina': 'Progettazione e simulazione di luce architetturale.',
      'p.omni': 'Landing omnichannel su Google Cloud Run.',
      'p.risto2': 'Menu digitale, prenotazioni e racconto del locale.',
      'p.thay': 'Street food thailandese: vetrina e identità visiva.',
      'p.estetica': 'Centro benessere: servizi, listino e contatti.',
      'p.ballerina': 'Portfolio di danza classica e spettacolo.',
      'p.nena': 'Spazio visivo e branding su misura.',
      'p.guida': 'Mappa interattiva e punti di interesse locali.'
    },
    en: {
      'skip': 'Skip to content',
      'nav.work': 'Work', 'nav.fleet': 'Fleet', 'nav.services': 'Services', 'nav.profile': 'Profile',
      'hero.kicker': 'Turin · since 1993 · open to work',
      'hero.h1': "Thirty-three years inside systems.<br>The same care on the <em>interface</em>.",
      'hero.sub': 'Senior IT Specialist and Full-Stack Architect. Linux/Unix administration, automation and digital resilience — plus React frontends that hold up under load, not just in a demo.',
      'hero.cta1': 'Get in touch', 'hero.cta2': 'See the work',
      'f.base': 'Based in', 'f.since': 'Active since', 'f.focus': 'Focus', 'f.status': 'Status', 'f.status.v': 'Available', 'f.mail': 'Email', 'f.tel': 'Phone',
      'work.h2': 'Selected work',
      'work.intro': 'Production work, not mockups: bookings, catalogues, portals and archives. Every project is live and reachable.',
      'work.more': 'Show all 21 projects', 'work.less': 'Close archive', 'work.count': '8 featured · 13 archived',
      'fleet.h2': 'Denaro<br><em>algorithmic fleet</em>',
      'fleet.p1': 'Multi-exchange algorithmic trading system on <strong>Binance, Kraken and OKX</strong>: adaptive grid and DCA, dump defence, unattended orchestration across distributed nodes.',
      'fleet.p2': 'Four machines, separate watchdogs, read-only telemetry. The boring part — upgrades, restarts, service state — is the part that holds everything else up.',
      'fleet.cta1': 'Live dashboard', 'fleet.cta2': 'Source',
      'svc.h2': 'Services', 'svc.intro': 'Direct consulting, no supplier chains. Turin and remote.',
      'svc.1.h': 'Linux/Unix administration',
      'svc.1.p': 'RedHat, CentOS, Debian, Ubuntu. High-availability clusters, hardening, performance tuning, and environments that cannot afford to stop.',
      'svc.2.h': 'Scalable infrastructure',
      'svc.2.p': 'Design and operation of distributed systems: automation, redundancy, monitoring and proactive resource optimisation.',
      'svc.3.h': 'Full-stack web',
      'svc.3.p': 'React and Vite applications, advanced CSS, accessibility and measured performance. The frontend that sits on top of well-built infrastructure.',
      'svc.4.h': 'Infrastructure security',
      'svc.4.p': 'Network audits, firewalls (Check Point, iptables), VPNs, IDS/IPS. Shrinking the attack surface before it becomes an incident.',
      'pr.h2': 'Profile', 'pr.intro': 'Thirty-three years of craft, with the curiosity of someone who started yesterday.',
      'pr.quote': 'IT architecture is not about building systems: it is about engineering ecosystems that <em>outlast the weather</em>.',
      'pr.quote.by': 'Working philosophy',
      'pr.p1': "Active in IT since 1993: I have lived through the whole digital evolution, from the first Italian connections to today's cloud-native edge. The constant is curiosity, and the discipline of studying every day.",
      'pr.p2': 'I build resilient environments through <strong>Linux/Unix administration</strong> and <strong>automated orchestration</strong>. The goal never changes: make systems engineering and modern frontend coexist without innovation digging out the foundations.',
      'pr.p3': 'Based in Turin, on-site and remote. I work with companies and professionals who need someone able to hold the server and the interface together, the backup and the client call.',
      'pr.p4': 'In my spare time I archive the prehistory of the Italian Internet: CRS4, Video On Line, the first websites. It is a reminder of where all of this came from.',
      'pr.t1': 'First networks and first servers. <b>The trade begins.</b>',
      'pr.t2': 'Critical systems work, clustering and security for <b>24/7</b> environments.',
      'pr.t3': 'Automation and orchestration: <b>let the machine do</b> what repeats.',
      'pr.t4': 'Distributed infrastructure, applied AI and <b>frontends built to last</b>.',
      'pr.q1': '“A versatile professional who bridges deep infrastructure knowledge and modern development. A real asset on any project.”',
      'pr.q1.by': 'Senior Software Architect',
      'pr.q2': '“Exceptional ability to adapt to new technologies while keeping the highest standards of system reliability.”',
      'pr.q2.by': 'IT Infrastructure Manager',
      'ct.kicker': 'Contact',
      'ct.h2': 'A system to stand up, or <em>to straighten out</em>.',
      'ct.p': 'Write and tell me what is needed and by when. I reply within one working day, quote before starting.',
      'ct.mail': 'Email', 'ct.tel': 'Phone', 'ct.cta': 'Send an email', 'ct.help': 'Help desk',
      'ft.addr': 'Via Nicola Fabrizi 76 int. 40 — 10145 Turin, Italy',
      'p.drpaws': 'Veterinary clinic: bookings, patient records and scheduling.',
      'p.bike': 'Digital showroom and 2026 race range catalogue.',
      'p.essenza': 'Salon: booking experience and service presentation.',
      'p.soms': 'Historical archive and portal of the workers’ society, since 1888.',
      'p.lab': 'Command deck and live telemetry for the Denaro fleet.',
      'p.meccanico': 'Assisted predictive diagnostics for workshops.',
      'p.autoscuola': 'Driving-licence quizzes and online learning path.',
      'p.manuela': 'Production professional website, carefully built.',
      'p.risto': 'AI assistant for front-of-house and kitchen flows.',
      'p.agency': 'Generative studio for agency workflow.',
      'p.vet': 'Assisted triage and consultation for pets.',
      'p.canarie': 'Smart guide and itineraries for the Canary Islands.',
      'p.viaggi': 'Trip planner and smart routing.',
      'p.illumina': 'Architectural lighting design and simulation.',
      'p.omni': 'Omnichannel landing on Google Cloud Run.',
      'p.risto2': 'Digital menu, bookings and restaurant storytelling.',
      'p.thay': 'Thai street food: showcase and visual identity.',
      'p.estetica': 'Wellness centre: services, price list and contact.',
      'p.ballerina': 'Classical dance and performance portfolio.',
      'p.nena': 'Creative visual space and tailored branding.',
      'p.guida': 'Interactive map and local points of interest.'
    }
  };

  const meta = {
    it: {
      title: 'Sergio Grivetto — Infrastrutture, sistemi, frontend | Torino',
      desc: 'Senior IT Specialist e Full-Stack Architect a Torino. Amministrazione Linux/Unix, automazione, resilienza digitale e interfacce React. Attivo dal 1993.'
    },
    en: {
      title: 'Sergio Grivetto — Infrastructure, systems, frontend | Turin',
      desc: 'Senior IT Specialist and Full-Stack Architect in Turin. Linux/Unix administration, automation, digital resilience and React interfaces. Active since 1993.'
    }
  };

  let lang = localStorage.getItem('gv-lang') || 'it';
  if (!dict[lang]) lang = 'it';

  const applyLang = (l) => {
    lang = l;
    root.lang = l;
    localStorage.setItem('gv-lang', l);
    const t = dict[l];
    $$('[data-i18n]').forEach(el => { const v = t[el.dataset.i18n]; if (v != null) el.textContent = v; });
    $$('[data-i18n-html]').forEach(el => { const v = t[el.dataset.i18nHtml]; if (v != null) el.innerHTML = v; });
    document.title = meta[l].title;
    $('meta[name="description"]').setAttribute('content', meta[l].desc);
    $('#lang').setAttribute('aria-pressed', String(l === 'en'));
    $('#lang').innerHTML = l === 'it' ? '<b>IT</b>/EN' : 'IT/<b>EN</b>';
    const moreBtn = $('#more');
    if (moreBtn) moreBtn.textContent = moreBox.hidden ? t['work.more'] : t['work.less'];
    renderNodes(lastFleet);
  };

  $('#lang').addEventListener('click', () => applyLang(lang === 'it' ? 'en' : 'it'));

  /* ----------------------------------------------------------- flotta live */
  let lastFleet = null;
  const roles = {
    it: { andromeda: 'Regia', mc2: 'Orchestratore', omarchy: 'Nodo operativo', nuvola: 'Nodo esecuzione', marcodg1: 'Difesa dump' },
    en: { andromeda: 'Control', mc2: 'Orchestrator', omarchy: 'Operational node', nuvola: 'Execution node', marcodg1: 'Dump defence' }
  };

  function renderNodes(data) {
    const box = $('#nodes');
    if (!box) return;
    if (!data || !data.nodi) {
      box.innerHTML = '<p class="node"><span class="node__led"></span><span class="node__name">telemetria non raggiungibile</span><span class="node__st">—</span></p>';
      return;
    }
    box.innerHTML = Object.entries(data.nodi).map(([name, n]) => {
      const up = n.ok ? 'up' : 'down';
      const label = up === 'up' ? (lang === 'it' ? 'Online' : 'Online') : (lang === 'it' ? 'Offline' : 'Offline');
      const role = roles[lang][name] || (n.ruolo || '');
      return `<div class="node" data-up="${up}"><span class="node__led"></span><span><span class="node__name">${name}</span> <span class="node__role">· ${role}</span></span><span class="node__st">${label}</span></div>`;
    }).join('');
    const bar = $('#term-body');
    if (bar && data.riepilogo) {
      const r = data.riepilogo;
      bar.innerHTML = `<p class="term__line"><span>nodi su</span><span class="term__ok">${r.su}/${r.attesi}</span></p>` +
        `<p class="term__line"><span>watchdog</span><span class="${r.giu ? 'term__warn' : 'term__ok'}">${r.giu ? r.giu + ' ko' : 'ok'}</span></p>`;
      const ts = new Date((data.generated_at || Date.now() / 1000) * 1000);
      $('#term-ts').textContent = ts.toLocaleTimeString(lang === 'it' ? 'it-IT' : 'en-GB', { hour: '2-digit', minute: '2-digit' });
    }
  }

  fetch('https://agents.grivetto.eu/operai.json', { cache: 'no-store' })
    .then(r => r.ok ? r.json() : Promise.reject(r.status))
    .then(d => { lastFleet = d; renderNodes(d); })
    .catch(() => renderNodes(null));

  applyLang(lang);
})();
