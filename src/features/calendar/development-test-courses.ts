export type DevelopmentTestSession = {
  date: string;
  time: string;
  title: string;
  href: string;
  topic: string;
  shortTopic: string;
  format: string;
  formatType: 'online' | 'in-person';
};

export type DevelopmentTestCourse = {
  id: string;
  slug: string;
  href: string;
  title: string;
  description: string;
  about: string;
  prerequisites: string[];
  formatType: 'online' | 'in-person';
  format: string;
  location?: string;
  time: string;
  cost: string;
  registration: string;
  sessions: DevelopmentTestSession[];
};

/**
 * Demo courses appear in development and in any build that opts in with
 * SHOW_TEST_COURSES=true (e.g. a staging deploy). Never in plain production.
 */
export function areTestCoursesEnabled() {
  return (
    process.env.NODE_ENV !== 'production' ||
    process.env.SHOW_TEST_COURSES === 'true'
  );
}

export function getBerlinToday() {
  const parts = new Intl.DateTimeFormat('en-CA', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    timeZone: 'Europe/Berlin',
  }).formatToParts(new Date());
  const part = (type: string) =>
    parts.find((value) => value.type === type)?.value;
  return part('year') + '-' + part('month') + '-' + part('day');
}

export function getDevelopmentTestCourses(today = getBerlinToday()) {
  const date = new Date(`${today}T00:00:00Z`);
  const year = date.getUTCFullYear();
  const month = date.getUTCMonth() + 1;
  const day = date.getUTCDate();
  const currentMonthEnd = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const nextCurrentMonthDate = new Date(
    Date.UTC(year, month - 1, Math.min(day + 1, currentMonthEnd))
  )
    .toISOString()
    .slice(0, 10);
  const nextMonthFirstDate = new Date(Date.UTC(year, month, 5))
    .toISOString()
    .slice(0, 10);
  const nextMonthSecondDate = new Date(Date.UTC(year, month, 12))
    .toISOString()
    .slice(0, 10);

  const demoNotice =
    'Demoangabe. Keine Anmeldung, Kontaktaufnahme oder Zahlung erforderlich.';

  return [
    {
      id: 'dev-testkurs-spieltechnik',
      slug: 'spieltechnik',
      href: '/kurse/testkurs/spieltechnik',
      title: 'Testkurs Spieltechnik',
      description:
        'Beispieltermine zu Handbewertung und Alleinspiel für die Kalenderansicht.',
      about:
        'Dieser Demokurs zeigt beispielhaft, wie ein Bridgekurs mit mehreren Terminen und Themen dargestellt wird.',
      prerequisites: [
        'Grundkenntnisse in der Reizung und im Spielablauf',
        'Für diesen Testkurs ist keine Anmeldung erforderlich',
      ],
      formatType: 'online',
      format: 'Online-Webinar, Testkurs',
      time: '11:15 bis 12:15 Uhr',
      cost: '15 € pro Termin (Demoangabe, keine Zahlung)',
      registration: demoNotice,
      sessions: [
        {
          date: today,
          time: '11:15 bis 12:15 Uhr',
          title: 'Testtermin: Online-Webinar zur Blattbewertung',
          href: '/kurse/testkurs/spieltechnik',
          topic: 'Blattbewertung und Punktwertung',
          shortTopic: 'Test: Blattbewertung',
          format: 'Online-Webinar, Testkurs',
          formatType: 'online',
        },
        {
          date: nextMonthFirstDate,
          time: '10:00 bis 11:00 Uhr',
          title: 'Testtermin: Online-Webinar zum Alleinspiel',
          href: '/kurse/testkurs/spieltechnik',
          topic: 'Alleinspiel planen',
          shortTopic: 'Test: Alleinspiel',
          format: 'Online-Webinar, Testkurs',
          formatType: 'online',
        },
      ],
    },
    {
      id: 'dev-testkurs-reizung',
      slug: 'reizung',
      href: '/kurse/testkurs/reizung',
      title: 'Testkurs Reizung',
      description:
        'Beispieltermine zu Gegenreizung und Antworten für die Kalenderansicht.',
      about:
        'Dieser Demokurs zeigt eine kurze Online-Reihe zu typischen Entscheidungen in der Reizung.',
      prerequisites: [
        'Grundkenntnisse der einfachen Reizung',
        'Für diesen Testkurs ist keine Anmeldung erforderlich',
      ],
      formatType: 'online',
      format: 'Online-Webinar, Testkurs',
      time: '17:00 bis 18:00 Uhr',
      cost: '15 € pro Termin (Demoangabe, keine Zahlung)',
      registration: demoNotice,
      sessions: [
        {
          date: today,
          time: '17:00 bis 18:00 Uhr',
          title: 'Testtermin: Online-Webinar zur Gegenreizung',
          href: '/kurse/testkurs/reizung',
          topic: 'Einstieg in die Gegenreizung',
          shortTopic: 'Test: Gegenreizung',
          format: 'Online-Webinar, Testkurs',
          formatType: 'online',
        },
        {
          date: nextMonthSecondDate,
          time: '17:00 bis 18:00 Uhr',
          title: 'Testtermin: Online-Webinar zu Antworten',
          href: '/kurse/testkurs/reizung',
          topic: 'Antworten des Partners',
          shortTopic: 'Test: Antworten',
          format: 'Online-Webinar, Testkurs',
          formatType: 'online',
        },
      ],
    },
    {
      id: 'dev-testkurs-praesenz',
      slug: 'praesenztraining',
      href: '/kurse/testkurs/praesenztraining',
      title: 'Testkurs Präsenztraining',
      description: 'Beispieltermine für ein Präsenzseminar in Lübeck.',
      about:
        'Dieser Demokurs zeigt beispielhaft ein Präsenztraining mit gemeinsamer Analyse von Spielplänen.',
      prerequisites: [
        'Grundkenntnisse im Alleinspiel',
        'Der angezeigte Ort ist nur die Stadt Lübeck, keine Veranstaltungsadresse',
      ],
      formatType: 'in-person',
      format: 'Präsenz-Seminar, Testkurs',
      location: 'Lübeck (Testort)',
      time: '12:00 bis 16:00 Uhr',
      cost: '32 € pro Teilnehmer (Demoangabe, keine Zahlung)',
      registration: demoNotice,
      sessions: [
        {
          date: nextCurrentMonthDate,
          time: '12:00 bis 16:00 Uhr',
          title: 'Testtermin: Präsenzseminar in Lübeck',
          href: '/kurse/testkurs/praesenztraining',
          topic: 'Alleinspiel in Sans-Atout',
          shortTopic: 'Test: Präsenztraining',
          format: 'Präsenz-Seminar, Testkurs',
          formatType: 'in-person',
        },
        {
          date: nextMonthFirstDate,
          time: '12:00 bis 16:00 Uhr',
          title: 'Testtermin: Präsenzseminar in Lübeck',
          href: '/kurse/testkurs/praesenztraining',
          topic: 'Spielplanung im Sans-Atout-Kontrakt',
          shortTopic: 'Test: Präsenztraining',
          format: 'Präsenz-Seminar, Testkurs',
          formatType: 'in-person',
        },
      ],
    },
  ] satisfies DevelopmentTestCourse[];
}
