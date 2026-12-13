import Image from 'next/image';
import Link from 'next/link';
import portraitImage from '@assets/alex/portrait.webp';
import { DateDisplay } from '@components/content/DateDisplay';
import { SummaryCard, SummaryList } from '@components/govuk/SummaryList';
import { ActionLink } from '@components/govuk/ActionLink';
import { NotificationBanner } from '@components/govuk/NotificationBanner';
import { Hero } from '@features/home/components/Hero';
import { getHolidayGroups, getSortedBlogPosts } from '@lib/collections';

export default async function HomePage() {
  const [posts, { upcoming }] = await Promise.all([
    getSortedBlogPosts(),
    getHolidayGroups(),
  ]);
  const latestPost = posts[0];

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="govuk-main-wrapper govuk-!-padding-top-0"
    >
      <Hero />

      <section
        className="app-home-quick-links"
        aria-labelledby="quick-links-heading"
      >
        <div className="govuk-width-container">
          <h2 className="govuk-heading-l" id="quick-links-heading">
            Beliebt bei Bridge mit Alexander
          </h2>
          <ul className="govuk-grid-row app-home-quick-links__list">
            <li className="govuk-grid-column-one-third app-home-quick-links__item">
              <ActionLink href="/kurse" large>
                Kurse entdecken
              </ActionLink>
            </li>
            <li className="govuk-grid-column-one-third app-home-quick-links__item">
              <ActionLink href="/quiz" large>
                Bridge-Wissen üben
              </ActionLink>
            </li>
            <li className="govuk-grid-column-one-third app-home-quick-links__item">
              <ActionLink href="/holiday" large>
                Bridge-Reisen ansehen
              </ActionLink>
            </li>
            <li className="govuk-grid-column-one-third app-home-quick-links__item">
              <ActionLink href="/blog" large>
                Blog lesen
              </ActionLink>
            </li>
            <li className="govuk-grid-column-one-third app-home-quick-links__item">
              <ActionLink href="/file" large>
                Unterlagen herunterladen
              </ActionLink>
            </li>
            <li className="govuk-grid-column-one-third app-home-quick-links__item">
              <ActionLink href="/kurse/blitzseminare" large>
                Blitzseminare buchen
              </ActionLink>
            </li>
          </ul>
        </div>
      </section>

      {latestPost && (
        <div className="govuk-width-container">
          <div className="app-news-banner">
            <NotificationBanner id="news-banner-title" title="Neu im Blog">
              <p className="govuk-notification-banner__heading">
                <Link
                  className="govuk-notification-banner__link"
                  href={`/blog/${latestPost.id}`}
                >
                  {latestPost.data.title}
                </Link>
              </p>
            </NotificationBanner>
          </div>
        </div>
      )}

      <div className="govuk-width-container">
        <div className="govuk-grid-row app-border-top-blue">
          <section
            className="govuk-grid-column-two-thirds"
            aria-labelledby="about-heading"
          >
            <h2 className="govuk-heading-l" id="about-heading">
              Alexander Smirnov – Bridge aus Leidenschaft
            </h2>
            <p className="govuk-body-l">
              Mein Ziel ist es, Bridge verständlich, spannend und mit Freude zu
              vermitteln – vom ersten Kontakt mit den Karten bis zur
              strategischen Weiterentwicklung ambitionierter Spieler.
            </p>

            <h3 className="govuk-heading-m">Mein Weg zum Bridge</h3>
            <p className="govuk-body">
              Meine Begeisterung für Bridge begann mit 5 Jahren. Mein Vater
              spielte Bridge und brachte mir das Spiel bei. Mit 9 Jahren nahm
              ich an meinem ersten Clubturnier teil, mit 17 Jahren wurde ich in
              die Juniorennationalmannschaft berufen.
            </p>
            <p className="govuk-body">
              Seit 1997 bin ich Mitglied im Lübecker Bridge-Club. Zu meinen
              sportlichen Erfolgen zählen mehrere deutsche Meistertitel.
            </p>

            <h3 className="govuk-heading-m">Unterricht seit meiner Jugend</h3>
            <p className="govuk-body">
              Mit 16 Jahren begann ich, eine kleine private Gruppe zu
              unterrichten. Daraus entwickelte sich ein vielseitiges Angebot aus
              Tagesseminaren, Kursen und Workshops. Seit 2004 unterrichte ich
              auch Anfänger.
            </p>

            <h3 className="govuk-heading-m">Online-Unterricht seit 2020</h3>
            <p className="govuk-body">
              Seit 2020 habe ich mich zusätzlich auf Online-Bridgeunterricht
              spezialisiert. Er verbindet moderne Technik mit persönlicher
              Betreuung. Beim Online-Unterricht:
            </p>
            <ul className="govuk-list govuk-list--bullet">
              <li>nehmen Sie von überall teil und sparen sich die Anfahrt</li>
              <li>
                analysieren wir Reizungen, Spielverläufe und einzelne Karten
                gemeinsam am Bildschirm
              </li>
              <li>
                spielen wir jederzeit Boards, stellen Spielsituationen nach und
                probieren verschiedene Lösungswege aus
              </li>
              <li>
                sehen alle Teilnehmer dieselben Karten, Reizverläufe und
                Spielzüge
              </li>
              <li>
                besprechen wir Ihre Fragen direkt und ausführlich an konkreten
                Spielsituationen
              </li>
            </ul>

            <h3 className="govuk-heading-m">Mein Angebot</h3>
            <SummaryList
              rows={[
                {
                  key: 'Unterricht',
                  value: 'Bridgeunterricht für alle Spielstufen',
                },
                {
                  key: 'Coaching',
                  value: 'Individuelles Training für ambitionierte Spieler',
                },
                {
                  key: 'Reisen',
                  value: 'Begleitete Bridge-Reisen mit Unterricht',
                },
                {
                  key: 'Standorte',
                  value: 'Lübeck, Travemünde, Timmendorfer Strand und online',
                },
              ]}
            />
          </section>
          <div className="govuk-grid-column-one-third">
            <Image
              src={portraitImage}
              alt="Porträt von Alexander Smirnov in dunklem Anzug"
              width={232}
              height={284}
              className="app-image govuk-!-margin-bottom-4"
            />
          </div>
        </div>

        <div className="govuk-grid-row app-border-top-blue">
          <section
            className="govuk-grid-column-two-thirds app-cards"
            aria-labelledby="hobby-heading"
          >
            <h2 className="govuk-heading-l" id="hobby-heading">
              Ihr neues Hobby
            </h2>
            <ul className="app-card-list">
              <li className="app-card-list__item">
                <article>
                  <h3 className="app-cards__heading">
                    <Link
                      href="/kurse"
                      className="govuk-link app-home-cards__link"
                    >
                      Bridge Schritt für Schritt lernen
                    </Link>
                  </h3>
                  <p className="govuk-body app-card-list__description">
                    Entdecken Sie Kurse und Webinare und finden Sie den
                    passenden Einstieg.
                  </p>
                </article>
              </li>
              <li className="app-card-list__item">
                <article>
                  <h3 className="app-cards__heading">
                    <Link
                      href="/quiz"
                      className="govuk-link app-home-cards__link"
                    >
                      Spielzüge und Reizung üben
                    </Link>
                  </h3>
                  <p className="govuk-body app-card-list__description">
                    Wenden Sie Ihr Wissen mit einer neuen Quizfrage an.
                  </p>
                </article>
              </li>
              <li className="app-card-list__item">
                <article>
                  <h3 className="app-cards__heading">
                    <Link
                      href="/holiday"
                      className="govuk-link app-home-cards__link"
                    >
                      Gemeinsam Bridge erleben
                    </Link>
                  </h3>
                  <p className="govuk-body app-card-list__description">
                    Lernen Sie Mitspielerinnen und Mitspieler auf begleiteten
                    Bridge-Reisen kennen.
                  </p>
                </article>
              </li>
            </ul>
          </section>

          <section
            className="govuk-grid-column-one-third"
            aria-labelledby="trips-heading"
          >
            <h2 className="govuk-heading-m" id="trips-heading">
              Kommende Reisen
            </h2>
            {upcoming[0] ? (
              <SummaryCard
                title="Nächste Bridge-Reise"
                action={{
                  href: `/holiday/${upcoming[0].id}`,
                  label: 'Details ansehen',
                  visuallyHiddenText: `zu ${upcoming[0].data.title}`,
                }}
              >
                <SummaryList
                  noBorder
                  rows={[
                    { key: 'Titel', value: upcoming[0].data.title },
                    {
                      key: 'Beginn',
                      value: <DateDisplay date={upcoming[0].data.time} />,
                    },
                  ]}
                />
              </SummaryCard>
            ) : (
              <p className="govuk-body">
                <ActionLink href="/holiday">
                  Alle Bridge-Reisen ansehen
                </ActionLink>
              </p>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
