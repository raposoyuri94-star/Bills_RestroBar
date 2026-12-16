import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Menu, X, Instagram, Facebook, Star } from 'lucide-react';
import './styles.css';
import './reviews.css';
import './menu.css';
import { menuName, menuNote } from './menu-translations';

const img = (file: string) => `/images/${encodeURIComponent(file)}`;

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
    nav: [['about', 'Sobre'], ['highlights', 'Destaques'], ['menu', 'Menu'], ['testimonials', 'Testemunhos'], ['visit', 'Visite-nos']],
    book: 'Reservar mesa',
    openMenu: 'Abrir menu', closeMenu: 'Fechar menu',
    kicker: 'Restaurante e Bar em Braga',
    heroTitle: ['Boa comida.', 'Noites para repetir.'],
    heroText: 'Arroz caramelizado para dois, carne Angus e um Imperium Gin para começar. Estamos na Rua Cónego Rafael Álvares da Costa, em Braga.',
    call: 'Ligar',
    fork: 'Recomendado no TheFork',
    values: ['Ambiente temático e acolhedor', 'Ingredientes de qualidade', 'Gin exclusivo da casa'],
    aboutKicker: 'Sobre nós',
    aboutTitle: 'Arroz no forno. Braga à mesa.',
    about: [
      'Na nossa sala, o néon do Bills acompanha mesas com arroz caramelizado acabado de sair do forno. Pode pedi-lo com T-bone, tomahawk, entrecote, picanha ou polvo e gambas. As doses são para dois, por isso escolha quem traz consigo.',
      'No bar, o Imperium Gin é uma criação do fundador do Bills. Junte-lhe umas entradas para partilhar, escolha o prato e deixe a sobremesa para depois. Encontramo-nos em Braga, na Rua Cónego Rafael Álvares da Costa.',
    ],
    aboutCaption: 'O nosso espaço',
    chefCaption: 'Carne selecionada, preparada com cuidado',
    hlKicker: 'Sugestões da casa',
    hlTitle: 'Os favoritos de quem nos visita.',
    rice: { tag: 'Para dois', name: 'Arroz Caramelizado', text: 'Arroz de forno caramelizado para partilhar. Escolha T-bone, tomahawk, carne Angus ou a versão com polvo e gambas. Consulte as combinações e os preços no menu.' },
    gin: { tag: 'Da casa', name: 'Imperium Gin', text: 'Criado pelo fundador do Bills e inspirado em Braga. Encontra-o no nosso menu de gin tónico, ao lado de outras referências do bar.' },
    seeFork: 'Ver no TheFork',
    galleryKicker: 'Da nossa cozinha',
    galleryTitle: 'Feito para partilhar.',
    menuKicker: 'Menu',
    menuTitle: 'Da cozinha ao bar.',
    menuText: 'Entradas, carnes, peixe, sobremesas, cocktails, gins e muito mais.',
    menuCats: { entradas: 'Entradas', carnes: 'Carnes & Peixe', kids: 'Menu kids', sobremesas: 'Sobremesas', cocktails: 'Cocktails', gins: 'Gin Tónico', sangrias: 'Sangrias', vinhos: 'Vinhos', champagne: 'Champagne', espumantes: 'Espumantes', cervejas: 'Cervejas & Sidras', vodkas: 'Vodka', whiskies: 'Whisky', licores: 'Licores & Aperitivos', shots: 'Shots', cafetaria: 'Cafetaria' },
    menuNote: 'Preços em euros. Os preços podem ser alterados; confirme no restaurante.',
    menuGroups: { food: 'Comida', cocktails: 'Cocktails e gin', wines: 'Vinhos e espumantes', spirits: 'Cervejas e destilados', coffee: 'Cafetaria' },
    categoryLabel: 'Escolha uma categoria',
    dietaryTitle: 'Alergias ou preferências alimentares?',
    dietaryText: 'Antes de pedir, fale com a nossa equipa sobre alergias, intolerâncias ou opções vegetarianas. Confirme os ingredientes e a preparação de cada prato diretamente com o restaurante.',
    dietaryContact: 'Falar com a equipa',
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
    nav: [['about', 'About'], ['highlights', 'Highlights'], ['menu', 'Menu'], ['testimonials', 'Reviews'], ['visit', 'Visit us']],
    book: 'Book a table',
    openMenu: 'Open menu', closeMenu: 'Close menu',
    kicker: 'Restaurant & bar in Braga',
    heroTitle: ['Great food.', 'Nights worth repeating.'],
    heroText: 'Caramelised rice for two, Angus beef and an Imperium Gin to start. Find us on Rua Cónego Rafael Álvares da Costa in Braga.',
    call: 'Call us',
    fork: 'Recommended on TheFork',
    values: ['Themed, welcoming atmosphere', 'Quality ingredients', 'Exclusive house gin'],
    aboutKicker: 'About us',
    aboutTitle: 'Oven-baked rice. A table in Braga.',
    about: [
      'Under the Bills neon sign, caramelised rice arrives straight from the oven. Order it with T-bone, tomahawk, rib-eye, picanha, or octopus and prawns. Each portion serves two, so choose who you’re bringing.',
      'At the bar, Imperium Gin is a creation of the Bills founder. Start with a few dishes to share, choose your main and leave dessert for later. You’ll find us on Rua Cónego Rafael Álvares da Costa in Braga.',
    ],
    aboutCaption: 'Our space',
    chefCaption: 'Selected cuts, prepared with care',
    hlKicker: 'House suggestions',
    hlTitle: 'Our guests’ favourites.',
    rice: { tag: 'For two', name: 'Caramelised Rice', text: 'Caramelised oven-baked rice to share. Choose T-bone, tomahawk, Angus beef, or octopus and prawns. See the menu for combinations and prices.' },
    gin: { tag: 'From our bar', name: 'Imperium Gin', text: 'Created by the Bills founder and inspired by Braga. Find it on our gin and tonic menu alongside the other bottles behind the bar.' },
    seeFork: 'See on TheFork',
    galleryKicker: 'From our kitchen',
    galleryTitle: 'Made for sharing.',
    menuKicker: 'Menu',
    menuTitle: 'From the kitchen to the bar.',
    menuText: 'Starters, meat, fish, desserts, cocktails, gins and more.',
    menuCats: { entradas: 'Starters', carnes: 'Meat & Fish', kids: 'Kids menu', sobremesas: 'Desserts', cocktails: 'Cocktails', gins: 'Gin & Tonic', sangrias: 'Sangria', vinhos: 'Wine', champagne: 'Champagne', espumantes: 'Sparkling', cervejas: 'Beer & Cider', vodkas: 'Vodka', whiskies: 'Whisky', licores: 'Liqueurs & Aperitifs', shots: 'Shots', cafetaria: 'Coffee' },
    menuNote: 'Prices in euros. Prices may change; please check at the restaurant.',
    menuGroups: { food: 'Food', cocktails: 'Cocktails & gin', wines: 'Wine & sparkling', spirits: 'Beer & spirits', coffee: 'Coffee' },
    categoryLabel: 'Choose a category',
    dietaryTitle: 'Allergies or dietary preferences?',
    dietaryText: 'Before ordering, speak to our team about allergies, intolerances or vegetarian options. Check the ingredients and preparation of each dish directly with the restaurant.',
    dietaryContact: 'Speak to the team',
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

type MenuCat = 'entradas' | 'carnes' | 'kids' | 'sobremesas' | 'cocktails' | 'gins' | 'sangrias' | 'vinhos' | 'champagne' | 'espumantes' | 'cervejas' | 'vodkas' | 'whiskies' | 'licores' | 'shots' | 'cafetaria';
type MenuItem = { name: string; price: number; note?: string };
const SANGRIA_FLAVOURS = 'Maracujá · Maçã verde, gengibre e pepino · Pinacolada · Mojito';
const MENU: Record<MenuCat, MenuItem[]> = {
  entradas: [
    { name: 'Queijo camembert no tachinho c/ tostas', price: 10 },
    { name: 'Ovos rotos trufados', price: 10.5 },
    { name: 'Ovos rotos de gambas', price: 12.5 },
    { name: 'Pão de alho c/ queijo', price: 6 },
    { name: 'Mil folhas do mar (4 unidades)', price: 10 },
    { name: 'Pastel de massa tenra Bills (2 unidades)', price: 8, note: 'Recheado com carne black angus, cogumelos e trufa' },
    { name: 'Alheira crocante em massa filó c/ sweet chilli', price: 8 },
  ],
  carnes: [
    { name: 'Arroz de forno caramelizado c/ T-bone ou Tomahawk', price: 68.9, note: '2 pessoas' },
    { name: 'Arroz caramelizado c/ entrecote e picanha', price: 64.9, note: '2 pessoas' },
    { name: 'Arroz de forno caramelizado c/ entrecote angus ou picanha angus', price: 59.9, note: '2 pessoas' },
    { name: 'Arroz de forno caramelizado c/ polvo e gambas', price: 62.9, note: '2 pessoas' },
    { name: 'Tomahawk (2 pax)', price: 63.9, note: 'Batata frita incluída' },
    { name: 'T-bone (2 pax)', price: 63.9, note: 'Inclui batata frita' },
    { name: 'Tábua Angus (2 pax)', price: 62.9, note: 'Picanha angus 200 g, alcatra angus 200 g e entrecote angus 200 g. Acompanhamento: ovos rotos trufados ou ovos rotos de gambas' },
    { name: 'Entrecote (2 pax)', price: 44.9, note: 'Acompanha batata frita' },
    { name: 'Picanha Angus (2 pax)', price: 44.9, note: 'Inclui batata frita' },
    { name: 'Picanha (1 pax)', price: 26.9, note: 'Acompanha batata frita e arroz caldoso de chouriça moura' },
    { name: 'Entrecote black angus (1 pax)', price: 26.9, note: 'Acompanha batata frita e arroz caldoso de chouriça moura' },
    { name: 'Entrecote laminado c/ mil-folhas de batata e espuma fonduta de queijos', price: 26.9 },
    { name: 'Naco de alcatra laminado c/ risotto de cogumelos', price: 21.9 },
    { name: 'Risotto de alho francês c/ gambas salteadas (1 pessoa)', price: 21.9 },
    { name: 'Linguine de gambas ao molho de limão siciliano', price: 19.9, note: 'Camarão salteado na manteiga c/ sumo de limão siciliano, tomate cherry confitado e óleo de manjericão' },
  ],
  kids: [
    { name: 'Hambúrguer + copo de sumo', price: 12, note: 'Hambúrguer, ovo e batata frita · até 12 anos' },
    { name: 'Filet de frango grelhado + copo de sumo', price: 12, note: 'Bifinho de frango, ovo e batata frita · até 12 anos' },
  ],
  sobremesas: [
    { name: 'Carpaccio de ananás c/ raspa de lima', price: 4.5 },
    { name: 'Pudim Abade de Priscos c/ gelado de tangerina', price: 6 },
    { name: 'Tiramisù', price: 7, note: 'Esferas de biscoito champanhe, café e creme tiramisù' },
    { name: 'Mil-folhas de pistácio c/ coulis de frutos vermelhos', price: 7, note: 'Massa folhada, creme de pistácio e coulis de frutos vermelhos' },
    { name: 'Petit gâteau de caramelo c/ gelado e crumble', price: 7 },
    { name: 'Baklava à portuguesa contemporânea', price: 8, note: 'Creme leve à base de especiarias, vinho do Porto, raspa de limão, frutos secos, nozes e pistácio, massa folhada e calda com especiarias' },
    { name: 'Brownie em fusão', price: 8, note: 'Brownie c/ bola de gelado de baunilha, servido no momento com calda quente de chocolate' },
    { name: 'Bola de gelado c/ topping', price: 4.5, note: '2 bolas de gelado' },
  ],
  cocktails: [
    { name: 'Caipirinha', price: 6 },
    { name: 'Caipirinha (sabores)', price: 7 },
    { name: 'Mojito', price: 6 },
    { name: 'Mojito (sabores)', price: 7 },
    { name: 'Aperol Spritz', price: 8 },
  ],
  gins: [
    { name: 'Imperium Gin', price: 9, note: 'Gin premium inspirado na cidade de Braga. Medalha de prata em Londres, medalha de bronze na Ásia' },
    { name: 'Bulldog', price: 8 },
    { name: 'Puerto de Indias (Pink)', price: 7 },
    { name: 'Nordés', price: 9 },
    { name: "Martin Miller's", price: 9 },
    { name: "Ferdinand's", price: 10 },
  ],
  sangrias: [
    { name: 'Sangria copo', price: 8 },
    { name: 'Sangria 1 L', price: 18, note: SANGRIA_FLAVOURS },
    { name: 'Sangria 2 L', price: 26, note: SANGRIA_FLAVOURS },
  ],
  vinhos: [
    { name: 'Vinho copo', price: 5.5 },
    { name: 'Maria Bonita Nostalgia Alvarinho', price: 14.9 },
    { name: 'Hasso Tinto', price: 16.9, note: 'Douro' },
    { name: 'Hasso Branco', price: 17.9, note: 'Douro' },
    { name: 'Desconcertante', price: 17.9, note: 'Vinho verde' },
    { name: 'Mainova Branco', price: 19.9, note: 'Maduro Alentejo' },
  ],
  champagne: [
    { name: "Drappier Carte d'Or", price: 75 },
    { name: 'Drappier Brut Nature', price: 85 },
    { name: 'Drappier Blanc de Blancs', price: 90 },
  ],
  espumantes: [
    { name: 'Dalva Brut', price: 18.9 },
    { name: 'Mimadu Frutos do Bosque', price: 24.9 },
    { name: 'Mimadu Frutos Tropicais', price: 24.9 },
    { name: 'Mimadu Frutos Vermelhos', price: 24.9 },
    { name: 'Mimadu Maracujá', price: 24.9 },
  ],
  cervejas: [
    { name: 'Super Bock pressão 0,20', price: 2 },
    { name: 'Super Bock pressão 0,50', price: 3.5 },
    { name: 'Super Bock Stout (pressão)', price: 2.5 },
    { name: 'Super Bock 1927 Weiss (pressão)', price: 3.5 },
    { name: 'Grimbergen (pressão)', price: 3.5, note: 'Belga' },
    { name: 'Panaché', price: 2.3 },
    { name: 'Panaché caneca', price: 3.7 },
    { name: 'Diesel', price: 2.3 },
    { name: 'Tango', price: 2.6 },
    { name: 'Cerveja c/ Martini', price: 2.5 },
    { name: 'Somersby', price: 4 },
  ],
  vodkas: [
    { name: 'Khor (serviço)', price: 6 },
    { name: 'Skyy', price: 8 },
    { name: 'C/ Red Bull', price: 2.5 },
  ],
  whiskies: [
    { name: 'Bushmills', price: 5 },
    { name: 'Bushmills 10 anos', price: 7.5 },
    { name: 'John Barr', price: 5 },
    { name: 'John Barr Reserve', price: 6 },
    { name: "Jack Daniel's", price: 6.5 },
    { name: 'Nikka From the Barrel', price: 10 },
  ],
  licores: [
    { name: 'Amêndoa Amarga', price: 4 },
    { name: 'Baileys', price: 4 },
    { name: 'Licor Beirão', price: 4 },
    { name: 'Licor 43', price: 6 },
    { name: 'Porto Tónico', price: 5 },
    { name: 'Martini', price: 5, note: 'Bianco ou rosso' },
  ],
  shots: [
    { name: 'Tequila José Cuervo', price: 3 },
    { name: 'Tequila Mex (sabores)', price: 3 },
    { name: 'Tequila 1800 Reposado', price: 5 },
  ],
  cafetaria: [
    { name: 'Café', price: 1.3 },
    { name: 'Descafeinado', price: 1.4 },
    { name: 'Abatanado', price: 1.5 },
    { name: 'Carioca de café', price: 0.9 },
    { name: 'Carioca de limão pequeno', price: 1 },
    { name: 'Carioca de limão grande', price: 1.3 },
  ],
};
const MENU_GROUPS = {
  food: ['entradas', 'carnes', 'kids', 'sobremesas'],
  cocktails: ['cocktails', 'gins', 'sangrias'],
  wines: ['vinhos', 'champagne', 'espumantes'],
  spirits: ['cervejas', 'vodkas', 'whiskies', 'licores', 'shots'],
  coffee: ['cafetaria'],
} satisfies Record<string, MenuCat[]>;
type MenuGroup = keyof typeof MENU_GROUPS;
const euro = (n: number) => new Intl.NumberFormat('pt-PT', { style: 'currency', currency: 'EUR', minimumFractionDigits: n % 1 ? 2 : 0 }).format(n);

const GALLERY: { file: string; pt: string; en: string }[] = [
  { file: 'carne-laminada', pt: 'Carne angus laminada', en: 'Sliced angus beef' },
  { file: 'alheira-crocante', pt: 'Alheira crocante em massa filó c/ sweet chilli', en: 'Crispy alheira in filo with sweet chilli' },
  { file: 'massa-cogumelos', pt: 'Massa cremosa com cogumelos', en: 'Creamy pasta with mushrooms' },
  { file: 'camembert-framboesa', pt: 'Queijo camembert c/ tostas', en: 'Baked camembert with toast' },
  { file: 'petit-gateau-caramelo', pt: 'Petit gâteau de caramelo c/ gelado e crumble', en: 'Caramel petit gâteau with ice cream and crumble' },
  { file: 'pudim-abade-priscos', pt: 'Pudim Abade de Priscos c/ gelado de tangerina', en: 'Abade de Priscos pudding with tangerine ice cream' },
];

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
  const [menuCat, setMenuCat] = useState<MenuCat>('entradas');
  const [menuGroup, setMenuGroup] = useState<MenuGroup>('food');
  const [scrolled, setScrolled] = useState(false);
  const t = T[lang];
  const status = useStatus(lang);
  const visibleCategories: MenuCat[] = MENU_GROUPS[menuGroup];

  const selectCategory = (category: MenuCat) => {
    setMenuCat(category);
    requestAnimationFrame(() => {
      const tab = document.getElementById(`tab-${category}`);
      tab?.focus({ preventScroll: true });
    });
  };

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
    <a className={className} href={LINKS.thefork} {...ext}>{t.book}<span className="sr-only"> {t.newTab}</span></a>;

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
              <a className="button ghost" href={LINKS.phone}> {t.call} · {PHONE}</a>
            </div>
            <a className="fork-badge" href={LINKS.thefork} {...ext}><span>TheFork</span><span className="sr-only"> {t.newTab}</span></a>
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
          <a className="text-link" href="#highlights">{t.hlKicker}</a>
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

      <section className="section gallery" aria-labelledby="gallery-title">
        <div className="section-head">
          <p className="kicker">{t.galleryKicker}</p>
          <h2 id="gallery-title">{t.galleryTitle}</h2>
        </div>
        <div className="gallery-grid">
          {GALLERY.map(g => <figure key={g.file} className="gallery-item">
            <img src={`/images/${g.file}.webp`} alt={g[lang]} loading="lazy" decoding="async"/>
            <figcaption>{g[lang]}</figcaption>
          </figure>)}
        </div>
      </section>

      <section id="menu" className="section menu-section">
        <div className="section-head row">
          <div><p className="kicker">{t.menuKicker}</p><h2>{t.menuTitle}</h2></div>
          <p className="menu-intro">{t.menuText}</p>
        </div>
        <div className="menu-groups" role="group" aria-label={t.menuKicker}>
          {(Object.keys(MENU_GROUPS) as MenuGroup[]).map(group => <button key={group} aria-pressed={menuGroup === group} onClick={() => {
            setMenuGroup(group);
            setMenuCat(MENU_GROUPS[group][0]);
          }}>{t.menuGroups[group]}</button>)}
        </div>
        <label className="menu-mobile-category">
          {t.categoryLabel}
          <select value={menuCat} aria-controls="menu-panel" onChange={e => setMenuCat(e.target.value as MenuCat)}>
            {visibleCategories.map(category => <option key={category} value={category}>{t.menuCats[category]}</option>)}
          </select>
        </label>
        <div className="menu-tabs" role="tablist" aria-label={t.menuGroups[menuGroup]} onKeyDown={e => {
          if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(e.key)) return;
          e.preventDefault();
          const i = visibleCategories.indexOf(menuCat) + (e.key === 'ArrowRight' ? 1 : -1);
          const next = e.key === 'Home' ? visibleCategories[0]
            : e.key === 'End' ? visibleCategories[visibleCategories.length - 1]
            : visibleCategories[(i + visibleCategories.length) % visibleCategories.length];
          selectCategory(next);
        }}>
          {visibleCategories.map(c => <button key={c} id={`tab-${c}`} role="tab" aria-selected={menuCat === c} aria-controls="menu-panel" tabIndex={menuCat === c ? 0 : -1} onClick={() => setMenuCat(c)}>
            {t.menuCats[c]}<span className="count">{MENU[c].length}</span>
          </button>)}
        </div>
        <div id="menu-panel" role="tabpanel" aria-labelledby="menu-panel-title" className="menu-panel" lang={lang === 'pt' ? 'pt-PT' : 'en'}>
          <h3 id="menu-panel-title" className="menu-panel-title">{t.menuCats[menuCat]}</h3>
          <ul className="menu-list">
            {MENU[menuCat].map(item => <li key={item.name}>
              <div className="menu-line"><span className="menu-name">{menuName(item.name, lang)}</span><span className="menu-dots" aria-hidden="true"/><span className="menu-price">{euro(item.price)}</span></div>
              {item.note && <p className="menu-note">{menuNote(item.note, lang)}</p>}
            </li>)}
          </ul>
        </div>
        <div className="menu-foot">
          <p>{t.menuNote}</p>
        </div>
        <aside className="menu-dietary" aria-labelledby="dietary-title">
          <h3 id="dietary-title">{t.dietaryTitle}</h3>
          <p>{t.dietaryText}</p>
          <a href={LINKS.phone}>{t.dietaryContact}: {PHONE}</a>
        </aside>
      </section>

      <section id="testimonials" className="section reviews" aria-labelledby="reviews-title">
        <div className="section-head row">
          <div><p className="kicker">{t.revKicker}</p><h2 id="reviews-title">{t.revTitle}</h2></div>
          <a className="text-link" href={LINKS.thefork} {...ext}>{t.revMore}<span className="sr-only"> {t.newTab}</span></a>
        </div>
        <div className="review-grid">
          {REVIEWS.map((r, index) => <figure className={index === 0 ? 'review review-featured' : 'review'} key={r.name}>
            <div className="review-rating" role="img" aria-label={t.stars}>
              {[0, 1, 2, 3, 4].map(star => <Star key={star} size={15} fill="currentColor" strokeWidth={1.5} aria-hidden="true"/>)}
            </div>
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
          <div className="hero-actions"><BookButton/><a className="button ghost" href={LINKS.phone}> {PHONE}</a></div>
        </div>

        <div className="visit-card hours">
          <h3>{t.hoursTitle}</h3>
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
          <h3>{t.where}</h3>
          <address>{ADDRESS[0]}<br/>{ADDRESS[1]}</address>
          <a className="text-link" href={LINKS.maps} {...ext}>{t.directions}<span className="sr-only"> {t.newTab}</span></a>
          <h3 className="contact-title">{t.contact}</h3>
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
          <a href="#home">{t.top}</a>
        </div>
        <span className="copy">© {new Date().getFullYear()} Bills Restrobar. {t.rights}</span>
      </div>
    </footer>
  </>;
}

createRoot(document.getElementById('root')!).render(<React.StrictMode><App/></React.StrictMode>);
