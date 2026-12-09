import Image from 'next/image';
import Link from 'next/link';
import portraitImage from '@assets/alex/portrait.webp';
import { DateDisplay } from '@components/content/DateDisplay';
import { SummaryCard, SummaryList } from '@components/govuk/SummaryList';
import { ActionLink } from '@components/govuk/ActionLink';
import { NotificationBanner } from '@components/govuk/NotificationBanner';
import { Hero } from '@features/home/components/Hero';
import { getHolidayGroups, getSortedBlogPosts } from '@lib/collections';

export const metadata = { title: 'Bridge mit Alexander' };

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
              Über Alexander Smirnov
            </h2>
            <p className="govuk-body-l">
              Dein Begleiter vom ersten Stich bis zum ersten Turnier.
            </p>
            <p className="govuk-body">
              Bridge ist meine Leidenschaft. Seit über 30 Jahren zeige ich
              Menschen, wie faszinierend dieses Spiel ist. Ich erkläre komplexe
              Regeln einfach, damit du schnell Freude am Spiel findest.
            </p>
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
                  value: 'Lübeck, Travemünde, Timmendorfer Strand & Online',
                },
              ]}
            />
          </section>
          <div className="govuk-grid-column-one-third">
            <Image
              src={portraitImage}
              alt="Alexander Smirnov, Bridge-Großmeister und Coach"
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
              Dein neues Hobby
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
                    Entdecke Kurse und Webinare und finde den passenden
                    Einstieg.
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
                    Wende dein Wissen mit einer neuen Quizfrage an.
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
                    Lerne Mitspielerinnen und Mitspieler auf begleiteten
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
