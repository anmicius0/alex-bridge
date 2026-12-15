import { pageMetadata } from '@lib/seo';
import { CoursePage } from '@components/content/CoursePage';

import { CourseSchedule } from '@components/content/CourseSections';

const facts = [
  { term: 'Format', value: 'Online-Webinar' },
  {
    term: 'Termine',
    value: 'Samstags, 11:00 bis 13:00 Uhr: 9., 16., 23. und 30. Januar 2027',
  },
  {
    term: 'Kosten',
    value:
      '28\u00a0€ pro Einzeltermin oder 98\u00a0€ für das Komplettpaket (4 Einheiten).',
  },
  { term: 'Hinweis', value: 'Alle Veranstaltungen finden online statt.' },
];

export const metadata = pageMetadata({
  title: 'Special Topics mit Alexander',
  description:
    'Ausgewählte Themen für ambitionierte Bridge-Spieler: vier Online-Einheiten, samstags am 9., 16., 23. und 30. Januar 2027, jeweils 11:00 bis 13:00 Uhr.',
  path: '/kurse/special-topics',
});

export default function Page() {
  return (
    <CoursePage
      title="Special Topics mit Alexander"
      description="Ausgewählte Themen für ambitionierte Bridge-Spieler."
      facts={facts}
      currentHref="/kurse/special-topics"
      registration="Special Topics"
    >
      <section className="govuk-!-margin-bottom-6 app-prose">
        <h2 className="govuk-heading-m">Worum es geht</h2>
        <p>
          Vier exklusive Einheiten im Januar 2027 — für alle, die ihr Spiel auf
          ein höheres Niveau bringen möchten.
        </p>
      </section>
      <CourseSchedule
        items={[
          {
            date: '2027-01-09',
            topic:
              'Falsecarding — Täuschen und Entlarven. Wie kann man den Alleinspieler zu falschen Entscheidungen verleiten? Wann lohnt es sich, bewusst eine irreführende Karte zu spielen? Wie erkennt man die Täuschungsmanöver der Gegner?',
          },
          {
            date: '2027-01-16',
            topic:
              'Die 10 spektakulärsten Coups im Bridge. Faszinierende Spielzüge und raffinierte Techniken, die selbst erfahrene Spieler überraschen: Bath Coup, Coup en passant, Trump Coup, Scissors Coup, Deschapelles Coup und weitere spektakuläre Coups.',
          },
          {
            date: '2027-01-23',
            topic:
              'Experten gegen Clubspieler — Was machen die Experten anders? Welche Denkprozesse, Strategien und technischen Feinheiten unterscheiden Experten von guten Clubspielern? Wir analysieren typische Spielsituationen und entdecken, worauf es auf höchstem Niveau ankommt.',
          },
          {
            date: '2027-01-30',
            topic:
              'Bridge ohne Autopilot — Bessere Entscheidungen treffen. Wie vermeidet man automatische Entscheidungen und typische Denkfehler? Wie lernt man, Spielsituationen kritisch zu hinterfragen und alternative Möglichkeiten zu erkennen?',
          },
        ]}
      />
    </CoursePage>
  );
}
