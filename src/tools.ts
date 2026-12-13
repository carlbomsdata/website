/**
 * The company's own tools, shown on /tools and, as evidence of competence, on the service
 * pages that name them in `serviceDetails[slug].tools`. One entry per tool, so both places
 * show the same name, text and links.
 *
 * `short` and `publicUrl` are used only on the service pages.
 */
const DL = 'https://github.com/carlbomsdata/downloads/releases/download';
export interface Tool {
  name: string;
  body: string;
  src?: string;
  href?: string;
  code?: string;
  site?: string;
  siteName?: string;
  source?: string;
  sourceName?: string;
  link?: string;
  shots?: string[];
  short?: string;
  publicUrl?: string;
}

export const likeKey = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export const docs: Tool[] = [
  {
    name: 'Claude Fundamentals',
    src: 'https://carlbomsdata.github.io/claude-fundamentals/',
    body: 'En hemsida som beskriver grundläggande principer för användning av Claude och Claude Code.',
    code: 'https://github.com/carlbomsdata/claude-fundamentals',
  },
];

export const webApps: Tool[] = [
  {
    name: 'DBC Matrix Viewer',
    short: 'Läser CAN-databaser (.dbc) och visar vilka identifierare som är upptagna och lediga, med byte × bit-layout för varje meddelande.',
    publicUrl: 'https://carlbomsdata.github.io/dbc-matrix-viewer/',
    src: 'https://carlbomsdata.github.io/dbc-matrix-viewer/',
    body:
      'Läser CAN-databaser (.dbc) och visar vilka identifierare som är upptagna, ' +
      'vilka som är lediga och vilken fil som tagit vilken — krockar mellan flera ' +
      'filer markeras. Klicka på ett meddelande för dess byte × bit-layout med ' +
      'varje signals startbit, längd, byteordning, skalning och värdetabell. Allt ' +
      'tolkas lokalt i webbläsaren; filerna laddas aldrig upp.',
    code: 'https://github.com/carlbomsdata/dbc-matrix-viewer',
  },
  {
    name: 'Freeze Detector',
    src: '/verktyg/freeze/',
    body:
      'Hittar frysningar i en skärminspelning — de sekunder då bilden står helt ' +
      'still. Ladda in en MP4, markera kameraytan och få en tidslinje och en ' +
      'lista över varje frysning.',
    shots: ['/verktyg/shots/freeze-detector/1.gif'],
  },
  {
    name: 'Parcel Cropper',
    src: '/verktyg/parcel/',
    body:
      'Beskär fraktsedeln ur en PostNord- eller Tradera-PDF och sparar etiketten ' +
      'för etikettskrivare. Text och streckkod behålls som vektor och förblir skarpa.',
    code: 'https://github.com/carlbomsdata/postnord-parcel-cropper',
    shots: ['/verktyg/shots/parcel-cropper/1.gif'],
  },
  {
    name: 'Pneumatic Calculator',
    short: 'Räknar på dubbelverkande pneumatikcylindrar: kraft, erforderligt tryck, cylinderdiameter (ISO 15552) och luftförbrukning.',
    publicUrl: 'https://cylindercalc.carlbomsdata.se',
    src: '/verktyg/pneumatic/',
    body:
      'Räknar på dubbelverkande pneumatikcylindrar: kraft, erforderligt tryck, ' +
      'cylinderdiameter (ISO 15552) och luftförbrukning. Stöder bar, psi, kPa och MPa.',
    code: 'https://github.com/carlbomsdata/pneumatic-calculator',
    shots: ['/verktyg/shots/pneumatic-calculator/1.png', '/verktyg/shots/pneumatic-calculator/2.png'],
  },
  {
    name: 'Network Tools',
    src: 'https://network-tools.anvil.app',
    body:
      'Portscanner och DNS-koll i webbläsaren — se om portar är öppna på en värd ' +
      'och hur DNS-poster har spridit sig mellan namnservrar.',
    shots: ['/verktyg/shots/network-tools/1.gif'],
  },
];

export const programs: Tool[] = [
  {
    name: 'WinQuick',
    short: 'Engångsmiljöer med riktig Windows på Apple Silicon-Mac. Öppen källkod.',
    publicUrl: 'https://winquick.io',
    site: 'https://winquick.io',
    siteName: 'winquick.io',
    code: 'https://github.com/carlbomsdata/winquick',
    body:
      'Engångsmiljöer med riktig Windows på Apple Silicon-Mac. Kör Windows-' +
      'kommandon, byggen, tester, skrivbordsappar och Windows-verktyg från ' +
      'macOS — varje körning startar från ett rent tillstånd och kastar sina ' +
      'skrivbara ändringar efteråt. Öppen källkod, installeras via Homebrew.',
  },
  {
    name: 'MjolnirVSS',
    short: 'Bare metal-backup för Windows som kopierar systemdisken medan Windows kör och skriver tillbaka den på en ny disk. Tidig alfa.',
    publicUrl: 'https://carlbomsdata.github.io/MjolnirVSS-landing-page/',
    site: 'https://carlbomsdata.github.io/MjolnirVSS-landing-page/',
    siteName: 'projektsidan',
    code: 'https://github.com/carlbomsdata/MjolnirVSS',
    body:
      'Bare metal-backup för Windows. Kopierar hela systemdisken medan Windows ' +
      'kör och skriver tillbaka den på en ny disk när den gamla har gett upp. En ' +
      'enda exe-fil: ingen agent, ingen drivrutin och ingen tjänst installeras, ' +
      'och katalogen går att radera utan spår. Öppen källkod. Tidig alfa — prova ' +
      'återställningen i er egen miljö innan ni förlitar er på den.',
    shots: [
      '/verktyg/shots/mjolnirvss/1.png',
      '/verktyg/shots/mjolnirvss/2.png',
      '/verktyg/shots/mjolnirvss/3.png',
    ],
  },
  {
    name: 'FlamingoDoctor',
    href: `${DL}/flamingodoctor/FlamingoDoctor.zip`,
    body:
      'Diagnostikverktyg för Flamingo-luppkameran från Ergoluppar AB. Kör en ' +
      'rad kontroller — kamerans nåbarhet, nätverkskort med mera — och ' +
      'sammanfattar resultatet för snabb felsökning av frysningar och nätverk.',
  },
  {
    name: 'vhdx2vmdk',
    short: 'Konverterar Hyper-V VHDX-diskar till VMware VMDK, även flera filer i batch.',
    href: `${DL}/vhdx2vmdk/vhdx2vmdk.exe`,
    body:
      'Konverterar Hyper-V VHDX-diskar till VMware VMDK. Ett enkelt gränssnitt ' +
      'runt qemu-img, med stöd för att konvertera flera filer i batch.',
  },
  {
    name: 'disk2vhd',
    href: 'https://download.sysinternals.com/files/Disk2vhd.zip',
    source: 'https://learn.microsoft.com/sysinternals/downloads/disk2vhd',
    sourceName: 'Microsoft',
    body:
      'Avbildar en fysisk disk till en VHD-fil — första steget när en fysisk ' +
      'maskin ska virtualiseras.',
  },
  {
    name: 'qemu-img',
    href: `${DL}/qemu-img-windows-x64/qemu-img-windows-x64-v10.0.0.zip`,
    body:
      'Kör qemu-img på Windows utan att installera hela QEMU. Konverterar och ' +
      'inspekterar diskavbilder i format som qcow2, vmdk, vhdx och raw.',
    code: 'https://github.com/carlbomsdata/qemu-img-windows-x64',
  },
  {
    name: 'chm2txt',
    href: `${DL}/chm2txt/chm2txt-v3.0.0-win.zip`,
    body: 'Extraherar innehållet ur CHM-hjälpfiler till ren, sökbar text.',
  },
  {
    name: 'Glass Kiosk',
    short:
      'Kioskwebbläsare som låser en Windows-dator till en enda webbsida, med autostart, dold ' +
      'verktygsrad och lösenordsskydd. Den passar en skärm i produktionen som bara ska visa en ' +
      'webbaserad vy, till exempel för operatörer.',
    publicUrl: 'https://github.com/carlbomsdata/Glass-Kiosk-Desktop',
    href: `${DL}/glass-kiosk/GlassKiosk.zip`,
    body:
      'Kioskwebbläsare för Windows. Låser en dator till en enda webbsida, med ' +
      'autostart, dold verktygsrad och lösenordsskydd.',
    code: 'https://github.com/carlbomsdata/Glass-Kiosk-Desktop',
    shots: ['/verktyg/shots/glass-kiosk/1.gif'],
  },
  {
    name: 'terminal-banner',
    link: 'https://github.com/carlbomsdata/terminal-banner',
    body: 'Färgglad inloggningsbanner (MOTD) för Linux. Öppen källkod på GitHub.',
    shots: ['/verktyg/shots/terminal-banner/1.png', '/verktyg/shots/terminal-banner/2.png'],
  },
];

export const licensed: Tool[] = [
  {
    name: 'Rowmantic Print',
    short: 'Komplett system för etikettutskrift i produktion: en designer för etiketter, en utskriftstjänst och ett administrationsverktyg.',
    publicUrl: 'https://carlbomsdata.github.io/rowmantic-print-web/',
    body:
      'Komplett system för etikettutskrift i produktion: en designer för att ' +
      'rita etiketter, en utskriftstjänst och ett administrationsverktyg.',
  },
  {
    name: 'OpcLogger',
    short: 'OPC DA-gateway för KepServerEX som vidarebefordrar alla taggar till e-post, SQL, webhook, MQTT eller InfluxDB.',
    body:
      'OPC DA-gateway för KepServerEX. Körs som en Windows-tjänst som läser alla ' +
      'taggar och vidarebefordrar dem till e-post, SQL, webhook, MQTT eller ' +
      'InfluxDB, med en app för konfiguration och övervakning.',
  },
  {
    name: 'e-designer2citect',
    short: 'Migrerar Beijer E-Designer-projekt till Citect och automatiserar en annars manuell överföring.',
    body:
      'Migrerar Beijer E-Designer-projekt till Citect och automatiserar en ' +
      'annars manuell och tidsödande överföring.',
  },
  {
    name: 'e-designer-extracter',
    body:
      'Extraherar innehållet ur Beijer E-Designer-projekt för granskning och ' +
      'vidare bearbetning.',
  },
  {
    name: 'dbf-editor',
    short: 'DBF-editor för CitectSCADA med automatisk backup och svensk teckenkodning.',
    body:
      'DBF-editor för CitectSCADA. Öppnar och redigerar dBASE III-filer med ' +
      'automatisk backup och svensk teckenkodning — en enda liten exe utan ' +
      'installation, från Windows XP till 11.',
  },
  {
    name: 'pdf2png',
    body:
      'Konverterar PDF-sidor till PNG-bilder, en bild per sida — för när ni ' +
      'snabbt behöver sidorna som bild i stället för PDF.',
  },
  {
    name: 'dwg2pdf',
    body:
      'Konverterar AutoCAD DWG-ritningar till PDF med bibehållen ' +
      'vektorkvalitet. Fristående — inga andra program behövs.',
  },
];

export const toolByKey: Record<string, Tool & { licensed: boolean }> = Object.fromEntries([
  ...[...docs, ...webApps, ...programs].map(tool => [likeKey(tool.name), { ...tool, licensed: false }]),
  ...licensed.map(tool => [likeKey(tool.name), { ...tool, licensed: true }]),
]);
