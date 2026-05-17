/**
 * LanguageContext — System i18n PL/EN
 * Design: Złoty Atelier — pełne tłumaczenie wszystkich sekcji strony
 */

import { createContext, useContext, useState, useCallback, useEffect, ReactNode } from "react";

export type Lang = "pl" | "en";

export interface Translations {
  // Navigation
  nav: {
    about: string;
    offer: string;
    kitchens: string;
    projects: string;
    contact: string;
    callUs: string;
    openMenu: string;
    closeMenu: string;
  };
  // Hero
  hero: {
    badge1: string;
    badge2: string;
    badge3: string;
    title1: string;
    title2: string;
    subtitle: string;
    cta1: string;
    cta1Subtext: string;
    cta2: string;
    scroll: string;
  };
  // Stats
  stats: {
    since: string;
    experience: string;
    projects: string;
    satisfaction: string;
    yearsLabel: string;
    projectsLabel: string;
    satisfactionLabel: string;
  };
  // About
  about: {
    tag: string;
    title1: string;
    title2: string;
    body1: string;
    body2: string;
    cta: string;
  };
  // Quality
  quality: {
    tag: string;
    title: string;
    subtitle: string;
    items: { title: string; desc: string }[];
  };
  // Gallery
  gallery: {
    tag: string;
    title: string;
    titleItalic: string;
    subtitle: string;
    filters: string[];
    count: string;
    categories: string[];
    ctaTitle: string;
    ctaSubtitle: string;
    ctaDesc: string;
    cta: string;
    tagline: string;
  };
  // Process
  process: {
    tag: string;
    title: string;
    subtitle: string;
    steps: { num: string; title: string; desc: string; detail: string }[];
    ctaCall: string;
    ctaWrite: string;
  };
  // Testimonials
  testimonials: {
    tag: string;
    title: string;
    titleItalic: string;
    aggregate: string;
    clients: string;
    ctaJoin: string;
    items: { name: string; location: string; type: string; text: string }[];
  };
  // FAQ
  faq: {
    tag: string;
    title: string;
    subtitle: string;
    categories: { id: string; label: string; color: string }[];
    items: { cat: string; q: string; a: string }[];
    ctaLabel: string;
    ctaText: string;
  };
  // Brands
  brands: {
    tag: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    badges: string[];
  };
  // Partners section (about German quality)
  partners: {
    tag: string;
    title1: string;
    title2: string;
    body: string;
    points: string[];
  };
  // Market
  market: {
    tag: string;
    title: string;
    subtitle: string;
  };
  // Offer
  offer: {
    tag: string;
    title: string;
    items: { num: string; tag: string; title: string; body: string; cta: string }[];
  };
  // Kitchens
  kitchens: {
    tag: string;
    title: string;
    items: { title: string; desc: string; cta: string }[];
  };
  // Contact
  contact: {
    tag: string;
    title1: string;
    title2: string;
    body: string;
    formTitle: string;
    formDesc: string;
    formLabel: string;
    formPlaceholder: string;
    formMessageLabel: string;
    formMessagePlaceholder: string;
    formSubmit: string;
    formSending: string;
    formNote: string;
    formErrorPrefix: string;
    formErrorSuffix: string;
    formErrorNetwork: string;
    formSuccess: string;
    formSuccessDesc: string;
    phone: string;
    email: string;
  };
  // Footer
  footer: {
    tagline: string;
    navTitle: string;
    contactTitle: string;
    rights: string;
    links: { label: string; href: string }[];
  };
  // Inspirations gallery
  inspirations: {
    tag: string;
    title: string;
    titleItalic: string;
    subtitle: string;
    cta: string;
    clickHint: string;
    enquire: string;
    items: { style: string; title: string; description: string; tags: string[] }[];
  };
  // Projects section
  projectsSection: {
    tag: string;
    title: string;
    titleItalic: string;
    desc: string;
    ctaTitle: string;
    ctaSubtitle: string;
    ctaDesc: string;
    ctaBtn: string;
  };
  // Sticky CTA
  sticky: {
    label: string;
    cta: string;
    hours: string;
  };
  // Page loader
  loader: {
    tagline: string;
  };
}

const pl: Translations = {
  nav: {
    about: "O nas",
    offer: "Oferta",
    kitchens: "Kuchnie",
    projects: "Projekty",
    contact: "Kontakt",
    callUs: "728 502 812",
    openMenu: "Otwórz menu",
    closeMenu: "Zamknij menu",
  },
  hero: {
    badge1: "Kompleksowa realizacja",
    badge2: "Projekty na wymiar",
    badge3: "Najwyższa jakość",
    title1: "Meble Kuchenne",
    title2: "na Wymiar",
    subtitle: "Unikatowe projekty kuchni — tworzone z pasją od 2008 roku",
    cta1: "Umów bezpłatną konsultację",
    cta1Subtext: "Skontaktujemy się i dopasujemy termin spotkania do Ciebie.",
    cta2: "Poznaj nas",
    scroll: "Scroll",
  },
  stats: {
    since: "od 2008 na rynku",
    experience: "15+",
    projects: "1000+",
    satisfaction: "100%",
    yearsLabel: "lat doświadczenia",
    projectsLabel: "realizacji",
    satisfactionLabel: "zadowolonych klientów",
  },
  about: {
    tag: "O nas",
    title1: "Działamy od",
    title2: "2008 roku",
    body1:
      "Matt Kuchnie to firma rodzinna, w której skład wchodzą doświadczeni projektanci oraz zespół wykwalifikowanych monterów. Każdy etap realizacji jest priorytetem — łączymy wartości rodzinne z profesjonalizmem i doświadczeniem, aby każdy klient był zadowolony zarówno z indywidualnego podejścia, jak i doskonałego efektu końcowego.",
    body2:
      "„Za jakością naszych realizacji stoi największa fabryka mebli kuchennych w Europie, gwarantująca precyzję wykonania i powtarzalność na najwyższym poziomie.”",
    cta: "Umów bezpłatną konsultację",
  },
  quality: {
    tag: "Jakość",
    title: "Wysoka jakość wykonania",
    subtitle: "Stawiamy na najwyższą jakość i funkcjonalność, tak aby nasze realizacje służyły latami",
    items: [
      { title: "Precyzja wykonania", desc: "Każdy detal dopracowany do perfekcji" },
      { title: "Trwałe materiały", desc: "Tylko certyfikowane surowce najwyższej klasy" },
      { title: "Doświadczony zespół", desc: "Ponad 15 lat w branży meblarskiej" },
      { title: "Gwarancja jakości", desc: "5 lat gwarancji na każdą realizację" },
    ],
  },
  gallery: {
    tag: "Nasze wizualizacje",
    title: "Galeria",
    titleItalic: "wizualizacji",
    subtitle: "Ponad 1000 zrealizowanych projektów. Każda kuchnia to unikalna historia.",
    filters: ["Wszystkie", "Nowoczesne", "Klasyczne", "Industrialne", "Skandynawskie"],
    count: "wizualizacji",
    categories: ["nowoczesne", "klasyczne", "industrialne", "skandynawskie"],
    ctaTitle: "Podobają Ci się projekty?",
    ctaSubtitle: "Stwórzmy coś dopasowanego do Ciebie.",
    ctaDesc: "Umów bezpłatną konsultację i zobacz, co możemy zaprojektować dla Ciebie.",
    cta: "Umów bezpłatną konsultację",
    tagline: "Każda kuchnia to unikalna historia.",
  },
  process: {
    tag: "Jak działamy",
    title: "Proces realizacji",
    subtitle: "Od pierwszej rozmowy do gotowej kuchni — pięć etapów, które gwarantują perfekcyjny efekt końcowy i pełen spokój ducha.",
    steps: [
      { num: "01", title: "Bezpłatna konsultacja", desc: "Poznajemy Twoje potrzeby i wizję", detail: "Spotykamy się w naszym studio lub przeprowadzamy konsultację online. Omawiamy styl, funkcjonalność i budżet." },
      { num: "02", title: "Projekt 3D", desc: "Wizualizacja Twojej wymarzonej kuchni", detail: "Tworzymy szczegółowy projekt 3D z doborem materiałów, kolorów i sprzętu AGD." },
      { num: "03", title: "Wycena i umowa", desc: "Transparentna wycena bez ukrytych kosztów", detail: "Otrzymujesz szczegółową wycenę. Po akceptacji podpisujemy umowę z gwarancją terminu." },
      { num: "04", title: "Produkcja", desc: "Precyzyjna produkcja w certyfikowanej fabryce", detail: "Meble produkowane są w certyfikowanej fabryce z materiałów najwyższej jakości." },
      { num: "05", title: "Montaż i odbiór", desc: "Profesjonalny montaż i odbiór techniczny", detail: "Nasz zespół montuje kuchnię w ustalonym terminie. Przeprowadzamy odbiór techniczny." },
    ],
    ctaCall: "Umów bezpłatną konsultację w studiu lub online",
    ctaWrite: "Umów spotkanie",
  },
  testimonials: {
    tag: "Opinie klientów",
    title: "Co mówią",
    titleItalic: "nasi klienci",
    aggregate: "Ocena",
    clients: "zadowolonych klientów",
    ctaJoin: "Dołącz do grona zadowolonych klientów",
    items: [
      { name: "Anna K.", location: "Warszawa, Mokotów", type: "Kuchnia nowoczesna", text: "Współpraca z Matt Kuchnie to czysta przyjemność. Od pierwszego spotkania czułam, że jestem w dobrych rękach. Projekt 3D oddał dokładnie to, o czym marzyłam, a montaż przebiegł sprawnie i bez niespodzianek. Kuchnia wygląda dokładnie tak, jak na wizualizacji — a nawet lepiej." },
      { name: "Marek i Joanna W.", location: "Kraków, Krowodrza", type: "Kuchnia klasyczna z wyspą", text: "Zdecydowaliśmy się na Matt Kuchnie po obejrzeniu ich realizacji na Instagramie i nie żałujemy ani przez chwilę. Zespół był profesjonalny, terminowy i niezwykle pomocny przy wyborze materiałów. Nasza kuchnia stała się sercem domu — goście zawsze ją podziwiają." },
      { name: "Piotr S.", location: "Wrocław, Śródmieście", type: "Kuchnia industrialna loft", text: "Miałem bardzo konkretną wizję kuchni w stylu loft i bałem się, że nikt jej nie zrealizuje. Matt Kuchnie nie tylko zrozumieli mój pomysł, ale wzbogacili go o detale, o których sam nie pomyślałem. Efekt końcowy przeszedł moje najśmielsze oczekiwania." },
    ],
  },
  faq: {
    tag: "FAQ",
    title: "Najczęstsze pytania",
    subtitle: "Znajdź odpowiedzi na pytania dotyczące procesu realizacji, kosztów i jakości naszych kuchni.",
    categories: [
      { id: "koszty", label: "Koszty", color: "#C9A96E" },
      { id: "proces", label: "Proces", color: "#8B9E7A" },
      { id: "obszar", label: "Obszar", color: "#7A8B9E" },
      { id: "jakosc", label: "Jakość", color: "#9E7A8B" },
    ],
    items: [
     { cat: "koszty", q: "Ile kosztuje kuchnia na wymiar?", a: "Koszt kuchni na wymiar zależy od wielu czynników: metrażu, wybranych materiałów, sprzętu AGD i stopnia skomplikowania projektu. Orientacyjnie, nasze realizacje zaczynają się od 20 000 zł. Bezpłatna konsultacja pozwoli nam przygotować dokładną wycenę dopasowaną do Twoich potrzeb i budżetu." },
      { cat: "koszty", q: "Czy konsultacja i projekt są płatne?", a: "Pierwsza konsultacja jest całkowicie bezpłatna. Projekt 3D przygotowujemy po podpisaniu umowy — jego koszt jest wliczony w cenę realizacji. Nie pobieramy żadnych ukrytych opłat." },
      { cat: "proces", q: "Jak długo trwa realizacja kuchni na wymiar?", a: "Standardowy czas realizacji wynosi od 6 do 10 tygodni od momentu podpisania umowy. Obejmuje to projekt 3D, produkcję mebli i montaż. W przypadku bardziej złożonych projektów czas może być dłuższy — poinformujemy Cię o tym z wyprzedzeniem." },
      { cat: "proces", q: "Czy zajmujecie się też montażem i podłączeniem sprzętu AGD?", a: "Tak, oferujemy kompleksową usługę — od projektu po montaż. Nasz zespół montuje meble, podłącza sprzęt AGD (piekarnik, zmywarkę, lodówkę) oraz wykonuje niezbędne prace wykończeniowe. Współpracujemy z zaufanymi elektrykami i hydraulikami." },
      { cat: "obszar", q: "Na jakim obszarze działacie?", a: "Realizujemy projekty na terenie całej Polski, ze szczególnym naciskiem na Warszawę i okolice (do 100 km). Dla projektów spoza tego obszaru doliczamy koszty dojazdu, o których informujemy z góry." },
      { cat: "jakosc", q: "Jaką gwarancję dajecie na meble kuchenne?", a: "Udzielamy 5-letniej gwarancji na wszystkie nasze meble kuchenne. Gwarancja obejmuje wady materiałowe i wykonawcze. Po upływie okresu gwarancyjnego oferujemy płatny serwis pogwarancyjny." },
      { cat: "proces", q: "Czy mogę wprowadzać zmiany w projekcie po jego zatwierdzeniu?", a: "Niewielkie zmiany są możliwe do momentu przekazania projektu do produkcji. Po tym etapie zmiany mogą wiązać się z dodatkowymi kosztami i wydłużeniem czasu realizacji. Dlatego staramy się dopracować każdy detal projektu przed jego zatwierdzeniem." },
      { cat: "jakosc", q: "Z jakich materiałów wykonujecie meble?", a: "Używamy wyłącznie certyfikowanych materiałów klasy E1 (niska emisja formaldehydu). Fronty wykonujemy z MDF lakierowanego, forniru lub laminatu HPL. Blaty oferujemy w granicie, kwarcycie, Corian lub laminacie. Okucia pochodzą od renomowanych producentów: Blum, Hettich, Häfele." },
    ],
    ctaLabel: "Masz inne pytanie?",
    ctaText: "Zadaj inne pytanie",
  },
  brands: {
    tag: "Nasi partnerzy",
    title: "Współpracujemy",
    titleAccent: "z najlepszymi",
    subtitle: "Nasze meble powstają wyłącznie z materiałów i okuć renomowanych europejskich producentów",
    badges: ["Certyfikowane materiały", "5 lat gwarancji", "Europejska produkcja", "Atesty jakości"],
  },
  partners: {
    tag: "Partnerzy i współpraca",
    title1: "Niemiecka jakość",
    title2: "w najlepszej cenie",
    body: "Partnerstwo z niemiecką fabryką, która od lat jest liderem w produkcji mebli kuchennych na świecie, daje nam możliwość tworzenia przestrzeni na najwyższym poziomie, realizując projekty nawet najbardziej wymagających klientów. Meble producentów niemieckich są nie tylko produkowane z eleganckim designem, ale także funkcjonalnością, co jest kluczowe w przypadku mebli kuchennych.",
    points: ["Partnerstwo z liderem rynku europejskiego", "Materiały najwyższej jakości", "Gwarancja trwałości i funkcjonalności"],
  },
  market: {
    tag: "Rynek",
    title: "Rynek pierwotny oraz wtórny",
    subtitle: "Realizujemy projekty kompleksowo dla nowych przestrzeni w stanie deweloperskim oraz adaptacje i rewitalizacje",
  },
  offer: {
    tag: "Oferta",
    title: "Co oferujemy",
    items: [
      { num: "01", tag: "Od A do Z", title: "Rynek Pierwotny", body: "Realizujemy projekty niemal w każdej konfiguracji kompleksowo, dopasowane pod wymagania naszych klientów czyli tzw. Built to suit. Projekty takie realizowane są na rynku pierwotnym, kiedy jesteśmy w stanie dopasować się do całego procesu aranżacyjnego. Dzięki temu nasi klienci nie są narażeni na dodatkowe koszta, a nawet osiągamy pewne oszczędności.", cta: "Zapytaj o projekt" },
      { num: "02", tag: "Najważniejsza jest precyzja", title: "Rynek Wtóry", body: "Matt Kuchnie to również projekty adaptacyjne, wymagające od nas ogromnej precyzji, ze względu na już istniejące otoczenie, które musi idealnie pasować do nowej koncepcji i funkcjonalności. Wymagające projekty, które dają nam jeszcze więcej satysfakcji, ze względu na ich trudność implementacji.", cta: "Zapytaj o projekt" },
    ],
  },
  kitchens: {
    tag: "Nasze specjalizacje",
    title: "Style kuchni",
    items: [
      { title: "Kuchnie Nowoczesne", desc: "Minimalistyczne linie, zaawansowana funkcjonalność i najnowsze technologie. Idealne dla miłośników współczesnego designu.", cta: "Dowiedz się więcej" },
      { title: "Kuchnie Klasyczne", desc: "Ponadczasowa elegancja, szlachetne materiały i dbałość o każdy detal. Kuchnie, które nigdy nie wychodzą z mody.", cta: "Dowiedz się więcej" },
    ],
  },
  contact: {
    tag: "Kontakt",
    title1: "Indywidualne spotkania",
    title2: "projektowe",
    body: "Spotkania odbywają się w naszej przestrzeni projektowej w Warszawie.\n\nKażde spotkanie umawiane jest indywidualnie, dzięki czemu możemy w pełni skupić się na Twoim projekcie i potrzebach.\n\nDokładny adres przekazywany jest po umówieniu spotkania.\n\nElastyczne godziny konsultacji – dopasowane do Ciebie.",
    formTitle: "Umów spotkanie",
    formDesc: "Zostaw numer telefonu i treść wiadomości — oddzwonimy i umówimy dogodny termin.",
    formLabel: "Numer telefonu",
    formPlaceholder: "np. 728 502 812",
    formMessageLabel: "Treść wiadomości",
    formMessagePlaceholder: "Opisz swój projekt, metraż kuchni, styl...",
    formSubmit: "Umów spotkanie",
    formSending: "Wysyłanie...",
    formNote: "Wiadomość zostanie wysłana na adres studio@mattkuchnie.com.pl",
    formErrorPrefix: "Wystąpił błąd: ",
    formErrorSuffix: ". Zadzwoń: 728 502 812",
    formErrorNetwork: "Brak połączenia z serwerem. Zadzwoń: 728 502 812",
    formSuccess: "Dziękujemy za wiadomość!",
    formSuccessDesc: "Skontaktujemy się z Tobą wkrótce i umówimy dogodny termin. Możesz też zadzwonić bezpośrednio: 728 502 812.",
    phone: "Telefon",
    email: "Email",
  },
  footer: {
    tagline: "Indywidualnie projektowane kuchnie na wymiar tworzone z pasją od 2008 roku.",
    navTitle: "Nawigacja",
    contactTitle: "Kontakt",
    rights: "Wszelkie prawa zastrzeżone.",
    links: [
      { label: "O nas", href: "#o-nas" },
      { label: "Oferta", href: "#oferta" },
      { label: "Kuchnie", href: "#kuchnie" },
      { label: "Projekty", href: "#projekty" },
      { label: "Kontakt", href: "#kontakt" },
    ],
  },
  inspirations: {
    tag: "Galeria realizacji",
    title: "Inspiracje",
    titleItalic: "na każdy styl",
    subtitle: "Odkryj kolekcje kuchni, które łączą precyzję wykonania z ponadczasowym designem. Każda aranżacja to unikalna historia — kliknij, aby poznać szczegóły.",
    cta: "Zamów bezpłatną konsultację",
    clickHint: "Kliknij, aby zobaczyć więcej →",
    enquire: "Zapytaj o realizację",
    items: [
      { style: "Minimalistyczny zen", title: "Biel, która zachwyca", description: "Matowe fronty w odcieniu premium white to dowód na to, że prostota może być luksusem. Aksamitna w dotyku powierzchnia pochłania światło i tworzy wyjątkowo spokojną atmosferę. Wyspa z drewnianymi uchwytami Como oak przełamuje chłód bieli ciepłem natury — kuchnia, która zaprasza do gotowania i relaksu jednocześnie.", tags: ["Matt Premium", "Wyspa", "Drewno", "Minimalizm"] },
      { style: "Miejski industrializm", title: "Beton w centrum uwagi", description: "Surowy urok betonu przeniesiony do kuchni — bez kompromisów w kwestii trwałości i estetyki. Fronty z reprodukcją betonu w szarości tworzą przestrzeń o wyraźnym charakterze, idealną do nowoczesnych apartamentów i loftów. Łatwa w utrzymaniu powierzchnia i spójny blat betonowy to połączenie stylu z praktycznością.", tags: ["Beton", "Loft", "Urban", "Wyspa"] },
      { style: "Nordycka odwaga", title: "Czarny charakter", description: "Kuchnia dla tych, którzy wiedzą, czego chcą. Głęboka czerń w matowym lakierze z klasyczną ramką frontów to wyraz miejskiej estetyki i nordyckiej precyzji. Otwarte półki z metalowymi akcesoriami i drewniany blat tworzą przestrzeń pełną osobowości — odważną, a zarazem funkcjonalną na co dzień.", tags: ["Czerń", "Ramka", "Loft", "Półki otwarte"] },
      { style: "Nowoczesna wiejskość", title: "Cottage bez kiczu", description: "Elegancja cottage style w nowoczesnym wydaniu — bez zbędnej ornamentyki, za to z duszą. Białe fronty z pionowymi panelami i drewnianymi uchwytami z litego dębu wprowadzają do kuchni ciepło i autentyczność. Przeszklone szafy górne eksponują ulubione naczynia, a otwarta przestrzeń zachęca do wspólnego gotowania.", tags: ["Cottage", "Dąb", "Przeszklenia", "Biel"] },
      { style: "Designerski połysk", title: "Taupe — odcień luksusu", description: "Wysoki połysk w ciepłym odcieniu taupe to połączenie, które robi wrażenie. Lakierowane fronty z promieniowaniem 1,8 mm krawędzi odbijają światło i nadają kuchni głębi godnej ekskluzywnego wnętrza. Czarny granit na blacie i brązowe metalowe uchwyty dopełniają kompozycję — kuchnia, która jest dziełem sztuki.", tags: ["Wysoki połysk", "Taupe", "Granit", "Luksus"] },
      { style: "Natura i harmonia", title: "Orzech i zieleń", description: "Połączenie ciepłego orzecha Milano z matowymi frontami w kolorze oliwkowej zieleni tworzy kuchnię pełną naturalnej harmonii. Bezuchwytowe szafy wysokie z funkcją push-to-open i wyraźna faktura drewna sprawiają, że przestrzeń oddycha — to wnętrze, które uspokaja i inspiruje do kulinarnych eksperymentów.", tags: ["Orzech", "Zieleń", "Push-to-open", "Natura"] },
    ],
  },
  projectsSection: {
    tag: "Projekty kuchenne od A do Z",
    title: "Projektowanie",
    titleItalic: "i realizacja",
    desc: "Specjalizujemy się w projektowaniu przestrzeni kuchennej od ponad 15 lat, mając na koncie ponad 1000 realizacji. Nie tylko pomożemy Ci z aranżacją, ale także samodzielnie stworzymy meble, aby Twoje wnętrze było nie tylko piękne, ale także praktyczne i wygodne.",
    ctaTitle: "Podobają Ci się projekty?",
    ctaSubtitle: "Stwórzmy coś dopasowanego do Ciebie.",
    ctaDesc: "Umów bezpłatną konsultację i zobacz, co możemy zaprojektować dla Ciebie.",
    ctaBtn: "Umów bezpłatną konsultację",
  },
  sticky: {
    label: "Bezpłatna konsultacja",
    cta: "Zapytaj o projekt",
    hours: "Pon–Pt 8:00–18:00",
  },
  loader: {
    tagline: "Indywidualnie projektowane kuchnie na wymiar · od 2008",
  },
};

const en: Translations = {
  nav: {
    about: "About",
    offer: "Services",
    kitchens: "Kitchens",
    projects: "Projects",
    contact: "Contact",
    callUs: "+48 728 502 812",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  hero: {
    badge1: "Full-service delivery",
    badge2: "Custom-made projects",
    badge3: "Premium quality",
    title1: "Bespoke Kitchen",
    title2: "Furniture",
    subtitle: "Unique kitchen designs — crafted with passion since 2008",
    cta1: "Book a free consultation",
    cta1Subtext: "We will get in touch and arrange a meeting time that suits you.",
    cta2: "Discover us",
    scroll: "Scroll",
  },
  stats: {
    since: "on the market since 2008",
    experience: "15+",
    projects: "1000+",
    satisfaction: "100%",
    yearsLabel: "years of experience",
    projectsLabel: "completed projects",
    satisfactionLabel: "satisfied clients",
  },
  about: {
    tag: "About us",
    title1: "In business",
    title2: "since 2008",
    body1:
      "Matt Kuchnie is a family business comprising experienced designers and a team of skilled installers. Every stage of delivery is a priority — we combine family values with professionalism and expertise so that every client is delighted with both the personal approach and the outstanding final result.",
    body2:
      "“The quality of our projects is backed by the largest kitchen furniture factory in Europe, guaranteeing precision of execution and consistency at the highest level.”",
    cta: "Book a free consultation",
  },
  quality: {
    tag: "Quality",
    title: "Exceptional craftsmanship",
    subtitle: "We are committed to the highest quality and functionality, ensuring our creations serve for years to come",
    items: [
      { title: "Precision craftsmanship", desc: "Every detail perfected to the last millimetre" },
      { title: "Durable materials", desc: "Only certified, top-grade raw materials" },
      { title: "Experienced team", desc: "Over 15 years in the furniture industry" },
      { title: "Quality guarantee", desc: "5-year warranty on every project" },
    ],
  },
  gallery: {
    tag: "Our visualisations",
    title: "Visualisation",
    titleItalic: "gallery",
    subtitle: "Over 1,000 completed projects. Every kitchen tells a unique story.",
    filters: ["All", "Modern", "Classic", "Industrial", "Scandinavian"],
    count: "visualisations",
    categories: ["modern", "classic", "industrial", "scandinavian"],
    ctaTitle: "Do you like these projects?",
    ctaSubtitle: "Let’s create something tailored to you.",
    ctaDesc: "Book a free consultation and see what we can design for you.",
    cta: "Book a free consultation",
    tagline: "Every kitchen tells a unique story.",
  },
  process: {
    tag: "How we work",
    title: "Our process",
    subtitle: "From the first conversation to the finished kitchen — five steps that guarantee a perfect result and complete peace of mind.",
    steps: [
      { num: "01", title: "Free consultation", desc: "We learn your needs and vision", detail: "We meet at our studio or conduct the consultation online. We discuss style, functionality and budget." },
      { num: "02", title: "3D design", desc: "Visualise your dream kitchen", detail: "We create a detailed 3D design with material, colour and appliance selection." },
      { num: "03", title: "Quote & contract", desc: "Transparent pricing, no hidden costs", detail: "You receive a detailed quote. Upon acceptance we sign a contract with a guaranteed delivery date." },
      { num: "04", title: "Production", desc: "Precision manufacturing in a certified factory", detail: "Furniture is produced in a certified factory using only the finest materials." },
      { num: "05", title: "Installation & handover", desc: "Professional installation and technical handover", detail: "Our team installs the kitchen on the agreed date. We carry out a full technical inspection." },
    ],
    ctaCall: "Book a free consultation — in studio or online",
    ctaWrite: "Book a meeting",
  },
  testimonials: {
    tag: "Client reviews",
    title: "What our",
    titleItalic: "clients say",
    aggregate: "Rating",
    clients: "satisfied clients",
    ctaJoin: "Join our community of happy clients",
    items: [
      { name: "Anna K.", location: "Warsaw, Mokotów", type: "Modern kitchen", text: "Working with Matt Kuchnie was an absolute pleasure. From the very first meeting I felt I was in good hands. The 3D design captured exactly what I had dreamed of, and the installation went smoothly without any surprises. The kitchen looks exactly as in the visualisation — actually even better." },
      { name: "Marek & Joanna W.", location: "Kraków, Krowodrza", type: "Classic kitchen with island", text: "We chose Matt Kuchnie after seeing their work on Instagram and we haven't regretted it for a single moment. The team was professional, punctual and incredibly helpful when selecting materials. Our kitchen has become the heart of our home — guests always admire it." },
      { name: "Piotr S.", location: "Wrocław, City Centre", type: "Industrial loft kitchen", text: "I had a very specific vision for a loft-style kitchen and was worried no one could deliver it. Matt Kuchnie not only understood my idea but enriched it with details I hadn't even thought of. The final result exceeded my wildest expectations." },
    ],
  },
  faq: {
    tag: "FAQ",
    title: "Frequently asked questions",
    subtitle: "Find answers to questions about our process, pricing and quality.",
    categories: [
      { id: "koszty", label: "Pricing", color: "#C9A96E" },
      { id: "proces", label: "Process", color: "#8B9E7A" },
      { id: "obszar", label: "Coverage", color: "#7A8B9E" },
      { id: "jakosc", label: "Quality", color: "#9E7A8B" },
    ],
    items: [
      { cat: "koszty", q: "How much does a custom-made kitchen cost?", a: "The cost depends on many factors: size, chosen materials, appliances and design complexity. Our projects start from PLN 20,000. A free consultation will allow us to prepare an accurate quote tailored to your needs and budget." },
      { cat: "koszty", q: "Is the consultation and 3D design free?", a: "The first consultation is completely free. The 3D design is prepared after signing the contract — its cost is included in the project price. We charge no hidden fees." },
      { cat: "proces", q: "How long does it take to complete a custom kitchen?", a: "Standard delivery time is 6 to 10 weeks from signing the contract. This includes the 3D design, furniture production and installation. More complex projects may take longer — we will inform you in advance." },
      { cat: "proces", q: "Do you also handle installation and appliance connection?", a: "Yes, we offer a full-service solution — from design to installation. Our team installs the furniture, connects appliances (oven, dishwasher, fridge) and carries out all necessary finishing work. We collaborate with trusted electricians and plumbers." },
      { cat: "obszar", q: "What areas do you cover?", a: "We carry out projects throughout Poland, with a particular focus on Warsaw and the surrounding area (within 100 km). For projects outside this area, travel costs are added and communicated upfront." },
      { cat: "jakosc", q: "What warranty do you offer on kitchen furniture?", a: "We provide a 5-year warranty on all our kitchen furniture. The warranty covers material and manufacturing defects. After the warranty period we offer a paid after-sales service." },
      { cat: "proces", q: "Can I make changes to the design after it has been approved?", a: "Minor changes are possible until the design is sent to production. After that stage, changes may incur additional costs and extend the delivery time. That is why we strive to perfect every detail before final approval." },
      { cat: "jakosc", q: "What materials do you use for your furniture?", a: "We use only certified E1-class materials (low formaldehyde emission). Fronts are made from lacquered MDF, veneer or HPL laminate. Worktops are available in granite, quartzite, Corian or laminate. All hardware comes from renowned manufacturers: Blum, Hettich, Häfele." },
    ],
    ctaLabel: "Have another question?",
    ctaText: "Ask a question",
  },
  brands: {
    tag: "Our partners",
    title: "We work with",
    titleAccent: "the best",
    subtitle: "Our furniture is made exclusively from materials and hardware by renowned European manufacturers",
    badges: ["Certified materials", "5-year warranty", "European production", "Quality certificates"],
  },
  partners: {
    tag: "Partners & collaboration",
    title1: "German quality",
    title2: "at the best price",
    body: "Our partnership with a German factory — a world leader in kitchen furniture production for many years — allows us to create spaces of the highest standard, delivering projects for even the most demanding clients. German-made furniture combines elegant design with outstanding functionality, which is essential when it comes to kitchen furniture.",
    points: ["Partnership with a European market leader", "Highest quality materials", "Guaranteed durability and functionality"],
  },
  market: {
    tag: "Market",
    title: "Primary & secondary market",
    subtitle: "We deliver comprehensive projects for new developer spaces as well as adaptations and renovations",
  },
  offer: {
    tag: "Services",
    title: "What we offer",
    items: [
      { num: "01", tag: "End-to-end delivery", title: "Primary market", body: "We deliver projects in virtually any configuration, fully tailored to our clients' requirements — so-called Built to Suit. Such projects are carried out on the primary market, where we can align ourselves with the entire design process. This means our clients avoid additional costs and we often achieve savings.", cta: "Enquire about a project" },
      { num: "02", tag: "Precision is paramount", title: "Secondary market", body: "Matt Kuchnie also handles adaptive projects, requiring extreme precision due to the existing surroundings that must perfectly match the new concept and functionality. These demanding projects give us even greater satisfaction because of the complexity of their implementation.", cta: "Enquire about a project" },
    ],
  },
  kitchens: {
    tag: "Our specialisations",
    title: "Kitchen styles",
    items: [
      { title: "Modern kitchens", desc: "Minimalist lines, advanced functionality and the latest technologies. Perfect for lovers of contemporary design.", cta: "Learn more" },
      { title: "Classic kitchens", desc: "Timeless elegance, noble materials and attention to every detail. Kitchens that never go out of style.", cta: "Learn more" },
    ],
  },
  contact: {
    tag: "Contact",
    title1: "Individual design",
    title2: "consultations",
    body: "Meetings are held at our design studio in Warsaw.\n\nEvery meeting is arranged individually, allowing us to fully focus on your project and needs.\n\nThe exact address is provided once a meeting has been arranged.\n\nFlexible consultation hours – adapted to your schedule.",
    formTitle: "Book a meeting",
    formDesc: "Leave your phone number and a message — we will call back and arrange a convenient time.",
    formLabel: "Phone number",
    formPlaceholder: "e.g. +48 728 502 812",
    formMessageLabel: "Message",
    formMessagePlaceholder: "Describe your project, kitchen size, style...",
    formSubmit: "Book a meeting",
    formSending: "Sending...",
    formNote: "Your message will be sent to studio@mattkuchnie.com.pl",
    formErrorPrefix: "An error occurred: ",
    formErrorSuffix: ". Please call: 728 502 812",
    formErrorNetwork: "No server connection. Please call: 728 502 812",
    formSuccess: "Thank you!",
    formSuccessDesc: "We will get back to you shortly and arrange a convenient time. You can also call us directly: 728 502 812.",
    phone: "Phone",
    email: "Email",
  },
  footer: {
    tagline: "Individually designed bespoke kitchen furniture crafted with passion since 2008.",
    navTitle: "Navigation",
    contactTitle: "Contact",
    rights: "All rights reserved.",
    links: [
      { label: "About", href: "#o-nas" },
      { label: "Services", href: "#oferta" },
      { label: "Kitchens", href: "#kuchnie" },
      { label: "Projects", href: "#projekty" },
      { label: "Contact", href: "#kontakt" },
    ],
  },
  inspirations: {
    tag: "Gallery",
    title: "Inspirations",
    titleItalic: "for every style",
    subtitle: "Discover kitchen collections that combine precision craftsmanship with timeless design. Every arrangement tells a unique story — click to explore the details.",
    cta: "Book a free consultation",
    clickHint: "Click to see more →",
    enquire: "Enquire about this style",
    items: [
      { style: "Minimalist zen", title: "White that captivates", description: "Matte fronts in a premium white hue prove that simplicity can be luxury. The velvety surface absorbs light and creates an exceptionally calm atmosphere. The island with Como oak wooden handles breaks the coolness of white with the warmth of nature — a kitchen that invites both cooking and relaxation.", tags: ["Matt Premium", "Island", "Wood", "Minimalism"] },
      { style: "Urban industrialism", title: "Concrete in focus", description: "The raw charm of concrete brought into the kitchen — without compromise on durability or aesthetics. Concrete-reproduction fronts in grey create a space with a distinct character, ideal for modern apartments and lofts. The easy-to-maintain surface and matching concrete worktop combine style with practicality.", tags: ["Concrete", "Loft", "Urban", "Island"] },
      { style: "Nordic boldness", title: "Black character", description: "A kitchen for those who know what they want. Deep black in a matte lacquer with classic framed fronts expresses urban aesthetics and Nordic precision. Open shelves with metal accessories and a wooden worktop create a space full of personality — bold yet functional every day.", tags: ["Black", "Frame", "Loft", "Open shelves"] },
      { style: "Modern rusticity", title: "Cottage without kitsch", description: "Cottage style elegance in a modern edition — without unnecessary ornamentation, but with soul. White fronts with vertical panels and solid oak wooden handles bring warmth and authenticity to the kitchen. Glazed upper cabinets display favourite dishes, and the open space encourages cooking together.", tags: ["Cottage", "Oak", "Glazing", "White"] },
      { style: "Designer gloss", title: "Taupe — the shade of luxury", description: "High gloss in a warm taupe tone is a combination that makes an impression. Lacquered fronts with 1.8 mm edge radiation reflect light and give the kitchen a depth worthy of an exclusive interior. Black granite on the worktop and brown metal handles complete the composition — a kitchen that is a work of art.", tags: ["High gloss", "Taupe", "Granite", "Luxury"] },
      { style: "Nature and harmony", title: "Walnut and green", description: "The combination of warm Milano walnut with matte fronts in olive green creates a kitchen full of natural harmony. Handle-free tall cabinets with push-to-open and the distinct wood grain make the space breathe — an interior that calms and inspires culinary experiments.", tags: ["Walnut", "Green", "Push-to-open", "Nature"] },
    ],
  },
  projectsSection: {
    tag: "Kitchen projects from A to Z",
    title: "Design",
    titleItalic: "& realisation",
    desc: "We have been specialising in kitchen design for over 15 years, with more than 1,000 completed projects. We not only help you with the layout but also manufacture the furniture ourselves, so your interior is both beautiful and practical.",
    ctaTitle: "Do you like these projects?",
    ctaSubtitle: "Let\u2019s create something tailored to you.",
    ctaDesc: "Book a free consultation and see what we can design for you.",
    ctaBtn: "Book a free consultation",
  },
  sticky: {
    label: "Free consultation",
    cta: "Enquire about a project",
    hours: "Mon–Fri 8:00–18:00",
  },
  loader: {
    tagline: "Individually designed bespoke kitchens · since 2008",
  },
};

export const translations: Record<Lang, Translations> = { pl, en };

interface LanguageContextValue {
  lang: Lang;
  t: Translations;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "pl",
  t: pl,
  setLang: () => {},
  toggleLang: () => {},
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem("matt-lang") as Lang;
      return saved === "en" ? "en" : "pl";
    } catch {
      return "pl";
    }
  });

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try { localStorage.setItem("matt-lang", l); } catch {}
  }, []);

  const toggleLang = useCallback(() => {
    setLang(lang === "pl" ? "en" : "pl");
  }, [lang, setLang]);

  // Synchronize <html lang> attribute for SEO and accessibility
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, t: translations[lang], setLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
