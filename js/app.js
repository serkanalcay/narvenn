/**
 * NARVENN — site controller: i18n (TR / EN / DE), navigation, animations.
 */
(() => {
  const I18N = {
    tr: {
      'meta.title': 'Narvenn — Oyun & Yazılım Stüdyosu',
      'meta.desc': 'Narvenn; iOS ve Android için mobil oyunlar ve yazılım ürünleri geliştiren bağımsız bir stüdyo.',
      'nav.studio': 'Stüdyo', 'nav.games': 'Oyunlar', 'nav.projects': 'Projeler', 'nav.process': 'Yaklaşım', 'nav.contact': 'İletişim',
      'hero.eyebrow': 'Oyun & Yazılım Stüdyosu',
      'hero.title': 'Oynanmak için<br><span class="gold">tasarlanmış dünyalar.</span>',
      'hero.lead': "Narvenn; mobil oyunlar ve yazılım ürünleri geliştiren bağımsız bir stüdyo. Fikri hızla prototipe, prototipi App Store ve Google Play'de yayına taşıyoruz.",
      'hero.cta1': 'Oyunlarımız', 'hero.cta2': 'İletişime geçin',
      'studio.kicker': 'Stüdyo',
      'studio.title': 'Küçük ekip. Hızlı üretim.<br><span class="gold">Yüksek kalite.</span>',
      'studio.lead': 'Her projede aynı hedef: kolay öğrenilen, bırakması zor ve her cihazda akıcı çalışan deneyimler.',
      'studio.c1t': 'Mobil Oyunlar', 'studio.c1d': 'iOS ve Android için kısa oturumlu, anında anlaşılan ve tekrar tekrar oynanan oyunlar.',
      'studio.c2t': 'Unreal Engine 5', 'studio.c2d': 'Gerçek zamanlı 3D, sinematik sahneler ve güçlü görsel kalite için sertifikalı Unreal Engine uzmanlığı.',
      'studio.c3t': 'Yazılım & Uygulamalar', 'studio.c3d': 'Web, araçlar ve platformlar: fikirden çalışan ürüne kadar uçtan uca yazılım geliştirme.',
      'games.kicker': 'Oyunlar',
      'games.title': 'Cebinizdeki <span class="gold">oyun alanı.</span>',
      'games.fmDesc': 'Forklift sürüşü ve yük taşıma üzerine kurulu, hassasiyet ve zamanlamayı ödüllendiren mobil oyunumuz.',
      'games.privacy': 'Gizlilik Politikası',
      'games.nextT': 'Sıradaki oyun yolda', 'games.nextD': 'Yeni oyunlarımız düzenli olarak yayına giriyor. Takipte kalın.',
      'projects.kicker': 'Yazılım Projesi', 'projects.sub': 'Araç & Sürücü Transfer Sistemi',
      'projects.desc': 'Araç ve sürücü transferlerinin planlanmasını, takibini ve rotalanmasını tek bir dijital platformda toplayan yazılım projemiz.',
      'projects.l1': 'Transfer planlama', 'projects.l2': 'Canlı takip', 'projects.l3': 'Akıllı rotalama',
      'process.kicker': 'Yaklaşım',
      'process.title': 'Fikirden mağazaya <span class="gold">dört adım.</span>',
      'process.s1t': 'Fikir', 'process.s1d': 'Tek cümleyle anlatılabilen, güçlü bir oyun döngüsü.',
      'process.s2t': 'Prototip', 'process.s2d': 'Hızlı üretim, erken oynanabilir sürüm.',
      'process.s3t': 'Test', 'process.s3d': 'Gerçek cihazlarda denenen, ince ayarı yapılmış oynanış.',
      'process.s4t': 'Yayın', 'process.s4d': "App Store ve Google Play'de oyuncularla buluşma.",
      'contact.kicker': 'İletişim',
      'contact.title': 'Birlikte bir şeyler <span class="gold">üretelim.</span>',
      'contact.lead': 'İş birlikleri, yayıncılık ve tüm sorularınız için bize yazın.',
      'contact.cta': 'E-posta gönder',
      'footer.privacy': 'Forklift Master Gizlilik', 'footer.rights': 'Tüm hakları saklıdır.'
    },
    en: {
      'meta.title': 'Narvenn — Game & Software Studio',
      'meta.desc': 'Narvenn is an independent studio building mobile games and software products for iOS and Android.',
      'nav.studio': 'Studio', 'nav.games': 'Games', 'nav.projects': 'Projects', 'nav.process': 'Approach', 'nav.contact': 'Contact',
      'hero.eyebrow': 'Game & Software Studio',
      'hero.title': 'Worlds built<br><span class="gold">to be played.</span>',
      'hero.lead': 'Narvenn is an independent studio building mobile games and software products. We take ideas to prototype fast — and prototypes all the way to the App Store and Google Play.',
      'hero.cta1': 'Our games', 'hero.cta2': 'Get in touch',
      'studio.kicker': 'Studio',
      'studio.title': 'Small team. Fast shipping.<br><span class="gold">High quality.</span>',
      'studio.lead': 'Every project shares one goal: experiences that are easy to learn, hard to put down and smooth on every device.',
      'studio.c1t': 'Mobile Games', 'studio.c1d': 'Short-session games for iOS and Android that click instantly and keep players coming back.',
      'studio.c2t': 'Unreal Engine 5', 'studio.c2d': 'Certified Unreal Engine expertise for real-time 3D, cinematic scenes and striking visual quality.',
      'studio.c3t': 'Software & Apps', 'studio.c3d': 'Web, tools and platforms: end-to-end software development from idea to working product.',
      'games.kicker': 'Games',
      'games.title': 'A playground <span class="gold">in your pocket.</span>',
      'games.fmDesc': 'Our mobile game about driving forklifts and moving loads — built to reward precision and timing.',
      'games.privacy': 'Privacy Policy',
      'games.nextT': 'The next game is on its way', 'games.nextD': 'We release new games regularly. Stay tuned.',
      'projects.kicker': 'Software Project', 'projects.sub': 'Vehicle & Driver Transfer System',
      'projects.desc': 'Our software project that brings planning, tracking and routing of vehicle and driver transfers together on a single digital platform.',
      'projects.l1': 'Transfer planning', 'projects.l2': 'Live tracking', 'projects.l3': 'Smart routing',
      'process.kicker': 'Approach',
      'process.title': 'From idea to store <span class="gold">in four steps.</span>',
      'process.s1t': 'Idea', 'process.s1d': 'A strong core loop you can explain in one sentence.',
      'process.s2t': 'Prototype', 'process.s2d': 'Rapid production and an early playable build.',
      'process.s3t': 'Test', 'process.s3d': 'Gameplay tried on real devices and finely tuned.',
      'process.s4t': 'Launch', 'process.s4d': 'Meeting players on the App Store and Google Play.',
      'contact.kicker': 'Contact',
      'contact.title': "Let's build something <span class=\"gold\">together.</span>",
      'contact.lead': 'Write to us about partnerships, publishing or any question you have.',
      'contact.cta': 'Send an email',
      'footer.privacy': 'Forklift Master Privacy', 'footer.rights': 'All rights reserved.'
    },
    de: {
      'meta.title': 'Narvenn — Game- & Software-Studio',
      'meta.desc': 'Narvenn ist ein unabhängiges Studio, das Mobile Games und Softwareprodukte für iOS und Android entwickelt.',
      'nav.studio': 'Studio', 'nav.games': 'Spiele', 'nav.projects': 'Projekte', 'nav.process': 'Ansatz', 'nav.contact': 'Kontakt',
      'hero.eyebrow': 'Game- & Software-Studio',
      'hero.title': 'Welten, gemacht<br><span class="gold">zum Spielen.</span>',
      'hero.lead': 'Narvenn ist ein unabhängiges Studio für Mobile Games und Softwareprodukte. Wir bringen Ideen schnell zum Prototyp – und Prototypen bis in den App Store und Google Play.',
      'hero.cta1': 'Unsere Spiele', 'hero.cta2': 'Kontakt aufnehmen',
      'studio.kicker': 'Studio',
      'studio.title': 'Kleines Team. Schnelle Releases.<br><span class="gold">Hohe Qualität.</span>',
      'studio.lead': 'Jedes Projekt verfolgt ein Ziel: Erlebnisse, die leicht zu lernen, schwer wegzulegen und auf jedem Gerät flüssig sind.',
      'studio.c1t': 'Mobile Games', 'studio.c1d': 'Spiele mit kurzen Sessions für iOS und Android – sofort verständlich und mit hohem Wiederspielwert.',
      'studio.c2t': 'Unreal Engine 5', 'studio.c2d': 'Zertifizierte Unreal-Engine-Expertise für Echtzeit-3D, cineastische Szenen und starke Optik.',
      'studio.c3t': 'Software & Apps', 'studio.c3d': 'Web, Tools und Plattformen: Softwareentwicklung von der Idee bis zum fertigen Produkt.',
      'games.kicker': 'Spiele',
      'games.title': 'Ein Spielplatz <span class="gold">für die Hosentasche.</span>',
      'games.fmDesc': 'Unser Mobile Game rund ums Gabelstaplerfahren und Lastentransport – es belohnt Präzision und Timing.',
      'games.privacy': 'Datenschutzerklärung',
      'games.nextT': 'Das nächste Spiel ist unterwegs', 'games.nextD': 'Wir veröffentlichen regelmäßig neue Spiele. Bleiben Sie dran.',
      'projects.kicker': 'Softwareprojekt', 'projects.sub': 'Fahrzeug- & Fahrer-Transfersystem',
      'projects.desc': 'Unser Softwareprojekt, das Planung, Verfolgung und Routing von Fahrzeug- und Fahrertransfers auf einer digitalen Plattform vereint.',
      'projects.l1': 'Transferplanung', 'projects.l2': 'Live-Tracking', 'projects.l3': 'Intelligentes Routing',
      'process.kicker': 'Ansatz',
      'process.title': 'Von der Idee in den Store <span class="gold">in vier Schritten.</span>',
      'process.s1t': 'Idee', 'process.s1d': 'Ein starker Gameplay-Loop, in einem Satz erklärt.',
      'process.s2t': 'Prototyp', 'process.s2d': 'Schnelle Produktion, früh spielbare Version.',
      'process.s3t': 'Test', 'process.s3d': 'Auf echten Geräten getestet und fein abgestimmt.',
      'process.s4t': 'Release', 'process.s4d': 'Ab in den App Store und zu Google Play.',
      'contact.kicker': 'Kontakt',
      'contact.title': 'Lassen Sie uns gemeinsam <span class="gold">etwas erschaffen.</span>',
      'contact.lead': 'Schreiben Sie uns zu Kooperationen, Publishing oder allen anderen Fragen.',
      'contact.cta': 'E-Mail senden',
      'footer.privacy': 'Forklift Master Datenschutz', 'footer.rights': 'Alle Rechte vorbehalten.'
    }
  };
  const LANGS = Object.keys(I18N);

  function store(key, val) { try { val === undefined ? 0 : localStorage.setItem(key, val); return localStorage.getItem(key); } catch (e) { return null; } }

  function detectLang() {
    const q = new URLSearchParams(location.search).get('lang');
    if (q && LANGS.includes(q)) return q;
    const saved = store('narvenn-lang');
    if (saved && LANGS.includes(saved)) return saved;
    const nav = (navigator.languages || [navigator.language || 'tr']).map(l => l.slice(0, 2).toLowerCase());
    for (const l of nav) if (LANGS.includes(l)) return l;
    return 'en';
  }

  const pill = document.querySelector('.lang-pill');
  const buttons = [...document.querySelectorAll('.lang button')];

  function apply(lang, animate) {
    const dict = I18N[lang];
    const run = () => {
      document.querySelectorAll('[data-i18n]').forEach(el => { const v = dict[el.dataset.i18n]; if (v) el.textContent = v; });
      document.querySelectorAll('[data-i18n-html]').forEach(el => { const v = dict[el.dataset.i18nHtml]; if (v) el.innerHTML = v; });
      document.documentElement.lang = lang;
      document.title = dict['meta.title'];
      const md = document.querySelector('meta[name="description"]'); if (md) md.content = dict['meta.desc'];
      document.body.classList.remove('switching');
    };
    buttons.forEach((b, i) => {
      const on = b.dataset.lang === lang;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', on);
      if (on && pill) pill.style.transform = `translateX(${i * 40}px)`;
    });
    if (animate) { document.body.classList.add('switching'); setTimeout(run, 220); } else run();
  }

  buttons.forEach(b => b.addEventListener('click', () => {
    const lang = b.dataset.lang;
    store('narvenn-lang', lang);
    const url = new URL(location.href); url.searchParams.set('lang', lang); history.replaceState(null, '', url);
    apply(lang, true);
  }));
  apply(detectLang(), false);

  // Year
  const y = document.getElementById('year'); if (y) y.textContent = new Date().getFullYear();

  // Nav: scrolled state, mobile menu, active link
  const nav = document.getElementById('nav');
  const burger = document.getElementById('burger');
  const links = document.getElementById('navLinks');
  const onScroll = () => nav.classList.toggle('scrolled', scrollY > 30);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  const closeMenu = () => { links.classList.remove('open'); nav.classList.remove('menu-open'); burger.setAttribute('aria-expanded', 'false'); };
  burger.addEventListener('click', () => {
    const open = !links.classList.contains('open');
    links.classList.toggle('open', open); nav.classList.toggle('menu-open', open); burger.setAttribute('aria-expanded', String(open));
  });
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));

  const sections = [...document.querySelectorAll('main section[id]')];
  const navMap = new Map([...links.querySelectorAll('a')].map(a => [a.getAttribute('href').slice(1), a]));
  const spy = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { navMap.forEach(a => a.classList.remove('active')); const a = navMap.get(e.target.id); if (a) a.classList.add('active'); }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach(s => spy.observe(s));

  // Reveal on scroll
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  // Pointer effects (desktop only)
  if (matchMedia('(hover: hover) and (pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const glow = document.querySelector('.cursor-glow');
    addEventListener('pointermove', e => { glow.style.transform = `translate(${e.clientX - 260}px, ${e.clientY - 260}px)`; }, { passive: true });

    document.querySelectorAll('.tilt').forEach(card => {
      card.addEventListener('pointermove', e => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width, yy = (e.clientY - r.top) / r.height;
        card.style.setProperty('--mx', `${x * 100}%`); card.style.setProperty('--my', `${yy * 100}%`);
        card.style.transform = `perspective(900px) rotateX(${(0.5 - yy) * 6}deg) rotateY(${(x - 0.5) * 6}deg) translateY(-4px)`;
      });
      card.addEventListener('pointerleave', () => { card.style.transform = ''; });
    });
  }
})();
