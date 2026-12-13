/**
 * Every word on the page.
 *
 * Kept in one file on purpose: editing copy should not mean touching markup,
 * and a sentence that lives on its own is a sentence anyone can change.
 *
 * The shape mirrors carlbomsdata/rowmantic-print-web. The fields the shared
 * components read — brand, home, other, alternates, meta, nav, contact, form,
 * footer — are named the same in both repositories, which is what lets
 * Base.astro, Nav.astro, Footer.astro and ContactForm.astro be identical files.
 * The section fields below them are this site's own, because the two sites sell
 * different things and therefore have different sections.
 *
 * The site is Swedish only. `other` and `alternates` are the hooks a second
 * language would use; leaving them out is what makes the language toggle and
 * the hreflang tags not render.
 */

export type Lang = 'sv';

export const SITE_NAME = 'Carlboms Data AB';
export const EMAIL = 'hello@carlbomsdata.se';
export const ORG_NUMBER = '559494-0461';
export const VAT_NUMBER = 'SE559494046101';
export const FOUNDER = 'Tobias Carlbom';

/**
 * The Anvil app, which forwards to SMTP2Go.
 *
 * SOURCE rides along so this site and the Rowmantic Print page can be told
 * apart in the inbox: without it both arrive as the same "Förfrågan från …".
 */
export const FORM_API = 'https://carlbomsdata-form-submission.anvil.app/_/api/contact';
export const LIKES_API = 'https://like-counter.anvil.app/_/api/likes';
export const SOURCE = 'carlbomsdata';

export interface NavLink {
  href: string;
  label: string;
}

export interface FooterColumn {
  title: string;
  /** An item without an href is plain text — an address is not a link. */
  items: { label: string; href?: string }[];
}

export interface Copy {
  lang: Lang;
  htmlLang: string;
  /** The brand word in the header and the footer. */
  brand: string;
  /** Where the brand word links. */
  home: string;
  /** The other language, when there is one. Absent here. */
  other?: { href: string; label: string };
  /** hreflang tags, when the page exists in more than one language. Absent here. */
  alternates?: { hreflang: string; href: string }[];

  meta: { title: string; description: string };
  nav: { links: NavLink[]; cta: string; ctaHref: string; tools?: string; toolsHref?: string; overviewServices?: string; overviewReferences?: string; overviewTools?: string; toolsSections?: NavLink[] };

  hero: {
    title: string;
    lead: string;
    cta: string;
    ctaHref: string;
    ctaSecondary: string;
    ctaSecondaryHref: string;
  };
  services: {
    title: string;
    items: { slug: string; icon: string; title: string; body: string; chips: string[] }[];
  };
  reasons: {
    title: string;
    items: { title: string; body: string }[];
  };
  cases: {
    title: string;
    labels: { tech: string; challenge: string; solution: string; result: string };
    items: {
      slug: string;
      category: string;
      client: string;
      title: string;
      tech: string[];
      challenge: string;
      solution: string;
      result: string;
    }[];
  };
  about: {
    title: string;
    body: string[];
    sign: { greeting: string; name: string; role: string };
  };

  contact: {
    /** The section's anchor, without the hash. An address, not copy. */
    id: string;
    heading: string;
    lead: string;
    rows: { icon: string; label: string; value: string; href?: string }[];
  };
  form: {
    name: string;
    company: string;
    email: string;
    message: string;
    placeholder: string;
    submit: string;
    sending: string;
    success: string;
    errorBefore: string;
    errorAfter: string;
    note: string;
  };
  footer: {
    tagline: string;
    columns: FooterColumn[];
    legal: string;
    note: string;
  };
  notFound: { code: string; title: string; body: string; cta: string };
}

// The anchors are the ones the live site already publishes. They are addresses,
// not copy: a link someone sent last month should not stop working because a
// section was renamed.
const sv: Copy = {
  lang: 'sv',
  htmlLang: 'sv',
  brand: 'Carlboms Data',
  home: '/',

  meta: {
    title: 'Carlboms Data AB – Systemintegration, IT och automation',
    description:
      'Jag hjälper tillverkningsföretag i hela Sverige med MES/ERP-integration och ' +
      'specialutvecklade verktyg som får IT och automation att fungera tillsammans.',
  },

  nav: {
    links: [
      { href: '/#tjanster', label: 'Tjänster' },
      { href: '/#referenser', label: 'Referenser' },
      { href: '/#om', label: 'Om mig' },
    ],
    cta: 'Boka rådgivning',
    ctaHref: '/#kontakt',
    tools: 'Verktyg',
    toolsHref: '/tools',
    overviewServices: 'Alla tjänster',
    overviewReferences: 'Alla referenser',
    overviewTools: 'Alla verktyg',
    toolsSections: [
      { href: '/tools/#ai', label: 'AI' },
      { href: '/tools/#webbappar', label: 'Webbappar' },
      { href: '/tools/#program', label: 'Program' },
      { href: '/tools/#kommersiellt', label: 'Kommersiellt' },
    ],
  },

  hero: {
    title: 'Systemintegration för tillverkningsindustrin',
    lead:
      'Jag hjälper tillverkningsföretag med MES/ERP-integration, systemintegration och ' +
      'specialutvecklade verktyg. Carlboms Data AB är baserat i Lund och arbetar med kunder i hela Sverige.',
    cta: 'Boka ett rådgivningssamtal',
    ctaHref: '#kontakt',
    ctaSecondary: 'Se tjänster',
    ctaSecondaryHref: '#tjanster',
  },

  services: {
    title: 'Mina tjänster',
    items: [
      {
        icon: 'git-merge',
        slug: 'mes-erp-integration',
        title: 'MES/ERP-integration',
        body:
          'Jag kopplar samman produktionssystem, affärssystem och databaser så att ' +
          'informationen flödar automatiskt mellan systemen.',
        chips: ['MES / ERP', 'T-SQL', 'HTTP / REST', 'ODBC'],
      },
      {
        icon: 'cpu',
        slug: 'codesys-programmering',
        title: 'Automation & PLC',
        body:
          'Jag programmerar, felsöker och optimerar styrsystem för en stabil och effektiv ' +
          'produktion.',
        chips: ['CODESYS', 'Structured Text', 'J1939', 'CAN'],
      },
      {
        icon: 'monitor',
        slug: 'scada-hmi',
        title: 'HMI, SCADA & övervakning',
        body:
          'Jag utvecklar operatörsgränssnitt och övervakning som ger rätt information till ' +
          'rätt person.',
        chips: ['WinCC', 'FUXA', 'Webb-HMI', 'Grafana'],
      },
      {
        icon: 'code',
        slug: 'specialutvecklade-verktyg',
        title: 'Specialutvecklade verktyg',
        body: 'Jag utvecklar verktyg för de behov där standardlösningar inte räcker.',
        chips: ['C# / .NET', 'Python', 'JavaScript', 'SQL'],
      },
      {
        icon: 'shield-check',
        slug: 'natverk-fjarratkomst',
        title: 'Nätverk & fjärråtkomst',
        body:
          'Jag skapar säker fjärråtkomst till maskiner och produktionssystem så att ' +
          'felsökning kan göras utan onödiga resor.',
        chips: ['WireGuard', 'VLAN', 'SSH', 'DNS'],
      },
      {
        icon: 'search',
        slug: 'felsokning-optimering',
        title: 'Felsökning & optimering',
        body: 'Jag hittar grundorsaken till problemen — även när flera system är inblandade.',
        chips: ['Root-cause-analys', 'Prestanda', 'Kodgranskning', 'Logganalys'],
      },
      {
        icon: 'monitor',
        slug: 'modernisering-industrisystem',
        title: 'Modernisering & virtualisering',
        body: 'Jag undersöker hur äldre industrisystem och programvara kan bevaras på ny hårdvara.',
        chips: ['Windows XP Embedded', 'VMware', 'Virtualisering'],
      },
      {
        icon: 'git-merge',
        slug: 'industriell-etikettutskrift',
        title: 'Industriell etikettutskrift',
        body: 'Jag integrerar etikettutskrift med befintliga produktionssystem och affärssystem.',
        chips: ['Etikettmallar', 'ERP / MES', 'SQL / REST'],
      },
    ],
  },

  reasons: {
    title: 'Varför Carlboms Data',
    items: [
      {
        title: 'Både IT och automation',
        body:
          'Jag får IT och automation att fungera tillsammans, eftersom jag arbetar i båda ' +
          'världarna. Jag förstår hela kedjan och kan bygga lösningen mellan produktionen och ' +
          'affärssystemet.',
      },
      {
        title: 'En kontakt genom hela uppdraget',
        body:
          'Ni har direktkontakt med den som analyserar, utvecklar och testar lösningen.',
      },
      {
        title: 'Ingen leverantörsinlåsning',
        body:
          'Inga onödiga plattformar eller svarta lådor. När jag utvecklar något specifikt för ' +
          'er äger ni normalt källkoden.',
      },
    ],
  },

  cases: {
    title: 'Referenser',
    labels: {
      tech: 'Tekniker',
      challenge: 'Utmaningen',
      solution: 'Lösningen',
      result: 'Resultatet',
    },
    items: [
      {
        slug: 'overvakning-industrifordon',
        category: 'Övervakning & loggning',
        client: 'Tillverkare av tunga industrifordon',
        title: 'Full koll på tunga fordon.',
        tech: ['Node-RED', 'JavaScript', 'J1939 CAN', 'CODESYS', 'Webb-HMI', 'Grafana', 'WireGuard'],
        challenge:
          'Tunga fordon användes i gruvor och smältverk utan samlad övervakning eller ' +
          'historisk loggning. Problem upptäcktes först när något redan hade gått fel.',
        solution:
          'Jag byggde ett webbaserat system för övervakning och loggning. Driftstatus, larm ' +
          'och styrning blev tillgängliga direkt i webbläsaren, oavsett var fordonet befann sig.',
        result:
          'Problem kunde upptäckas tidigare och planeras innan de ledde till kostsamma ' +
          'produktionsstopp. Samtidigt sparades driftdata för analys och uppföljning.',
      },
      {
        slug: 'virtualisering-visionsystem',
        category: 'Modernisering & virtualisering',
        client: 'Tillverkningsföretag med äldre visionsystem',
        title: 'Ett äldre visionsystem i fortsatt drift.',
        tech: [
          'VMware Workstation',
          'Windows XP Embedded',
          'GigE Vision',
          'WAGO PLC',
          'MOXA NPort',
          'Seriell kommunikation',
        ],
        challenge:
          'Ett äldre visionsystem stod stilla efter att industridatorns moderkort gått ' +
          'sönder. Reservdelar gick inte längre att få tag på från leverantören.',
        solution:
          'Jag återskapade den befintliga systemmiljön som en virtuell maskin och flyttade ' +
          'den till ny hårdvara.',
        result:
          'Visionsystemet är åter i drift utan att kunden behövde ersätta den befintliga ' +
          'applikationen eller automationsutrustningen.',
      },
      {
        slug: 'saker-fjarratkomst',
        category: 'Säker fjärråtkomst',
        client: 'Industriföretag med geografiskt spridda anläggningar',
        title: 'Närhet på distans för snabbare felsökning.',
        tech: ['WireGuard', 'VLAN', 'SSH', 'DNS', 'Bash'],
        challenge:
          'När ett fel uppstod behövde en tekniker resa till anläggningen för att felsöka på ' +
          'plats. Det gjorde varje insats både dyr och långsam.',
        solution:
          'Jag satte upp en säker fjärranslutning som gav teknikerna tillgång till ' +
          'utrustningen direkt från kontoret.',
        result:
          'En felsökning som tidigare krävde en hel resdag kunde genomföras på cirka ' +
          '15 minuter.',
      },
      {
        slug: 'etikettutskrift-lager',
        category: 'Lagerautomation',
        client: 'Tillverkningsföretag med lagerverksamhet',
        title: 'Rätt etikett på rätt plats — varje gång.',
        tech: ['C# / .NET', 'Python', 'C++', 'T-SQL', 'ODBC', 'HTTP / REST'],
        challenge:
          'Tre olika system användes för etikettutskrift. Fel etikett kunde hamna på fel ' +
          'produkt, vilket orsakade reklamationer och försenade leveranser.',
        solution:
          'Jag ersatte de separata flödena med ett integrerat system som automatiskt hämtade ' +
          'rätt information och skrev ut rätt etikett för varje produkt. Användarna fick också ' +
          'ett verktyg för att själva skapa och ändra etikettmallar.',
        result:
          'Ett enda system gav bättre spårbarhet, färre felmärkningar och möjlighet att skapa ' +
          'nya etiketter direkt när behovet uppstod.',
      },
      {
        slug: 'optimering-styrsystem',
        category: 'Optimering',
        client: 'Svensk kabeltillverkare',
        title: 'Nytt liv i gamla styrsystem.',
        tech: ['C# / .NET', 'WPF', 'ODBC'],
        challenge:
          'Ett egenutvecklat styrsystem hade blivit så långsamt att det påverkade produktionen.',
        solution: 'Jag optimerade den befintliga koden i stället för att ersätta hela systemet.',
        result:
          'Styrsystemet blev snabbt och responsivt igen och sparade kunden flera timmar varje dag.',
      },
    ],
  },

  about: {
    title: 'Om Carlboms Data',
    body: [
      'Jag heter Tobias Carlbom och började min yrkesbana som IT-tekniker inom tillverkningsindustrin. ' +
        'Med tiden lärde jag mig programmering och gick vidare till att arbeta med automation ' +
        'och mjukvaruutveckling.',
      'I dag driver jag eget företag och hjälper industriföretag med mjukvaruutveckling och ' +
        'systemintegration. Det kan handla om att koppla samman maskiner och affärssystem, ta ' +
        'bort manuella arbetsmoment eller utveckla verktyg som inte går att köpa färdiga.',
      'Jag är glad att jag hann bygga upp erfarenhet inom både IT och programmering innan ' +
        'dagens AI-verktyg slog igenom. I dag använder jag AI flitigt, vilket har förändrat ' +
        'mitt arbetssätt och ökat min produktivitet kraftigt.',
    ],
    sign: {
      greeting: 'Vänliga hälsningar,',
      name: FOUNDER,
      role: 'Grundare · Carlboms Data AB · Lund',
    },
  },

  contact: {
    id: 'kontakt',
    heading: 'Kontakt',
    lead:
      'Hör av er så pratar vi om hur jag kan få era system att samarbeta bättre. Carlboms ' +
      'Data är baserat i Lund och arbetar på distans med kunder i hela Sverige.',
    rows: [
      { icon: 'mail', label: 'E-post', value: EMAIL, href: `mailto:${EMAIL}` },
      { icon: 'pin', label: 'Plats', value: 'Lund, Sverige.' },
    ],
  },

  form: {
    name: 'Namn',
    company: 'Företag',
    email: 'E-post',
    // The label asks for a problem, not a subject line. 02-voice.md §2.3.
    message: 'Beskriv er utmaning',
    placeholder:
      'T.ex. "Vi hämtar produktionsdata manuellt från maskinerna och matar in den i ' +
      'affärssystemet för hand."',
    submit: 'Skicka',
    // Reuse the microcopy, do not write new. 02-voice.md §2.9.
    sending: 'Skickar…',
    success: 'Tack! Jag hör av mig inom kort.',
    errorBefore: 'Något gick fel. Försök igen eller maila ',
    errorAfter: '.',
    note:
      'Era uppgifter används endast för att återkomma om er förfrågan. Inga nyhetsbrev och ' +
      'inga tredjeparter.',
  },

  footer: {
    tagline: `Org.nr ${ORG_NUMBER}\nMomsreg.nr ${VAT_NUMBER}\nLund, Sverige`,
    columns: [
      {
        title: 'Innehåll',
        items: [
          { label: 'Mina tjänster', href: '#tjanster' },
          { label: 'Varför Carlboms Data', href: '#varfor' },
          { label: 'Referenser', href: '#referenser' },
          { label: 'Om Carlboms Data', href: '#om' },
          { label: 'Kontakt', href: '#kontakt' },
        ],
      },
      {
        title: 'Kontakt',
        items: [{ label: EMAIL, href: `mailto:${EMAIL}` }],
      },
      {
        title: 'Projekt',
        items: [
          { label: 'WinQuick — Windows på Mac ↗', href: 'https://winquick.io' },
          { label: 'Källkod på GitHub ↗', href: 'https://github.com/carlbomsdata/website' },
        ],
      },
    ],
    legal: 'Carlboms Data AB',
    note: 'Cookiefri sajt · ingen spårning',
  },

  notFound: {
    code: '404',
    title: 'Sidan kunde inte hittas.',
    body: 'Sidan ni letade efter finns inte längre eller har flyttats.',
    cta: 'Tillbaka till startsidan',
  },
};

export const copy: Record<Lang, Copy> = { sv };

export interface ServiceDetail {
  title: string;
  description: string;
  lead: string;
  deliverables: string[];
  question: string;
  answer: string;
  cases: string[];
  related: string[];
  product?: { name: string; body: string };
  /** Own tools shown as evidence, by key in src/tools.ts. */
  tools?: string[];
}

export interface CaseDetail {
  title: string;
  description: string;
  context: string;
  services: string[];
}

export const serviceDetails: Record<string, ServiceDetail> = {
  "mes-erp-integration": {
    "title": "MES- och ERP-integration för tillverkningsindustrin",
    "description": "Koppla samman MES, ERP, maskiner och databaser. Carlboms Data i Lund utvecklar integrationer för tillverkningsföretag i Sverige.",
    "lead": "Jag hjälper er att få produktionssystem och affärssystem att utbyta information utan manuell dubbelregistrering. Integrationen anpassas till de system och gränssnitt ni redan har.",
    "deliverables": [
      "Kartlägga dataflöden, systemversioner och tillgängliga gränssnitt innan implementation.",
      "Läsa och överföra information via dokumenterade REST-API:er, SQL och ODBC när systemen stödjer det.",
      "Utveckla och testa automatiserade flöden för exempelvis orderdata, produktionsrapportering eller etikettunderlag.",
      "Planera felhantering, loggning och överlämning så att lösningen går att förvalta."
    ],
    "question": "Hur ansluts äldre system?",
    "answer": "Det beror på vilka gränssnitt, databaser och versioner som finns. Jag börjar med att undersöka dessa innan jag föreslår en lösning.",
    "cases": [
      "etikettutskrift-lager"
    ],
    "tools": ["opclogger"],
    "related": [
      "industriell-etikettutskrift",
      "specialutvecklade-verktyg"
    ]
  },
  "codesys-programmering": {
    "title": "CODESYS-programmering och felsökning av PLC",
    "description": "PLC-programmering i CODESYS, Structured Text och CAN/J1939 för industrimaskiner. Carlboms Data, Lund.",
    "lead": "Jag hjälper maskinbyggare och tillverkningsföretag med programmering, felsökning och förbättring av befintliga styrsystem. CODESYS, Structured Text och CAN-baserad kommunikation är tekniker jag arbetar med.",
    "deliverables": [
      "Utveckla och ändra PLC-program i befintliga automationsprojekt.",
      "Analysera kommunikationsproblem på CAN-buss och J1939 i mobila industrimaskiner.",
      "Undersöka styrlogik, signaler, fel och gränssnitt mot operatörssystem.",
      "Planera provning tillsammans med er, utifrån maskinens risker och förutsättningar."
    ],
    "question": "Kan ni arbeta vidare med ett befintligt PLC-program?",
    "answer": "Ja, när projektfiler, rätt utvecklingsmiljö och åtkomst finns tillgängliga. Systemversion, hårdvara och säkerhetskrav behöver verifieras i varje uppdrag.",
    "cases": [
      "overvakning-industrifordon"
    ],
    "tools": ["dbc-matrix-viewer", "pneumatic-calculator"],
    "related": [
      "scada-hmi",
      "felsokning-optimering"
    ]
  },
  "scada-hmi": {
    "title": "HMI, SCADA och industriell övervakning",
    "description": "Utveckling och förbättring av operatörsgränssnitt, SCADA, webb-HMI och driftövervakning för industrin.",
    "lead": "Jag utvecklar operatörsgränssnitt och övervakning som gör driftstatus, larm och historik tillgängliga för rätt person. Det kan vara ett befintligt HMI eller en kompletterande webbaserad lösning.",
    "deliverables": [
      "Utveckla och förbättra operatörsgränssnitt.",
      "Samla och visa driftdata och larm från maskiner och produktionssystem.",
      "Skapa överblick över historiska mätvärden och händelser för felsökning.",
      "Utreda integration med befintliga styrsystem och val av visualiseringslösning."
    ],
    "question": "Vilka tekniker arbetar du med?",
    "answer": "Bland annat WinCC, FUXA, webb-HMI, Grafana och Node-RED. Val av teknik utgår från er anläggning och befintliga system.",
    "cases": [
      "overvakning-industrifordon"
    ],
    "tools": ["opclogger", "e-designer2citect", "dbf-editor"],
    "related": [
      "codesys-programmering",
      "natverk-fjarratkomst"
    ]
  },
  "specialutvecklade-verktyg": {
    "title": "Specialutvecklad programvara för tillverkningsindustrin",
    "description": "Kundanpassade verktyg i C#/.NET, Python, JavaScript och SQL för produktion, lager och industriell IT.",
    "lead": "Jag utvecklar programvara när en standardlösning inte räcker eller när befintliga system behöver kompletteras. Det kan handla om att automatisera en manuell process, koppla ihop två system eller skapa ett verktyg för operatörer och tekniker.",
    "deliverables": [
      "Kartlägga problemet, användarnas arbetsflöde och vilka system verktyget måste samverka med.",
      "Utveckla applikationer och integrationsverktyg i bland annat C#/.NET, Python, JavaScript och SQL.",
      "Testa mot överenskomna krav och dokumentera lösningen för överlämning.",
      "Förbättra befintlig kod när det är mer ändamålsenligt än att bygga nytt."
    ],
    "question": "Måste vi byta ut våra befintliga system?",
    "answer": "Nej, inte nödvändigtvis. Jag undersöker om det går att komplettera dem med ett avgränsat verktyg eller en integration.",
    "cases": [
      "optimering-styrsystem",
      "etikettutskrift-lager"
    ],
    "tools": ["winquick", "glass-kiosk"],
    "related": [
      "mes-erp-integration",
      "felsokning-optimering"
    ]
  },
  "natverk-fjarratkomst": {
    "title": "Säker fjärråtkomst till industrimaskiner",
    "description": "Fjärråtkomst, WireGuard VPN och industriell nätverksintegration för service av maskiner och produktionssystem.",
    "lead": "Jag hjälper industriföretag att skapa kontrollerad fjärråtkomst till maskiner och anläggningar. Målet är att tekniker ska kunna felsöka utan onödiga resor, med en lösning anpassad till nätverket och verksamhetens säkerhetskrav.",
    "deliverables": [
      "Kartlägga befintliga nätverk, användare och åtkomstbehov.",
      "Utforma VPN-baserad fjärråtkomst med exempelvis WireGuard och lämplig nätverkssegmentering.",
      "Verifiera kommunikation till den utrustning som tekniker behöver nå.",
      "Dokumentera anslutning och förvaltning samt testa åtkomst tillsammans med er."
    ],
    "question": "Behöver maskinen exponeras direkt mot internet?",
    "answer": "Nej, utgångspunkten är att undvika direkt exponering och i stället använda kontrollerad åtkomst. Den slutliga lösningen måste bedömas mot nätverks- och säkerhetskraven.",
    "cases": [
      "saker-fjarratkomst"
    ],
    "related": [
      "scada-hmi",
      "felsokning-optimering"
    ]
  },
  "felsokning-optimering": {
    "title": "Felsökning och optimering av industriella IT- och styrsystem",
    "description": "Grundorsaksanalys, kodgranskning och prestandafelsökning av industriella system, programvara och kommunikation.",
    "lead": "När flera system samverkar är det inte alltid tydligt var ett fel uppstår. Jag hjälper till att undersöka hela kedjan, från kommunikation och databaser till applikationer och styrsystem.",
    "deliverables": [
      "Kartlägga felbild, beroenden och när problemet uppstår.",
      "Analysera loggar, kod, kommunikation och prestanda.",
      "Avgränsa grundorsaken och föreslå riktade åtgärder.",
      "Verifiera åtgärden i en lämplig testmiljö eller tillsammans med er."
    ],
    "question": "Måste ett långsamt system ersättas?",
    "answer": "Inte alltid. Det kan räcka att optimera befintlig kod eller åtgärda en flaskhals. Först behöver vi fastställa vad som orsakar problemet.",
    "cases": [
      "optimering-styrsystem",
      "virtualisering-visionsystem"
    ],
    "related": [
      "modernisering-industrisystem",
      "codesys-programmering"
    ]
  },
  "modernisering-industrisystem": {
    "title": "Virtualisering av äldre industridatorer och Windows XP",
    "description": "Modernisera äldre industrisystem och undersök möjligheten att virtualisera Windows XP Embedded på ny hårdvara.",
    "lead": "När en äldre industridator går sönder kan det vara svårt eller dyrt att ersätta hela systemet. Jag undersöker om befintlig programvara kan bevaras genom virtualisering, migrering eller riktade förbättringar.",
    "deliverables": [
      "Inventera operativsystem, diskar, licenser, drivrutiner och beroenden till fysisk utrustning.",
      "Bedöma om en befintlig fysisk miljö kan återskapas som virtuell maskin.",
      "Kontrollera nätverks- och seriekommunikation, gränssnitt och funktion före övergång.",
      "Planera säkerhetskopiering, återställning och isolering av operativsystem som saknar säkerhetsstöd."
    ],
    "question": "Går det alltid att virtualisera en industridator?",
    "answer": "Nej. Tidkritiska funktioner, specialkort, licenser, drivrutiner och externa gränssnitt kan begränsa möjligheten. Därför behöver varje system undersökas och provas.",
    "cases": [
      "virtualisering-visionsystem",
      "optimering-styrsystem"
    ],
    "tools": ["vhdx2vmdk", "mjolnirvss"],
    "related": [
      "felsokning-optimering",
      "specialutvecklade-verktyg"
    ]
  },
  "industriell-etikettutskrift": {
    "title": "Automatiserad etikettutskrift i produktion och lager",
    "product": {
      "name": "Rowmantic Print",
      "body": "Rowmantic Print är mitt egenutvecklade system för etikettutskrift i produktion. Det omfattar en etikettdesigner, en utskriftstjänst och ett administrationsverktyg."
    },
    "description": "Integrera etikettutskrift med affärssystem, produktionssystem och databaser. Utveckling och anpassning för industrin.",
    "lead": "Jag hjälper tillverkningsföretag att automatisera etikettutskrift så att rätt information hämtas och rätt etikett skrivs ut för varje produkt. Lösningen anpassas till befintliga dataflöden, etikettmallar och skrivare.",
    "deliverables": [
      "Kartlägga vilka system som tillhandahåller produkt- och orderinformation.",
      "Integrera utskriftsflöden med befintliga applikationer, API:er eller databaser.",
      "Utveckla etikettmallar och verktyg för att hantera dem.",
      "Testa att utskriften innehåller rätt uppgifter i de situationer som förekommer i produktion och lager."
    ],
    "question": "Kan vi automatisera utskrifter från befintligt affärssystem?",
    "answer": "Ja, om nödvändig information kan nås på ett lämpligt sätt. Jag undersöker era gränssnitt, mallar, skrivare och krav innan en lösning föreslås.",
    "cases": [
      "etikettutskrift-lager"
    ],
    "tools": ["rowmantic-print"],
    "related": [
      "mes-erp-integration",
      "specialutvecklade-verktyg"
    ]
  }
};

export const caseDetails: Record<string, CaseDetail> = {
  "overvakning-industrifordon": {
    "title": "Webbaserad övervakning och loggning av tunga industrifordon",
    "description": "Kundcase: övervakning av industrifordon med J1939 CAN, CODESYS, Node-RED, webb-HMI och Grafana. Åtgärder kunde planeras innan problemen ledde till produktionsstopp.",
    "context": "Projektet visar hur data från mobila industrimaskiner kan göras tillgänglig i ett webbaserat gränssnitt utan att tekniker behöver vara vid fordonet. Historik är särskilt värdefull när ett intermittent problem inte går att återskapa på begäran.",
    "services": [
      "codesys-programmering",
      "scada-hmi",
      "natverk-fjarratkomst"
    ]
  },
  "virtualisering-visionsystem": {
    "title": "Virtualisering av ett äldre visionsystem med Windows XP Embedded",
    "description": "Kundcase: återställning av ett visionsystem på ny hårdvara genom virtualisering av en äldre Windows XP Embedded-miljö när moderkortet gått sönder.",
    "context": "En ny dator löser inte automatiskt problemet när applikationen och kringutrustningen bygger på en äldre systemmiljö. I det här projektet bevarades den befintliga miljön. Teknikerna i systemet omfattade bland annat GigE Vision, WAGO PLC och seriell kommunikation.",
    "services": [
      "modernisering-industrisystem",
      "felsokning-optimering"
    ]
  },
  "saker-fjarratkomst": {
    "title": "Säker fjärråtkomst för felsökning av industrianläggningar",
    "description": "Kundcase: kontrollerad fjärråtkomst med WireGuard och VLAN som minskade behovet av resor vid felsökning. En resdag blev cirka 15 minuter i det här fallet.",
    "context": "Projektet visar värdet av att skapa fjärråtkomst till redan installerad utrustning. I stället för att börja varje felsökning med en resa kunde teknikerna komma åt utrustningen från kontoret. Resultatet nedan gäller det aktuella kundfallet, inte en generell tidsbesparing.",
    "services": [
      "natverk-fjarratkomst",
      "felsokning-optimering"
    ]
  },
  "etikettutskrift-lager": {
    "title": "Integrerad och automatiserad etikettutskrift i tillverkning och lager",
    "description": "Kundcase: tre separata utskriftssystem ersattes med ett integrerat flöde för etiketter och etikettmallar. Resultatet blev färre felmärkningar.",
    "context": "I det här fallet var utmaningen inte bara att skriva ut etiketter, utan att säkerställa att rätt produktinformation användes vid varje utskrift. Genom att samla utskriftsflödet och ge användarna möjlighet att ändra mallar kunde kunden förenkla etiketthanteringen.",
    "services": [
      "industriell-etikettutskrift",
      "mes-erp-integration",
      "specialutvecklade-verktyg"
    ]
  },
  "optimering-styrsystem": {
    "title": "Optimering av ett äldre egenutvecklat styrsystem",
    "description": "Kundcase: kodoptimering i ett befintligt C#/.NET- och WPF-baserat styrsystem hos en kabeltillverkare. Det sparade kunden flera timmar varje dag.",
    "context": "Ett system som blivit långsamt behöver inte alltid ersättas. Här var det möjligt att arbeta vidare med den befintliga applikationen. Det gjorde att kunden kunde fortsätta använda systemet i stället för att börja om med ett nytt.",
    "services": [
      "felsokning-optimering",
      "modernisering-industrisystem",
      "specialutvecklade-verktyg"
    ]
  }
};

export const detailCopy = {
  home: 'Startsida',
  services: 'Tjänster',
  cases: 'Referenser',
  serviceLink: 'Läs mer om',
  caseLink: 'Läs kundcaset:',
  deliverables: 'Det här kan jag hjälpa er med.',
  relatedCases: 'Exempel på genomförda projekt',
  relatedServices: 'Relaterade tjänster',
  contact: 'Berätta om er utmaning',
  location: 'Carlboms Data AB · Lund · Uppdrag i hela Sverige',
  tools: 'Egna verktyg',
  // One sentence under the tool list, naming the licensed ones, so the offer is not
  // repeated on every line. Own products are offered as a demonstration; consulting
  // is offered as rådgivning.
  toolLicensed: (names: string[]) =>
    names.length === 1
      ? `${names[0]} är en licensierad produkt som jag kan visa i en demonstration.`
      : `${new Intl.ListFormat('sv', { type: 'conjunction' }).format(names)} är licensierade ` +
        'produkter som jag kan visa i en demonstration.',
  engagementTitle: 'Så går ett uppdrag till.',
  engagementBody:
    'Vi börjar med ett förutsättningslöst möte där vi går igenom era behov och förutsättningar. ' +
    'Uppdraget kan sedan genomföras till fast pris eller på löpande räkning. Jag är ' +
    'leverantörsoberoende och har inga återförsäljaravtal eller leverantörsbindningar. När jag ' +
    'utvecklar något specifikt för er äger ni normalt källkoden. ' +
    'Mina egna produkter och programvara från andra leverantörer följer sina respektive licenser. ' +
    'Akuta insatser kan ordnas inom ramen för ett avtal.',
};
