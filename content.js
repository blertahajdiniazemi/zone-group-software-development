/*! Copyright © 2026 Zone Group. All rights reserved.
    No copying, modification or reuse without written permission. See LICENSE. */
/* =====================================================================
   ZONE GROUP SOFTWARE & DEVELOPMENT — SKEDARI I PËRMBAJTJES
   ---------------------------------------------------------------------
   Ky është i vetmi skedar që duhet të editoni për të ndryshuar tekstin,
   kontaktin, shërbimet, industritë dhe projektet.

   This is the only file you need to edit to change copy, contact
   details, services, industries and case studies.
   ===================================================================== */

/* ---------------------------------------------------------------------
   1. KONTAKTI  —  NDRYSHOJENI KËTU
   --------------------------------------------------------------------- */
const CONTACT = {
  // Numri i divizionit Software & Development.
  // TODO: zëvendësoni me numrin e saktë të këtij divizioni.
  DISPLAY_PHONE: "+383 49 588 211",
  CALL_PHONE: "+38349588211",

  // Email-i zyrtar i divizionit.
  EMAIL: "info@zonegroup-ks.com",

  CITY: "Prishtinë & Mitrovicë",
  HOURS: "E hënë – E shtunë, 09:00 – 18:00"
};

/* ---------------------------------------------------------------------
   2. SHËRBIMET
   Kategoritë: "zhvillim" | "sisteme" | "infra" | "inteligjence"
   --------------------------------------------------------------------- */
const SERVICES = [
  {
    id: "software",
    cat: "zhvillim",
    icon: "code",
    title: "Zhvillim software",
    headline: "Software i ndërtuar për mënyrën si funksionon biznesi juaj.",
    summary:
      "Sisteme të brendshme, platforma menaxhimi dhe mjete operacionale të ndërtuara rreth proceseve tuaja reale, jo rreth një shablloni të gatshëm.",
    includes: [
      "Sisteme të brendshme biznesi dhe platforma menaxhimi",
      "Portale për klientë dhe partnerë",
      "Dashboard-e dhe panele administrimi",
      "Logjikë biznesi e personalizuar dhe role përdoruesish",
      "Platforma SaaS dhe produkte me shumë klientë",
      "Raportim dhe eksportim të dhënash"
    ],
    value:
      "Fokusi mbetet te shkallëzimi, siguria, mirëmbajtja afatgjatë dhe përvoja e përdoruesit — jo vetëm te funksionet e para që publikohen.",
    tech: ["TypeScript", "Node.js", "React", "PostgreSQL", "REST API"]
  },
  {
    id: "web",
    cat: "zhvillim",
    icon: "browser",
    title: "Aplikacione web",
    headline: "Aplikacione web të shpejta, moderne dhe të shkallëzueshme.",
    summary:
      "Një aplikacion web është më shumë se një faqe statike: ka përdorues, role, të dhëna, gjendje dhe logjikë që ndryshon çdo ditë.",
    includes: [
      "Portale klientësh dhe zona të mbrojtura me llogari",
      "Produkte SaaS dhe platforma B2B",
      "Dashboard-e operacionale dhe raportuese",
      "Sisteme rezervimi dhe menaxhimi kërkesash",
      "Sisteme të tipit CRM dhe mjete shitjeje",
      "Platforma e-commerce dhe katalogje produktesh"
    ],
    value:
      "Ndërtohen për ngarkesë reale: ngarkim i shpejtë, punë e qetë në telefon, akses i kontrolluar dhe kod që mund të zgjerohet pa u rishkruar nga fillimi.",
    tech: ["React", "Next.js", "TypeScript", "PostgreSQL", "Redis"]
  },
  {
    id: "mobile",
    cat: "zhvillim",
    icon: "mobile",
    title: "Aplikacione mobile",
    headline: "Biznesi juaj, në duart e përdoruesit.",
    summary:
      "Aplikacione iOS dhe Android që lidhen drejtpërdrejt me sistemet tuaja ekzistuese dhe funksionojnë edhe në terren.",
    includes: [
      "Aplikacione për klientë dhe programe besnikërie",
      "Aplikacione për punonjës dhe ekipe në terren",
      "Aplikacione rezervimi dhe porositjeje",
      "Monitorim, raportim dhe evidentim pune",
      "Njoftime push dhe punë offline kur nevojitet"
    ],
    value:
      "Zgjedhja mes native dhe cross-platform bëhet sipas nevojës reale të produktit — jo sipas modës së momentit.",
    tech: ["React Native", "Swift", "Kotlin", "Firebase", "REST API"]
  },
  {
    id: "custom",
    cat: "zhvillim",
    icon: "blocks",
    title: "Sisteme të personalizuara",
    headline: "Jo çdo biznes përshtatet me software standard.",
    summary:
      "Kur proceset tuaja janë specifike, software-i i gatshëm ju detyron të ndryshoni mënyrën si punoni. Sistemet e personalizuara bëjnë të kundërtën.",
    includes: [
      "CRM i përshtatur për ciklin tuaj të shitjes",
      "Module të tipit ERP për prodhim, shitje dhe magazinë",
      "Ndjekje projektesh dhe menaxhim detyrash",
      "Sisteme inventari dhe kontroll stoku",
      "Menaxhim shërbimesh dhe kërkesash klientësh",
      "Workflow me miratime dhe role të ndara"
    ],
    value:
      "Sistemi ndërtohet rreth proceseve aktuale, roleve, raportimit dhe integrimeve që përdorni tashmë çdo ditë.",
    tech: ["Node.js", "PostgreSQL", "React", "Docker", "Webhooks"]
  },
  {
    id: "api",
    cat: "sisteme",
    icon: "nodes",
    title: "API & Integrime",
    headline: "Sistemet punojnë më mirë kur komunikojnë mes tyre.",
    summary:
      "Shumica e humbjes së kohës në biznes vjen nga të dhëna që kopjohen manualisht nga një sistem në tjetrin.",
    includes: [
      "REST API dhe GraphQL kur ka kuptim",
      "Integrim me sisteme pagesash",
      "Lidhje me ERP, CRM dhe sisteme kontabiliteti",
      "Sinkronizim të dhënash mes platformave",
      "Webhooks dhe shërbime middleware",
      "Autentikim dhe kontroll aksesi"
    ],
    value:
      "Rezultati praktik: një e dhënë shkruhet një herë dhe shfaqet saktë kudo ku nevojitet.",
    tech: ["REST", "GraphQL", "OAuth 2.0", "Webhooks", "OpenAPI"]
  },
  {
    id: "database",
    cat: "sisteme",
    icon: "database",
    title: "Databaza",
    headline: "Të dhënat e strukturuara mirë janë baza e software-it të besueshëm.",
    summary:
      "Struktura e të dhënave përcakton sa shpejt punon sistemi sot dhe sa lehtë zgjerohet nesër.",
    includes: [
      "Dizajn dhe modelim i strukturës së të dhënave",
      "Migrim nga sisteme dhe skedarë ekzistues",
      "Optimizim i pyetjeve dhe performancës",
      "Strategji backup-i dhe rikthimi",
      "Kontroll aksesi dhe mbrojtje e të dhënave sensitive"
    ],
    value:
      "Më pak të dhëna të dubluara, raporte që dalin saktë dhe një sistem që nuk ngadalësohet me rritjen e volumit.",
    tech: ["PostgreSQL", "MySQL", "SQL Server", "MongoDB", "Redis"]
  },
  {
    id: "cloud",
    cat: "infra",
    icon: "cloud",
    title: "Cloud",
    headline: "Infrastrukturë që rritet bashkë me aplikacionin tuaj.",
    summary:
      "Aplikacioni ka nevojë për një vend ku të punojë në mënyrë të qëndrueshme, të sigurt dhe të parashikueshme.",
    includes: [
      "Hosting dhe publikim aplikacionesh",
      "Mjedise të ndara për zhvillim, testim dhe prodhim",
      "Ruajtje skedarësh dhe menaxhim resursesh",
      "Shkallëzim sipas ngarkesës",
      "Monitorim, alarme dhe backup",
      "Infrastructure as Code kur projekti e kërkon"
    ],
    value:
      "Paguani për atë që përdorni dhe rritni kapacitetin kur rritet përdorimi, pa ndërtuar server-a nga e para.",
    tech: ["Docker", "Terraform", "S3", "CDN", "Load Balancing"]
  },
  {
    id: "devops",
    cat: "infra",
    icon: "pipeline",
    title: "DevOps",
    headline: "Nga kodi në prodhim, me proces të kontrolluar.",
    summary:
      "DevOps do të thotë që publikimi i një ndryshimi të jetë veprim rutinë, jo ngjarje me rrezik.",
    includes: [
      "CI/CD dhe publikime të automatizuara",
      "Kontejnerë dhe mjedise të përsëritshme",
      "Monitorim dhe grumbullim log-esh",
      "Menaxhim mjedisesh dhe konfigurimesh",
      "Backup dhe plan rikthimi",
      "Kontroll versionesh dhe rrjedhë publikimi"
    ],
    value:
      "Përditësime më të shpejta, më pak ndërhyrje manuale, më pak gabime njerëzore dhe mundësi kthimi mbrapa kur diçka nuk shkon.",
    tech: ["GitHub Actions", "Docker", "Terraform", "Nginx", "Monitoring"]
  },
  {
    id: "ai",
    cat: "inteligjence",
    icon: "ai",
    title: "AI",
    headline: "AI aty ku krijon vlerë reale.",
    summary:
      "AI nuk e zëvendëson sistemin tuaj. E bën më të shpejtë në pikat ku sot harxhohet kohë me lexim, kërkim dhe klasifikim manual.",
    includes: [
      "Përpunim dokumentesh dhe nxjerrje të dhënash",
      "Kërkim inteligjent brenda arkivave dhe dokumenteve",
      "Klasifikim dhe përmbledhje kërkesash",
      "Asistentë për mbështetje klientësh",
      "Sisteme të brendshme njohurish për ekipin",
      "Rekomandime bazuar në të dhënat tuaja"
    ],
    value:
      "AI integrohet brenda workflow-it ekzistues, me rezultate që mund të kontrollohen nga një person përpara se të veprojnë.",
    tech: ["LLM API", "RAG", "Vector DB", "OCR", "Klasifikim"]
  },
  {
    id: "automation",
    cat: "inteligjence",
    icon: "automation",
    title: "Automatizim software",
    headline: "Më pak punë manuale. Më shumë procese automatike.",
    summary:
      "Çdo detyrë që përsëritet çdo ditë me të njëjtat hapa është kandidate për automatizim.",
    includes: [
      "Sinkronizim të dhënash mes sistemeve",
      "Njoftime dhe alarme automatike",
      "Gjenerim raportesh dhe dokumentesh",
      "Rrjedha miratimesh dhe kontrolli",
      "Detyra të planifikuara në orar",
      "Përpunim automatik i kërkesave hyrëse"
    ],
    value:
      "Proces manual → rregulla → integrim → automatizim. Çdo hap zvogëlon kohën dhe gabimet.",
    tech: ["Webhooks", "Cron", "Queues", "API", "Event-driven"]
  },
  {
    id: "modernization",
    cat: "zhvillim",
    icon: "refresh",
    title: "Modernizim i sistemeve",
    headline: "Software-i ekzistues nuk duhet të mbetet peng i teknologjisë së vjetër.",
    summary:
      "Një sistem që punon por është i vështirë për t'u ndryshuar, ngadalëson gjithë biznesin rreth tij.",
    includes: [
      "Rishikim dhe ristrukturim i kodit",
      "Rindërtim i pjesshëm ose i plotë",
      "Migrim në cloud",
      "Ndërtim API mbi sisteme ekzistuese",
      "Modernizim i ndërfaqes dhe përvojës",
      "Migrim databaze dhe optimizim performance",
      "Përmirësime sigurie"
    ],
    value:
      "Modernizimi bëhet me faza, që sistemi të vazhdojë të punojë ndërsa përmirësohet.",
    tech: ["Refactoring", "Migration", "API Layer", "Cloud", "Testing"]
  },
  {
    id: "support",
    cat: "infra",
    icon: "support",
    title: "Mirëmbajtje dhe mbështetje",
    headline: "Software-i vazhdon të evoluojë edhe pas publikimit.",
    summary:
      "Publikimi është fillimi i jetës së produktit, jo fundi i projektit.",
    includes: [
      "Rregullim gabimesh dhe përditësime",
      "Zhvillim i funksioneve të reja",
      "Monitorim i sistemit dhe performancës",
      "Përditësime sigurie",
      "Mirëmbajtje e infrastrukturës",
      "Mbështetje teknike për ekipin tuaj"
    ],
    value:
      "Marrëveshje mbështetjeje me kohë përgjigjeje të qartë, që sistemi të ketë gjithmonë dikë përgjegjës.",
    tech: ["Monitoring", "Backups", "Security", "SLA", "Updates"]
  }
];

/* ---------------------------------------------------------------------
   3. CIKLI I PRODUKTIT  —  "Nga ideja te produkti"
   --------------------------------------------------------------------- */
const LIFECYCLE = [
  { stage: "Ideja",           note: "Kuptojmë problemin, përdoruesit dhe rezultatin që prisni." },
  { stage: "Analiza",         note: "Përcaktojmë kërkesat, prioritetet dhe kufijtë e projektit." },
  { stage: "UX / Arkitektura",note: "Dizajnojmë rrjedhat e përdoruesit dhe strukturën teknike." },
  { stage: "Zhvillimi",       note: "Ndërtojmë në cikle të shkurtra, me demo të rregullta." },
  { stage: "Testimi",         note: "Testojmë funksionet, integrimet dhe rastet kufitare." },
  { stage: "Deploy",          note: "Publikojmë me proces të kontrolluar dhe kthim mbrapa të mundshëm." },
  { stage: "Monitorimi",      note: "Ndjekim performancën, gabimet dhe përdorimin real." },
  { stage: "Përmirësimi",     note: "Zhvillojmë më tej bazuar në të dhëna dhe kërkesa të reja." }
];

/* ---------------------------------------------------------------------
   4. KATEGORITË E SISTEMEVE TË PERSONALIZUARA
   --------------------------------------------------------------------- */
const CUSTOM_SYSTEMS = [
  { name: "CRM",                 note: "Kontakte, oferta, ndjekje shitjesh dhe historik komunikimi." },
  { name: "Portale klientësh",   note: "Klienti sheh vetë statusin, dokumentet dhe kërkesat e tij." },
  { name: "Sisteme rezervimi",   note: "Termine, disponueshmëri, konfirmime dhe kalendar i përbashkët." },
  { name: "Menaxhim projektesh", note: "Detyra, afate, përgjegjës dhe ecuri në një vend." },
  { name: "Inventar",            note: "Stok, lëvizje, furnitorë dhe alarme për sasi minimale." },
  { name: "Service management",  note: "Kërkesa shërbimi, ndarje ekipesh dhe ndjekje deri në mbyllje." },
  { name: "Workflow",            note: "Hapa, miratime dhe rregulla që ndjekin procesin tuaj real." },
  { name: "Dashboards",          note: "Treguesit që ju duhen, të përditësuar nga sistemet burimore." }
];

/* ---------------------------------------------------------------------
   5. INTEGRIMET
   --------------------------------------------------------------------- */
const INTEGRATIONS = [
  "Sisteme pagesash",
  "ERP",
  "CRM",
  "Kontabilitet",
  "E-commerce",
  "Logjistikë",
  "Email & Messaging",
  "Shërbime të palëve të treta"
];

/* ---------------------------------------------------------------------
   6. RRJEDHAT E AI DHE AUTOMATIZIMIT
   --------------------------------------------------------------------- */
const AI_FLOWS = [
  {
    label: "Dokumente",
    note: "Faturat, kontratat dhe formularët lexohen automatikisht dhe kalojnë të strukturuara në sistem.",
    steps: ["Dokumenti", "AI", "Nxjerrja e të dhënave", "Sistemi"]
  },
  {
    label: "Mbështetje klientësh",
    note: "Pyetjet e përsëritura marrin përgjigje nga njohuritë tuaja, rastet komplekse kalojnë te njeriu.",
    steps: ["Pyetja", "AI Assistant", "Knowledge Base", "Përgjigjja"]
  },
  {
    label: "Workflow",
    note: "Një ngjarje në një sistem nis një varg veprimesh në sistemet e tjera, pa ndërhyrje manuale.",
    steps: ["Trigger", "Automatizim", "API", "Veprimi"]
  }
];

/* ---------------------------------------------------------------------
   7. INDUSTRITË
   --------------------------------------------------------------------- */
const INDUSTRIES = [
  { name: "Real Estate",            note: "Menaxhim pronash, portale klientësh dhe ndjekje kërkesash." },
  { name: "Ndërtimtari",            note: "Ndjekje projektesh, materiale, kontrata dhe raportim terreni." },
  { name: "Retail & E-commerce",    note: "Katalog, stok, porosi dhe lidhje me sistemet e pagesave." },
  { name: "Hoteleri",               note: "Rezervime, disponueshmëri dhe komunikim me mysafirët." },
  { name: "Logjistikë",             note: "Dërgesa, rrugë, statuse dhe njoftime automatike." },
  { name: "Shërbime profesionale",  note: "Klientë, orë pune, dokumente dhe faturim." },
  { name: "Facility Management",    note: "Kërkesa mirëmbajtjeje, ekipe dhe planifikim ndërhyrjesh." },
  { name: "IT",                     note: "Mjete të brendshme, integrime dhe automatizim procesesh." },
  { name: "Energji",                note: "Monitorim, mbledhje të dhënash dhe raportim periodik." },
  { name: "Industri",               note: "Prodhim, magazinë, kontroll cilësie dhe planifikim." },
  { name: "Shëndetësi",             note: "Termine, kartela, dokumente dhe akses i kontrolluar." },
  { name: "Institucione",           note: "Procese të brendshme, arkiva dhe raportim i strukturuar." }
];

/* ---------------------------------------------------------------------
   8. PSE ZONE SOFTWARE & DEVELOPMENT
   --------------------------------------------------------------------- */
const REASONS = [
  { title: "Zhvillim i personalizuar",   note: "Sistemi ndërtohet sipas proceseve tuaja, jo anasjelltas." },
  { title: "Arkitekturë e shkallëzueshme", note: "Struktura mendohet që në fillim për rritje dhe ndryshime." },
  { title: "Integrime profesionale",     note: "Lidhje të qëndrueshme mes sistemeve që përdorni tashmë." },
  { title: "Fokus në UX",                note: "Ndërfaqe që ekipi juaj e mëson shpejt dhe e përdor pa rezistencë." },
  { title: "Automatizim",                note: "Hapat e përsëritur kalojnë nga njeriu te sistemi." },
  { title: "Sisteme cloud-ready",        note: "Të gatshme për publikim, monitorim dhe shkallëzim." },
  { title: "DevOps",                     note: "Publikime të kontrolluara dhe mjedise të organizuara." },
  { title: "Mbështetje afatgjatë",       note: "Marrëdhënie që vazhdon edhe pas dorëzimit të projektit." },
  { title: "Mendim produkti",            note: "Diskutojmë prioritetet dhe vlerën, jo vetëm kërkesat teknike." },
  { title: "Qasje praktike ndaj AI",     note: "AI përdoret aty ku zgjidh një problem konkret, jo si etiketë." }
];

/* ---------------------------------------------------------------------
   9. SI FUNKSIONON BASHKËPUNIMI
   --------------------------------------------------------------------- */
const HOW_IT_WORKS = [
  { title: "Kontakti i parë",      note: "Na shkruani ose telefononi dhe përshkruani shkurt idenë ose problemin." },
  { title: "Diskutimi fillestar",  note: "Takim ose thirrje ku sqarojmë qëllimin, përdoruesit dhe pritshmëritë." },
  { title: "Propozimi teknik",     note: "Merrni një përshkrim të zgjidhjes, fazat, afatet dhe koston." },
  { title: "Marrëveshja dhe plani",note: "Përcaktojmë prioritetet, fazat e dorëzimit dhe mënyrën e komunikimit." },
  { title: "Zhvillimi me demo",    note: "Shihni progresin në cikle të rregullta dhe jepni komente herët." },
  { title: "Publikimi",            note: "Sistemi kalon në prodhim me infrastrukturën e konfiguruar." },
  { title: "Mbështetja",           note: "Monitorim, përmirësime dhe zhvillim i mëtejshëm sipas nevojës." }
];

/* ---------------------------------------------------------------------
   10. LLOJET E PROJEKTEVE NË FORMULAR
   --------------------------------------------------------------------- */
const PROJECT_TYPES = [
  "Aplikacion web",
  "Aplikacion mobile",
  "Software me porosi",
  "API / Integrim",
  "Cloud",
  "DevOps",
  "AI",
  "Automatizim",
  "Modernizim sistemi",
  "Konsultim teknik"
];

/* ---------------------------------------------------------------------
   11. PROJEKTE / CASE STUDIES
   ---------------------------------------------------------------------
   Këtu shtohen vetëm projekte reale. Mos shtoni shifra, klientë ose
   rezultate të pavërteta.

   Only add real projects here. Set SHOW_CASE_STUDIES to true once you
   have at least one real entry. Each entry:
     { name, industry, problem, solution, tech: [], integrations: [],
       result, image }
   --------------------------------------------------------------------- */
const SHOW_CASE_STUDIES = false;
const CASE_STUDIES = [];

/* ---------------------------------------------------------------------
   12. TEKSTET E NDËRFAQES
   --------------------------------------------------------------------- */
const UI = {
  filterAll: "Të gjitha",
  filters: [
    { key: "all",          label: "Të gjitha" },
    { key: "zhvillim",     label: "Zhvillim" },
    { key: "sisteme",      label: "Sisteme & të dhëna" },
    { key: "infra",        label: "Infrastrukturë" },
    { key: "inteligjence", label: "Inteligjencë" }
  ],
  serviceCount: "shërbime",
  serviceCountOne: "shërbim",
  readMore: "Shiko detajet",
  includesTitle: "Çfarë përfshin",
  valueTitle: "Vlera për biznesin",
  techTitle: "Teknologji",
  discussCta: "Diskuto projektin",
  close: "Mbyll",
  formErrors: {
    name: "Shkruani emrin tuaj.",
    email: "Shkruani një email të vlefshëm.",
    type: "Zgjidhni të paktën një lloj projekti.",
    message: "Përshkruani shkurt projektin."
  },
  formSent: "Mesazhi u përgatit. Dërgojeni nga aplikacioni juaj i email-it që u hap.",
  formSentNote: "Nëse email-i nuk u hap automatikisht, na telefononi ose kopjoni adresën më poshtë."
};

window.ZONE_SOFTWARE = {
  CONTACT: CONTACT,
  SERVICES: SERVICES,
  LIFECYCLE: LIFECYCLE,
  CUSTOM_SYSTEMS: CUSTOM_SYSTEMS,
  INTEGRATIONS: INTEGRATIONS,
  AI_FLOWS: AI_FLOWS,
  INDUSTRIES: INDUSTRIES,
  REASONS: REASONS,
  HOW_IT_WORKS: HOW_IT_WORKS,
  PROJECT_TYPES: PROJECT_TYPES,
  SHOW_CASE_STUDIES: SHOW_CASE_STUDIES,
  CASE_STUDIES: CASE_STUDIES,
  UI: UI
};
