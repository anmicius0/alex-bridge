import { pageMetadata } from '@lib/seo';
import { PageShell } from '@components/layout/PageShell';
import { RelatedContent } from '@components/govuk/RelatedContent';
export const metadata = pageMetadata({
  title: 'Allgemeine Geschäftsbedingungen',
  description:
    'Allgemeine Geschäftsbedingungen für Bridge-Unterricht, Kurse und Reisen von Alexander Smirnov: Anmeldung, Zahlung und Rücktritt, bewusst kurz gehalten.',
  path: '/agb',
});
export default function Page() {
  return (
    <PageShell
      title="Allgemeine Geschäftsbedingungen"
      lead="Die Regeln für Unterricht und Kurse — bewusst kurz gehalten."
      width="two-thirds"
      breadcrumbs={[{ label: 'Startseite', href: '/' }]}
      sidebar={
        <RelatedContent
          title="Weitere Informationen"
          links={[
            { label: 'Datenschutz', href: '/datenschutz' },
            { label: 'Kurse', href: '/kurse' },
          ]}
        />
      }
    >
      <div className="app-prose">
        <p>
          <strong>Stand: Oktober 2026.</strong>
        </p>
        <h2>1. Geltungsbereich</h2>
        <p>
          Diese Bedingungen gelten für Verträge über Bridge-Unterricht (online
          und vor Ort) zwischen Alexander Smirnov (Anbieter) und Verbrauchern im
          Sinne von §&nbsp;13 BGB. Für Bridge-Reisen gelten jeweils gesonderte
          Reisebedingungen.
        </p>
        <h2>2. Vertragsschluss</h2>
        <p>
          Ihre Anmeldung per WhatsApp oder E-Mail ist ein Angebot zum
          Vertragsabschluss. Der Vertrag kommt mit unserer Bestätigung
          (ebenfalls per WhatsApp oder E-Mail) zustande. Vertragssprache ist
          Deutsch.
        </p>
        <h2>3. Leistungen und Termine</h2>
        <p>
          Umfang und Termine ergeben sich aus der jeweiligen Ausschreibung und
          unserer Bestätigung. Fällt eine Veranstaltung durch den Anbieter aus,
          erhalten Sie einen Ersatztermin oder den vollen Preis zurück.
        </p>
        <h2>4. Preise und Zahlung</h2>
        <p>
          Es gelten die jeweils ausgeschriebenen Preise. Die Zahlung erfolgt im
          Voraus per Überweisung auf das in der Bestätigung genannte Konto.
        </p>
        <h2>5. Stornierung durch Teilnehmer</h2>
        <p>
          Bis 7 Tage vor Beginn können Sie kostenfrei stornieren oder umbuchen
          (Erstattung bereits gezahlter Beträge). Danach ist der volle Preis
          fällig, es sei denn, Sie stellen eine Ersatzperson. Umbuchungen
          bleiben nach Absprache möglich.
        </p>
        <h2>6. Widerrufsrecht</h2>
        <p>
          Bei Veranstaltungen mit festgelegtem Termin besteht nach §&nbsp;312g
          Abs.&nbsp;2 Nr.&nbsp;9 BGB kein Widerrufsrecht (Verträge über
          Freizeitdienstleistungen zu einem bestimmten Zeitraum). Im Übrigen
          gelten die gesetzlichen Bestimmungen.
        </p>
        <h2>7. Haftung</h2>
        <p>
          Der Anbieter haftet unbeschränkt bei Vorsatz und grober Fahrlässigkeit
          sowie bei Verletzung von Leben, Körper oder Gesundheit. Bei leicht
          fahrlässiger Verletzung wesentlicher Vertragspflichten ist die Haftung
          auf den vorhersehbaren, vertragstypischen Schaden begrenzt. Für
          Inhalte externer Links und Plattformen (z.&nbsp;B. WhatsApp,
          Bridge-Server) wird keine Haftung übernommen.
        </p>
        <h2>8. Lehrmaterialien</h2>
        <p>
          Ausgehändigte Unterlagen sind ausschließlich für Ihren persönlichen
          Gebrauch bestimmt und dürfen nicht weitergegeben oder veröffentlicht
          werden.
        </p>
        <h2>9. Anwendbares Recht und Streitbeilegung</h2>
        <p>
          Es gilt deutsches Recht. Gerichtsstand für Verbraucher ist deren
          Wohnsitzgericht. Die EU-Plattform zur Online-Streitbeilegung wurde
          2025 eingestellt. Wir sind weder bereit noch verpflichtet, an einem
          Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle
          teilzunehmen.
        </p>
        <h2>10. Schlussbestimmungen</h2>
        <p>
          Sollten einzelne Bestimmungen unwirksam sein, bleibt der Vertrag im
          Übrigen wirksam. An die Stelle der unwirksamen Bestimmung tritt die
          gesetzliche Regelung.
        </p>
      </div>
    </PageShell>
  );
}
