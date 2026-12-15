import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, ArrowUp, Menu, X, Clock, MapPin, Phone, Instagram, Facebook } from 'lucide-react';
import './styles.css';

const img = (file: string) => `https://bills-restrobar.netlify.app/assets/img/${encodeURIComponent(file)}`;

const LINKS = {
  thefork: 'https://www.thefork.pt/restaurante/bill-s-restrobar-r826589',
  instagram: 'https://www.instagram.com/billsrestrobar/',
  facebook: 'https://www.facebook.com/billsrestrobar/?locale=pt_PT',
  phone: 'tel:+351918265869',
  maps: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Bills Restrobar, R. Cónego Rafael Álvares da Costa 26, 4715-288 Braga'),
  mapEmbed: 'https://www.google.com/maps?output=embed&q=' + encodeURIComponent('R. Cónego Rafael Álvares da Costa 26, 4715-288 Braga'),
};
const ADDRESS = ['R. Cónego Rafael Álvares da Costa 26', '4715-288 Braga'];
const PHONE = '918 265 869';

// Opening hours, indexed by JS weekday (0 = Sunday). Times in minutes after midnight; 24:00 = 1440.
const m = (t: string) => { const [h, mm] = t.split(':').map(Number); return h * 60 + mm; };
const HOURS: [number, number][][] = [
  [[m('12:30'), m('15:00')], [m('19:00'), m('23:00')]],
  [],
  [[m('19:00'), m('23:00')]],
  [[m('19:00'), m('23:00')]],
  [[m('19:00'), m('23:00')]],
  [[m('12:00'), m('15:00')], [m('19:00'), m('24:00')]],
  [[m('12:30'), m('15:00')], [m('19:00'), m('24:00')]],
];
const fmt = (mins: number) => `${String(Math.floor(mins / 60) % 24).padStart(2, '0')}:${String(mins % 60).padStart(2, '0')}`;

type Lang = 'pt' | 'en';
const T = {
  pt: {
    nav: [['about', 'Sobre'], ['highlights', 'Destaques'], ['testimonials', 'Testemunhos'], ['visit', 'Visite-nos']],
    book: 'Reservar mesa',
    openMenu: 'Abrir menu', closeMenu: 'Fechar menu',
    kicker: 'Restaurante e Bar em Braga',
    heroTitle: ['Boa comida.', 'Noites para repetir.'],
    heroText: 'Um espaço temático e acolhedor, pratos feitos com ingredientes de qualidade e um gin com assinatura da casa. Venha jantar, fique para mais um copo.',
    call: 'Ligar',
    fork: 'Recomendado no TheFork',
    values: ['Ambiente temático e acolhedor', 'Ingredientes de qualidade', 'Gin exclusivo da casa'],
    aboutKicker: 'Sobre nós',
    aboutTitle: 'A gastronomia é uma arte. Nós servimo-la à mesa.',
    about: [
      'No Bills Restrobar, cada refeição é pensada para se tornar um momento inesquecível. Recebemos cada cliente como se fosse da casa, num ambiente temático onde a comida, a bebida e a companhia têm o mesmo protagonismo.',
      'Trabalhamos com ingredientes de alta qualidade e damos atenção a cada detalhe de cada prato, porque a sua satisfação é o que nos move.',
    ],
    aboutCaption: 'O nosso espaço',
    chefCaption: 'Carne selecionada, preparada com cuidado',
    hlKicker: 'Sugestões da casa',
    hlTitle: 'Os favoritos de quem nos visita.',
    rice: { tag: 'Especialidade da casa', name: 'Arroz Caramelizado', text: 'O nosso famoso arroz caramelizado é uma das especialidades mais pedidas. Ingredientes selecionados e um toque especial do chef, servido com carne no ponto.' },
    gin: { tag: 'Criação exclusiva', name: 'Imperium Gin', text: 'Um gin premium criado pelo fundador do Bills Restrobar. Destilado com botânicos de excelência para uma experiência fresca e única, ideal para começar a noite ou acompanhar os nossos pratos.' },
    seeFork: 'Ver no TheFork',
    revKicker: 'Testemunhos',
    revTitle: 'O que dizem de nós.',
    revMore: 'Ler mais avaliações no TheFork',
    stars: '5 de 5 estrelas',
    visitKicker: 'Faça-nos uma visita',
    visitTitle: 'A sua mesa está à espera.',
    visitText: 'Venha provar os nossos pratos ou reserve já a sua mesa. Para grupos ou ocasiões especiais, ligue-nos.',
    hoursTitle: 'Horário',
    days: ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'],
    closed: 'Encerrado',
    openNow: (until: string) => `Aberto agora · até às ${until}`,
    closedNow: (day: string, at: string) => `Fechado · abre ${day} às ${at}`,
    today: 'hoje', tomorrow: 'amanhã',
    where: 'Morada', directions: 'Como chegar',
    contact: 'Contactos',
    mapTitle: 'Mapa com a localização do Bills Restrobar',
    rights: 'Todos os direitos reservados.',
    top: 'Voltar ao topo',
    newTab: '(abre num novo separador)',
  },
  en: {
    nav: [['about', 'About'], ['highlights', 'Highlights'], ['testimonials', 'Reviews'], ['visit', 'Visit us']],
    book: 'Book a table',
    openMenu: 'Open menu', closeMenu: 'Close menu',
    kicker: 'Restaurant & bar in Braga',
    heroTitle: ['Great food.', 'Nights worth repeating.'],
    heroText: 'A themed, welcoming space, dishes made with quality ingredients and a gin with the house signature. Come for dinner, stay for one more round.',
    call: 'Call us',
    fork: 'Recommended on TheFork',
    values: ['Themed, welcoming atmosphere', 'Quality ingredients', 'Exclusive house gin'],
    aboutKicker: 'About us',
    aboutTitle: 'Food is an art. We serve it at the table.',
    about: [
      'At Bills Restrobar, every meal is meant to become an unforgettable moment. We welcome every guest like one of our own, in a themed setting where the food, the drinks and the company share the spotlight.',
      'We work with high-quality ingredients and pay attention to every detail of every dish, because your satisfaction is what drives us.',
    ],
    aboutCaption: 'Our space',
    chefCaption: 'Selected cuts, prepared with care',
    hlKicker: 'House suggestions',
    hlTitle: 'Our guests’ favourites.',
    rice: { tag: 'House speciality', name: 'Caramelised Rice', text: 'Our famous caramelised rice is one of the most-ordered specialities. Selected ingredients and a special touch from the chef, served with perfectly cooked meat.' },
    gin: { tag: 'Exclusive creation', name: 'Imperium Gin', text: 'A premium gin created by the founder of Bills Restrobar. Distilled with top botanicals for a fresh, unique experience: perfect to start the night or to pair with our dishes.' },
    seeFork: 'See on TheFork',
    revKicker: 'Reviews',
    revTitle: 'What our guests say.',
    revMore: 'Read more reviews on TheFork',
    stars: '5 out of 5 stars',
    visitKicker: 'Come and visit',
    visitTitle: 'Your table is waiting.',
    visitText: 'Come and taste our dishes or book your table now. For groups or special occasions, give us a call.',
    hoursTitle: 'Opening hours',
    days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    closed: 'Closed',
    openNow: (until: string) => `Open now · until ${until}`,
    closedNow: (day: string, at: string) => `Closed · opens ${day} at ${at}`,
    today: 'today', tomorrow: 'tomorrow',
    where: 'Address', directions: 'Get directions',
    contact: 'Contact',
    mapTitle: 'Map showing the location of Bills Restrobar',
    rights: 'All rights reserved.',
    top: 'Back to top',
    newTab: '(opens in a new tab)',
  },
};

const REVIEWS = [
  { name: 'Diana Peixoto', text: 'Comida muito gostosa, atendimento excelente e uma experiência a repetir.' },
  { name: 'Marcos Melo', text: 'Ótimo espaço, ambiente temático e acolhedor.' },
  { name: 'Joana Ramos', text: 'Francesinha incrível, espaço espetacular, tudo gente boa! Continuem.' },
];

/** Current weekday and minutes in Braga, whatever the visitor's own time zone. */
function lisbonNow() {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Lisbon', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
  const get = (type: string) => parts.find(p => p.type === type)?.value ?? '0';
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
  return { day, mins: Number(get('hour')) * 60 + Number(get('minute')) };
}

function useStatus(lang: Lang) {
  const [now, setNow] = useState(lisbonNow);
  useEffect(() => { const id = setInterval(() => setNow(lisbonNow()), 60_000); return () => clearInterval(id); }, []);
  const t = T[lang];
  const current = HOURS[now.day].find(([a, b]) => now.mins >= a && now.mins < b);
  if (current) return { open: true, label: t.openNow(fmt(current[1])), today: now.day };
  for (let offset = 0; offset < 8; offset++) {
    const d = (now.day + offset) % 7;
    const next = HOURS[d].find(([a]) => offset > 0 || a > now.mins);
    if (next) {
      const dayLabel = offset === 0 ? t.today : offset === 1 ? t.tomorrow : t.days[d].toLowerCase();
      return { open: false, label: t.closedNow(dayLabel, fmt(next[0])), today: now.day };
    }
  }
  return { open: false, label: t.closed, today: now.day };
}

function App() {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem('bills-lang');
      if (saved === 'pt' || saved === 'en') return saved;
    } catch { /* Language selection still works when storage is unavailable. */ }
    return navigator.language.toLowerCase().startsWith('pt') ? 'pt' : 'en';
  });
  const [navOpen, setNavOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const t = T[lang];
  const status = useStatus(lang);

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-PT' : 'en';
    try { localStorage.setItem('bills-lang', lang); } catch { /* Storage is optional. */ }
  }, [lang]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!navOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setNavOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [navOpen]);

  const ext = { target: '_blank', rel: 'noreferrer' } as const;
  const BookButton = ({ className = 'button' }: { className?: string }) =>
    <a className={className} href={LINKS.thefork} {...ext}>{t.book} <ArrowUpRight size={18} aria-hidden="true"/><span className="sr-only"> {t.newTab}</span></a>;

  return <>
    <a className="skip-link" href="#main">{lang === 'pt' ? 'Saltar para o conteúdo' : 'Skip to content'}</a>
    <header className={scrolled || navOpen ? 'header scrolled' : 'header'}>
      <div className="header-inner">
        <a className="brand" href="#home" aria-label="Bills Restrobar"><img src={img('logo.png')} alt="" width="412" height="485"/></a>
        <nav id="main-nav" className={navOpen ? 'nav open' : 'nav'} aria-label={lang === 'pt' ? 'Navegação principal' : 'Main navigation'}>
          {t.nav.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setNavOpen(false)}>{label}</a>)}
          <BookButton className="button nav-book"/>
        </nav>
        <div className="lang" role="group" aria-label={lang === 'pt' ? 'Idioma' : 'Language'}>
          {(['pt', 'en'] as Lang[]).map(l => <button key={l} aria-pressed={lang === l} onClick={() => setLang(l)}>{l.toUpperCase()}</button>)}
        </div>
        <BookButton className="button small header-book"/>
        <button className="nav-toggle" aria-label={navOpen ? t.closeMenu : t.openMenu} aria-expanded={navOpen} aria-controls="main-nav" onClick={() => setNavOpen(!navOpen)}>{navOpen ? <X/> : <Menu/>}</button>
      </div>
    </header>

    <main id="main">
      <section id="home" className="hero">
        <div className="hero-inner">
          <div className="hero-copy">
            <a className={status.open ? 'status open' : 'status'} href="#visit"><span className="dot" aria-hidden="true"/>{status.label}</a>
            <p className="kicker">{t.kicker}</p>
            <h1>{t.heroTitle[0]}<br/>{t.heroTitle[1]}</h1>
            <p className="lead">{t.heroText}</p>
            <div className="hero-actions">
              <BookButton/>
              <a className="button ghost" href={LINKS.phone}><Phone size={17} aria-hidden="true"/> {t.call} · {PHONE}</a>
            </div>
            <a className="fork-badge" href={LINKS.thefork} {...ext}><span>TheFork</span><ArrowUpRight size={16} aria-hidden="true"/><span className="sr-only"> {t.newTab}</span></a>
          </div>
          <figure className="hero-photo">
            <img src={img('local.webp')} alt={lang === 'pt' ? 'Letreiro néon do Bills Restrobar na sala' : 'The Bills Restrobar neon sign in the dining room'} width="768" height="1024" fetchPriority="high"/>
          </figure>
        </div>
      </section>

      <div className="values">
        <span>Braga, Portugal</span><span>{lang === 'pt' ? 'À mesa desde o primeiro copo.' : 'Dinner. Drinks. Stay a while.'}</span><a href="#visit">{PHONE}</a>
      </div>

      <section id="about" className="section about">
        <div className="about-photos">
          <figure className="photo-main"><img src={img('inicio.jpg')} alt={lang === 'pt' ? 'Sala do restaurante com mesas postas e o letreiro néon ao fundo' : 'Dining room with set tables and the neon sign in the background'} loading="lazy" width="540" height="467"/><figcaption>{t.aboutCaption}</figcaption></figure>
          <figure className="photo-small"><img src={img('sobre mim.jpg')} alt={lang === 'pt' ? 'O chef do Bills com peças de carne maturada' : 'The Bills chef with cuts of aged beef'} loading="lazy" width="270" height="377"/><figcaption>{t.chefCaption}</figcaption></figure>
        </div>
        <div className="about-copy">
          <p className="kicker">{t.aboutKicker}</p>
          <h2>{t.aboutTitle}</h2>
          {t.about.map(p => <p key={p.slice(0, 20)}>{p}</p>)}
          <a className="text-link" href="#highlights">{t.hlKicker} <ArrowUpRight size={18} aria-hidden="true"/></a>
        </div>
      </section>

      <section id="highlights" className="section highlights">
        <div className="section-head">
          <p className="kicker">{t.hlKicker}</p>
          <h2>{t.hlTitle}</h2>
        </div>
        <div className="feature-grid">
          {([['arroz.webp', t.rice, 1024], ['gin.webp', t.gin, 720]] as const).map(([file, item, size]) =>
            <article className="feature" key={file}>
              <div className="feature-image"><img src={img(file)} alt={item.name} loading="lazy" width={size} height={size}/><span className="tag">{item.tag}</span></div>
              <div className="feature-body"><h3>{item.name}</h3><p>{item.text}</p></div>
            </article>)}
        </div>
      </section>

      <section id="testimonials" className="section reviews">
        <div className="section-head row">
          <div><p className="kicker">{t.revKicker}</p><h2>{t.revTitle}</h2></div>
          <a className="text-link" href={LINKS.thefork} {...ext}>{t.revMore} <ArrowUpRight size={18} aria-hidden="true"/><span className="sr-only"> {t.newTab}</span></a>
        </div>
        <div className="review-grid">
          {REVIEWS.map(r => <figure className="review" key={r.name}>
            <blockquote lang="pt-PT">“{r.text}”</blockquote>
            <figcaption>{r.name}</figcaption>
          </figure>)}
        </div>
      </section>

      <section id="visit" className="section visit">
        <div className="visit-intro">
          <p className="kicker">{t.visitKicker}</p>
          <h2>{t.visitTitle}</h2>
          <p>{t.visitText}</p>
          <div className="hero-actions"><BookButton/><a className="button ghost" href={LINKS.phone}><Phone size={17} aria-hidden="true"/> {PHONE}</a></div>
        </div>

        <div className="visit-card hours">
          <h3><Clock size={20} aria-hidden="true"/>{t.hoursTitle}</h3>
          <p className={status.open ? 'status open' : 'status'}><span className="dot" aria-hidden="true"/>{status.label}</p>
          <table>
            <tbody>
              {[1, 2, 3, 4, 5, 6, 0].map(d => <tr key={d} className={d === status.today ? 'today' : undefined} aria-current={d === status.today ? 'date' : undefined}>
                <th scope="row">{t.days[d]}</th>
                <td>{HOURS[d].length ? HOURS[d].map(([a, b]) => `${fmt(a)}–${fmt(b)}`).join(' · ') : t.closed}</td>
              </tr>)}
            </tbody>
          </table>
        </div>

        <div className="visit-card contact">
          <h3><MapPin size={20} aria-hidden="true"/>{t.where}</h3>
          <address>{ADDRESS[0]}<br/>{ADDRESS[1]}</address>
          <a className="text-link" href={LINKS.maps} {...ext}>{t.directions} <ArrowUpRight size={18} aria-hidden="true"/><span className="sr-only"> {t.newTab}</span></a>
          <h3 className="contact-title"><Phone size={20} aria-hidden="true"/>{t.contact}</h3>
          <ul className="contact-list">
            <li><a href={LINKS.phone}>{PHONE}</a></li>
            <li><a href={LINKS.instagram} {...ext}><Instagram size={17} aria-hidden="true"/>@billsrestrobar</a></li>
            <li><a href={LINKS.facebook} {...ext}><Facebook size={17} aria-hidden="true"/>Bills Restrobar</a></li>
          </ul>
        </div>

        <div className="map">
          <iframe title={t.mapTitle} src={LINKS.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade"/>
        </div>
      </section>
    </main>

    <footer>
      <div className="footer-inner">
        <a className="brand" href="#home" aria-label="Bills Restrobar"><img src={img('logo.png')} alt="" loading="lazy" width="412" height="485"/></a>
        <p>{ADDRESS.join(', ')} · <a href={LINKS.phone}>{PHONE}</a></p>
        <div className="socials">
          <a href={LINKS.instagram} {...ext} aria-label="Instagram"><Instagram size={20}/></a>
          <a href={LINKS.facebook} {...ext} aria-label="Facebook"><Facebook size={20}/></a>
          <a href="#home" aria-label={t.top}><ArrowUp size={20}/></a>
        </div>
        <span className="copy">© {new Date().getFullYear()} Bills Restrobar. {t.rights}</span>
      </div>
    </footer>
  </>;
}

createRoot(document.getElementById('root')!).render(<React.StrictMode><App/></React.StrictMode>);
