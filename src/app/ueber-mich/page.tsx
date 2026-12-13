import { PageShell } from '@components/layout/PageShell';
import { RelatedContent } from '@components/govuk/RelatedContent';

export const metadata = {
  title: 'Über Alexander Smirnov',
  description:
    'Alexander Smirnov aus Lübeck: Mein Weg zum Bridge, Unterricht seit meiner Jugend und Online-Unterricht seit 2020.',
};

export default function Page() {
  return (
    <PageShell
      title="Über Alexander Smirnov"
      lead="Mein Ziel ist es, Bridge verständlich, spannend und mit Freude zu vermitteln – vom ersten Kontakt mit den Karten bis zur strategischen Weiterentwicklung ambitionierter Spieler."
      width="two-thirds"
      breadcrumbs={[{ label: 'Startseite', href: '/' }]}
      sidebar={
        <RelatedContent
          title="Weitere Informationen"
          links={[
            { label: 'Kurse', href: '/kurse' },
            { label: 'Bridge-Reisen', href: '/holiday' },
          ]}
        />
      }
    >
      <h2 className="govuk-heading-m">Mein Weg zum Bridge</h2>
      <p className="govuk-body">
        Meine Begeisterung für Bridge begann mit 5 Jahren. Mein Vater spielte
        Bridge und brachte mir das Spiel bei. Mit 9 Jahren nahm ich an meinem
        ersten Clubturnier teil, mit 17 Jahren wurde ich in die
        Juniorennationalmannschaft berufen.
      </p>
      <p className="govuk-body">
        Seit 1997 bin ich Mitglied im Lübecker Bridge-Club. Zu meinen
        sportlichen Erfolgen zählen die Deutsche Paarmeisterschaft 2025 und
        mehrere deutsche Meistertitel.
      </p>

      <h2 className="govuk-heading-m">Unterricht seit meiner Jugend</h2>
      <p className="govuk-body">
        Mit 16 Jahren begann ich, eine kleine private Gruppe zu unterrichten.
        Daraus entwickelte sich ein vielseitiges Angebot aus Tagesseminaren,
        Kursen und Workshops. Seit 2004 unterrichte ich auch Anfänger.
      </p>

      <h2 className="govuk-heading-m">Online-Unterricht seit 2020</h2>
      <p className="govuk-body">
        Seit 2020 habe ich mich zusätzlich auf Online-Bridgeunterricht
        spezialisiert. Er verbindet moderne Technik mit persönlicher Betreuung.
        Beim Online-Unterricht:
      </p>
      <ul className="govuk-list govuk-list--bullet">
        <li>nehmen Sie von überall teil und sparen sich die Anfahrt</li>
        <li>
          analysieren wir Reizungen, Spielverläufe und einzelne Karten gemeinsam
          am Bildschirm
        </li>
        <li>
          spielen wir jederzeit Boards, stellen Spielsituationen nach und
          probieren verschiedene Lösungswege aus
        </li>
        <li>
          sehen alle Teilnehmer dieselben Karten, Reizverläufe und Spielzüge
        </li>
        <li>
          besprechen wir Ihre Fragen direkt und ausführlich an konkreten
          Spielsituationen
        </li>
      </ul>
    </PageShell>
  );
}
