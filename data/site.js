/**
 * @typedef {Object} RecruitmentConfig
 * @property {'open'|'closed'|'soon'|'tba'} status
 * @property {string} label
 * @property {string[]} programs
 * @property {string} nextRecruitment
 * @property {string} ctaLabel
 * @property {string} ctaUrl
 */

export const site = Object.freeze({
  name: 'Vistula Racing',
  url: 'https://vistularacingteam.web.app',
  /** Set plausibleDomain (e.g. 'vistularacingteam.web.app') to enable cookie-free analytics. */
  analytics: { plausibleDomain: null },
  shortName: 'VRT',
  country: 'Poland',
  foundedAt: '2025-07-26T22:29:51+02:00',
  foundedLabel: '26.07.2025',
  hero: {
    kicker: 'Polish endurance simracing team',
    title: ['Every lap.', 'As one.'],
    lead: 'Ścigamy się na długich dystansach w Le Mans Ultimate, iRacing i Assetto Corsie. Zespół działa od lipca 2025.',
    primaryCta: { label: 'Poznaj Vistula Racing', href: '#history' },
    secondaryCta: { label: 'Wejdź do archiwum', href: '#fleet' }
  },
  record: {
    wins: 18,
    podiums: 31,
    championships: 2,
    races: null
  },
  /** Zarząd: klucz = siatka data-staff w index.html. */
  staff: {
    lead: [
      { name: 'Michał Czajkowski', role: 'Founder & Team Principal', driverId: 'michal-czajkowski' },
      { name: 'Jakub Kardas', role: 'Deputy Team Principal', driverId: 'jakub-kardas' }
    ],
    engineering: [
      { name: 'Grzegorz Zelga', role: 'Former Team Principal · Race Engineer', driverId: null }
    ],
    management: [
      { name: 'Krystian Ogorzelski', role: 'Management', driverId: 'krystian-ogorzelski' },
      { name: 'Wiktor Kocięda', role: 'Driver & Management', driverId: 'wiktor-kocieda' },
      { name: 'Przemek Fabiś', role: 'Driver & Management', driverId: 'przemek-fabis' },
      { name: 'Stephen Fraser', role: 'Team Management', driverId: 'stephen-fraser' }
    ],
    lmu: [
      { name: 'Michał Czajkowski', role: 'LMU Director', driverId: 'michal-czajkowski' },
      { name: 'Bartłomiej Fijałkowski', role: 'LMU V-Director', driverId: 'bartlomiej-fijalkowski' }
    ],
    iracing: [
      { name: 'Przemek Fabiś', role: 'iRacing Director', driverId: 'przemek-fabis' }
    ],
    ac: [
      { name: 'Jakub Kardas', role: 'Assetto Corsa Director', driverId: 'jakub-kardas' }
    ],
    vvs: [
      { name: 'Wojciech Niemiec', role: 'Management VVS', driverId: 'wojciech-niemiec' },
      { name: 'Wiktor Nejfi', role: 'Management VVS', driverId: 'wiktor-nejfi' },
      { name: 'Marcel Lipski', role: 'Management VVS', driverId: 'marcel-lipski' },
      { name: 'Piotr Kochanowicz', role: 'Management VVS i M-Helper', driverId: 'piotr-kochanowicz' }
    ],
    media: [
      { name: 'Igor Kruk', role: 'Media', driverId: 'igor-kruk' },
      { name: 'Błażej Bogucki', role: 'Designer', driverId: 'blazej-bogucki' }
    ]
  },
  technologies: [
    { name: 'Michał Czajkowski', role: 'VR Technologies', driverId: 'michal-czajkowski' },
    { name: 'Juliusz Kiwalski', role: 'VR Technologies', driverId: 'juliusz-kiwalski' }
  ],
  contact: {
    email: 'Vistularacing@gmail.com',
    discord: 'https://discord.gg/McZkGd9gmc',
    instagram: 'https://www.instagram.com/vistularacing/',
    tiktok: 'https://www.tiktok.com/@vistula.racing',
    twitch: 'https://www.twitch.tv/vistula_vision_series'
  },
  /** @type {RecruitmentConfig} */
  recruitment: {
    status: 'closed',
    label: 'Zamknięta',
    programs: ['HY', 'LMP2', 'LMGT3'],
    nextRecruitment: 'Termin następnego ogłosimy na Discordzie.',
    ctaLabel: 'Śledź nabór na Discordzie',
    ctaUrl: 'https://discord.gg/McZkGd9gmc'
  }
});

export const history = Object.freeze([
  {
    id: 'roots', years: '2022-2024', title: 'Korzenie', lead: 'Z publicznych lobby Assetto Corsy i nocnych rozmów na Discordzie powstał pomysł na zespół.',
    events: [
      { id: 'garage-roots', date: '2022', title: 'Garażowe początki', body: 'Nie było nazwy, sponsorów ani struktury. Była grupa ludzi, która chciała ścigać się trochę bardziej na serio.' },
      { id: 'rot4tion', date: '2023', title: 'Era Rot4tion', body: 'Pierwsza próba zbudowania zespołu rozpadła się przez problemy organizacyjne.' },
      { id: 'wefc', date: 'Początek 2024', title: 'WEFC', body: 'Worldwide Endurance Formula Championship działało około trzech miesięcy. Po nim wiedzieliśmy, że chcemy jeździć endurance.' },
      { id: 'endu-racers', date: 'Koniec 2024', title: 'Endu Racers', body: 'Michał Czajkowski i Jakub Kardas podjęli kolejną próbę. Brak stabilnego składu i jasnej struktury zatrzymał projekt.' }
    ]
  },
  {
    id: 'birth', years: '2025', title: 'Narodziny Vistuli', lead: 'Po kilku próbach w lipcu 2025 powstała Vistula Racing.',
    events: [
      { id: 'return', date: 'Maj 2025', title: 'Ostatni powrót WEFC', body: 'Krótki powrót wcześniejszego projektu zamknął etap prób. Kilka tygodni później rozpoczęła się praca nad nowym zespołem.' },
      { id: 'name-evolution', date: '15.07.2025', title: 'Początek nowego projektu', body: 'Projekt wystartował jako Endurance Racing Team. W kolejnych tygodniach nazwa ewoluowała przez Vistula Esports i Vistula Team Racing do Vistula Racing Team.', note: 'Endurance Racing Team → Vistula Esports → Vistula Team Racing → VRT' },
      { id: 'founding', date: '26.07.2025', machineDate: '2025-07-26', title: 'Oficjalnie Vistula Racing', body: 'Oficjalna data powstania VRT.', accent: true },
      { id: 'qatar-6h', date: '01.08.2025', machineDate: '2025-08-01', title: 'Chrzest bojowy: Qatar 6H', body: 'Pierwszy poważny test: sześć godzin, jeden samochód i trzy osoby.', people: ['Michał Czajkowski', 'Jakub Kardas', 'Krystian Ogorzelski'] },
      { id: 'academy', date: 'Wrzesień 2025', title: 'KYO i Vistula Racing Academy', body: 'Współpraca z KYO zbiegła się z powstaniem Academy - miejsca, w którym mniej doświadczeni kierowcy uczyli się endurance, przygotowania i pracy dla załogi.' },
      { id: 'simline-partnership', date: 'Listopad 2025', title: 'Simline.eu i nowy poziom przygotowań', body: 'Partnerstwo z Simline.eu wsparło pracę w Le Mans Ultimate. Setupy, stinty, strategia, telemetria i rozwój malowań stały się częścią przygotowania do wyścigu.' },
      { id: 'first-wins', date: 'Koniec 2025', title: 'Pierwsze duże wyniki', body: 'Imola 4H i Interlagos 6H przyniosły zwycięstwa w LMGT3. W Le Mans 2.4H przyszło P3, a #777 ukończył 24 Hours of Le Mans na P7 w LMP2 po 355 okrążeniach.' }
    ]
  },
  {
    id: 'growth', years: '2026', title: 'Rozwój i mistrzostwa', lead: 'Dwa tytuły drużynowe, nowi partnerzy i własne oprogramowanie.',
    events: [
      { id: 'team-wec-title', date: '30.01.2026', machineDate: '2026-01-30', title: 'Pierwsze drużynowe mistrzostwo Polski WEC', body: 'Załogi #77, #776 i #777 zakończyły krajowy sezon WEC w Le Mans Ultimate na szczycie. To pierwszy zespołowy tytuł Vistuli.' },
      { id: 'hec-entry', date: 'Luty 2026', title: 'Start w Hyper Endurance Championship', body: 'Zaczęliśmy regularnie startować w Hyper Endurance Championship. Już podczas testów w Portimão Aston Martin Vantage GT3 #77 Red Dream wygrał swój wyścig.' },
      { id: 'hec-round', date: 'Marzec 2026', title: 'Runda HEC', body: 'Krystian Ogorzelski wygrał w LMGT3, Fabian Dusek zajął drugie miejsce. W Hypercarze Jakub Kardas zdobył P2, a Karlo Kruhan zakończył rywalizację na P5.' },
      { id: 'instant-gaming', date: '10.04.2026', machineDate: '2026-04-10', title: 'Instant Gaming dołącza do partnerów', body: 'Do grona partnerów Vistula Racing dołączył Instant Gaming.' },
      { id: 'hec-title', date: 'Sezon 2026', title: 'Mistrzostwo zespołowe HEC', body: 'Vistula Racing zdobyła drugi drużynowy tytuł mistrzowski. Krystian Ogorzelski został mistrzem LMGT3, Fabian Dusek wicemistrzem LMGT3, a Jakub Kardas wicemistrzem Hypercar.' },
      { id: 'driver-path', date: '19.06.2026', machineDate: '2026-06-19', title: 'Wspólny system dla kierowców', body: 'Academy zakończyła działalność jako osobna struktura. Kierowcy PRO, PRO-AM i AM trafili do jednego systemu, w którym o awansie decydują wyniki, zaangażowanie i postępy.' },
      { id: 'vision-performance', date: 'Sezon 2026', title: 'Partnerstwo z Vision Performance', body: 'Zaczęliśmy współpracę z Vision Performance Racing Team: rozwijamy razem kierowców, organizujemy wyścigi i budujemy własną ligę.' },
      { id: 'technology', date: 'Sierpień 2026', title: 'VR Technologies', body: 'Vistula Labs zmieniło nazwę na VR Technologies. Dział rozwija RaceGuard, VRT Pitwall i inne narzędzia dla simracingu. W tym samym czasie rozwijała się sekcja rajdowa.', milestone: true },
      { id: 'vves', date: '18.09.2026', machineDate: '2026-09-18', title: 'Vistula Vision Series', body: 'Prolog na Fuji otworzył Vistula Vision Series, serię organizowaną z Vision Performance. Na starcie stanęli kierowcy Hypercar i GT3.' },
      { id: 'le-mans-24h', date: '24.10.2026', machineDate: '2026-10-24', title: 'Le Mans 24H', body: 'Vistula Racing wygrała 24-godzinny wyścig Le Mans w Hypercarze i GT3. Hypercar: Piotr Kochanowicz, Wojciech Niemiec i Juliusz Kiwalski poprowadzili załogę do zwycięstwa. GT3: Przemek Fabiś, Wiktor Kocięda, Mateusz Mirończuk i Karlo Kruhan zdobyli pierwsze miejsce.', milestone: true },
      { id: 'team-principal', date: '08.11.2026', machineDate: '2026-11-08', title: 'Nowy Team Principal', body: 'Po ponad roku w roli Team Principala Grzegorz Zelga przekazał stanowisko Michałowi Czajkowskiemu. Grzegorz został w managemencie.', milestone: true },
      { id: 'advanced-gg', date: '21.11.2026', machineDate: '2026-11-21', title: 'Partnerstwo z Advanced.gg', body: 'Vistula Racing zaczęła współpracę z Advanced.gg.' },
      { id: 'racecontrol', date: 'Q4 2026', title: 'VRS RaceControl', body: 'Ruszyła produkcja VRS RaceControl, systemu do prowadzenia wyścigów simracingowych: sędziowanie, monitoring, wyniki na żywo i narzędzia dla organizatorów. Korzystamy z doświadczeń z Vistula Vision Series.' },
      { id: '237-league', date: '28.11.2026', machineDate: '2026-11-28', title: 'Partnerstwo z 237League', body: 'Vistula Racing zaczęła współpracę z ligą 237League.' }
    ]
  }
]);
