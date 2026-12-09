import { CoursePage } from '@components/content/CoursePage';
import {
  CourseSchedule,
  CourseSection,
  RegistrationButtons,
} from '@components/content/CourseSections';

const facts = [
  { term: 'Format', value: 'Online-Webinar' },
  {
    term: 'Termine',
    value:
      'Montags, jeweils 10:15 – 11:05 Uhr:<br>04.01. · 11.01. · 18.01. · 25.01.2027',
  },
  {
    term: 'Kosten',
    value: '15&nbsp;€ pro Einzeltermin oder 50&nbsp;€ für das 4er-Paket.',
  },
  {
    term: 'Zahlung',
    value:
      'Überweisung an Alexander Smirnov, IBAN: DE93 2307 0700 0425 7242 01',
  },
  {
    term: 'Anmeldung',
    value:
      'Bevorzugt per WhatsApp: <a href="https://wa.me/491794880345">0179/4880345</a> oder per E-Mail an <a href="mailto:alexis-bridge@gmx.de">alexis-bridge@gmx.de</a>',
  },
];

export const metadata = {
  title: 'Tipps für die Wettbewerbsreizung - Alexander Bridge',
  description:
    'Online-Webinare mit Alexander Smirnov: Montags 04.01., 11.01., 18.01. und 25.01.2027, jeweils 10:15 – 11:05 Uhr.',
};

export default function Page() {
  return (
    <CoursePage
      title="Tipps für die Wettbewerbsreizung"
      description="Wie findet man in der Wettbewerbsreizung die richtige Entscheidung?"
      facts={facts}
      currentHref="/kurse/wettbewerbsreizung"
    >
      <section className="govuk-!-margin-bottom-6 app-prose">
        <h2 className="govuk-heading-m">Worum es geht</h2>
        <p>
          Wann sollte man weiterreizen, wann kontrieren und wann ist es besser,
          zu passen? In dieser Webinarreihe beschäftigen wir uns mit wichtigen
          Werkzeugen und Strategien für die Wettbewerbsreizung.
        </p>
        <p>
          Anhand typischer Spielsituationen lernen Sie, die Möglichkeiten besser
          einzuschätzen und fundierte Entscheidungen am Bridgetisch zu treffen.
        </p>
      </section>
      <CourseSection
        title="Inhalte der Reihe"
        items={[
          'Kontras in der Wettbewerbsreizung: Informations-, Stärke-, Negativ- und Responsivekontra',
          'Das Law of Total Tricks: Wann darf ich weiterreizen?',
          'Wichtige Konventionen und ihre praktische Anwendung',
          'Der Überruf: Möglichkeiten, Informationen und strategische Vorteile',
        ]}
      />
      <CourseSchedule
        weekday="Montag"
        items={[
          {
            date: '04.01.',
            topic:
              'Kontras in der Wettbewerbsreizung — Informationskontra, Stärkekontra, Negativkontra und Responsivekontra.',
          },
          {
            date: '11.01.',
            topic:
              'Das Law of Total Tricks — Wann darf ich weiterreizen? Wann sollte ich kontrieren und wann ist Passen die bessere Entscheidung?',
          },
          {
            date: '18.01.',
            topic:
              'Konventionen in der Wettbewerbsreizung — wichtige Vereinbarungen und ihre praktische Anwendung.',
          },
          {
            date: '25.01.',
            topic:
              'Die Bedeutung des Überrufs in der Wettbewerbsreizung — Möglichkeiten, Informationen und strategische Vorteile.',
          },
        ]}
      />
      <RegistrationButtons course="die Webinarreihe Wettbewerbsreizung" />
    </CoursePage>
  );
}
