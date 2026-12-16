import { pageMetadata } from '@lib/seo';
import { PageShell } from '@components/layout/PageShell';
import { RelatedContent } from '@components/govuk/RelatedContent';
import { contact } from '@lib/site';
const title = 'Datenschutzerklärung';
const description =
  'Wie wir mit Ihren Daten umgehen: kurz, ohne Tracking und ohne Kleingedrucktes.';
export const metadata = pageMetadata({
  title,
  description:
    'Datenschutzerklärung von Bridge mit Alexander: Wie wir Ihre Daten bei Konto, Anmeldung und Kontakt verarbeiten – kurz, ohne Tracking und ohne Kleingedrucktes.',
  path: '/datenschutz',
});
export default function Page() {
  return (
    <PageShell
      title={title}
      lead={description}
      width="two-thirds"
      breadcrumbs={[{ label: 'Startseite', href: '/' }]}
      sidebar={
        <RelatedContent
          title="Weitere Informationen"
          links={[{ label: 'AGB', href: '/agb' }]}
        />
      }
    >
      <div className="app-prose">
        <p>
          <strong>Stand: Oktober 2026.</strong>
        </p>
        <h2>1. Verantwortlicher</h2>
        <p>
          Alexander Smirnov
          <br />
          E-Mail: <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </p>
        <h2>2. Grundsätze dieser Website</h2>
        <p>Diese Website kommt ohne Tracking aus. Konkret bedeutet das:</p>
        <ul>
          <li>keine Analyse- oder Marketing-Tools,</li>
          <li>keine Cookies zu Tracking- oder Werbezwecken,</li>
          <li>
            kein Newsletter, Benutzerkonten nur auf freiwilliger Basis (siehe
            Abschnitt 5a),
          </li>
          <li>
            keine Zahlungsabwicklung auf der Website (Zahlung per Überweisung).
          </li>
        </ul>
        <h2>3. Hosting und Server-Logs</h2>
        <p>
          Diese Website wird bei der Vercel Inc., 340 S Lemon Ave #4133, Walnut,
          CA 91789, USA, gehostet (Auftragsverarbeitung). Beim Aufruf werden
          technisch bedingt Zugriffsdaten verarbeitet (z.&nbsp;B. IP-Adresse,
          Datum und Uhrzeit, aufgerufene Seite, Browser und Betriebssystem). Die
          Speicherung dient der Sicherheit und dem stabilen Betrieb und erfolgt
          auf Grundlage von Art.&nbsp;6 Abs.&nbsp;1 lit.&nbsp;f DSGVO. Logdaten
          werden kurzfristig gelöscht, in der Regel innerhalb von 14&nbsp;Tagen.
          Da der Anbieter in den USA sitzt, kann eine Übermittlung in ein
          Drittland stattfinden; sie stützt sich auf den
          Angemessenheitsbeschluss zum EU-US Data Privacy Framework sowie den
          Auftragsverarbeitungsvertrag mit dem Anbieter.
        </p>
        <h2>4. Technisch notwendige Speicherung</h2>
        <p>
          Diese Website speichert keine Schriftgrößen-Einstellungen und setzt
          keine Cookies für Tracking- oder Werbezwecke.
        </p>
        <h2>5. Kontaktaufnahme</h2>
        <p>
          Wenn Sie uns per E-Mail schreiben, verarbeiten wir Ihre Angaben zur
          Bearbeitung der Anfrage (Art.&nbsp;6 Abs.&nbsp;1 lit.&nbsp;b oder
          lit.&nbsp;f DSGVO). Die Daten löschen wir, sobald die Angelegenheit
          erledigt ist und keine gesetzlichen Aufbewahrungspflichten bestehen.
        </p>
        <p>
          Für die Anmeldung per WhatsApp gelten zusätzlich die Bedingungen und
          die Datenverarbeitung der WhatsApp Ireland Limited (Meta-Konzern);
          dabei können Daten auch in die USA übertragen werden. Auf die
          Datenverarbeitung durch WhatsApp haben wir keinen Einfluss — beachten
          Sie deren Datenschutzerklärung.
        </p>
        <h2>5a. Benutzerkonto</h2>
        <p>
          Wenn Sie ein Konto erstellen, speichern wir Ihren Namen, Ihre
          E-Mail-Adresse, Ihr (verschlüsseltes) Passwort sowie freiwillig Ihre
          Telefonnummer und DBV-Nummer. Außerdem speichern wir Ihre Anmeldungen
          zu Kursen und Reisen sowie, wenn Sie angemeldet ein Quiz beantworten,
          welche Quizfrage Sie beantwortet haben, ob richtig oder falsch und
          wann; so zeigen wir Ihnen Ihren Fortschritt an. Die Daten werden beim
          Dienstleister Supabase (Auftragsverarbeitung) in einem Rechenzentrum
          in der EU (Frankfurt) gespeichert (Art.&nbsp;6 Abs.&nbsp;1 lit.&nbsp;b
          DSGVO). Für die Anmeldung setzt die Website technisch notwendige
          Cookies (Sitzung); Tracking findet nicht statt. Geschützte Unterlagen
          stehen nur angemeldeten Nutzern zur Verfügung. Sie können Ihre Daten
          im Konto jederzeit herunterladen, ändern oder das Konto selbst
          löschen; dabei werden alle Daten entfernt.
        </p>
        <h2>6. Externe Links</h2>
        <p>
          Diese Website enthält Links zu externen Plattformen (z.&nbsp;B.
          Bridge-Servern oder Kartendiensten). Beim Anklicken verlassen Sie
          unser Angebot; es gelten dann die Erklärungen der jeweiligen Anbieter.
        </p>
        <h2>7. Ihre Rechte</h2>
        <p>Sie haben das Recht auf:</p>
        <ul>
          <li>Auskunft über gespeicherte Daten (Art.&nbsp;15 DSGVO),</li>
          <li>Berichtigung unrichtiger Daten (Art.&nbsp;16 DSGVO),</li>
          <li>
            Löschung und Einschränkung der Verarbeitung (Art.&nbsp;17, 18
            DSGVO),
          </li>
          <li>Datenübertragbarkeit (Art.&nbsp;20 DSGVO),</li>
          <li>
            Widerspruch gegen Verarbeitungen auf Grundlage berechtigter
            Interessen (Art.&nbsp;21 DSGVO),
          </li>
          <li>
            Widerruf erteilter Einwilligungen mit Wirkung für die Zukunft.
          </li>
        </ul>
        <p>
          Außerdem können Sie sich bei einer Aufsichtsbehörde beschweren, etwa
          beim Unabhängigen Landeszentrum für Datenschutz Schleswig-Holstein
          (ULD). Eine automatisierte Entscheidungsfindung oder Profilbildung
          findet nicht statt.
        </p>
      </div>
    </PageShell>
  );
}
