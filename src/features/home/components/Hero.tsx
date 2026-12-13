import { StartButton } from '@components/govuk/StartButton';

export function Hero() {
  return (
    <section className="app-home-hero" aria-labelledby="home-hero-title">
      <div className="govuk-width-container">
        <div className="govuk-grid-row">
          <div className="govuk-grid-column-two-thirds">
            <h1 className="govuk-heading-xl" id="home-hero-title">
              Bridge lernen mit Alexander: mit Herz, Können und Geduld.
            </h1>
            <p className="app-home-hero__credential">
              Mit Alexander Smirnov – Deutscher Paarmeister 2025, Lübeck &amp;
              online
            </p>
            <StartButton href="/kurse" label="Kurse finden" inverse />
          </div>
        </div>
      </div>
    </section>
  );
}
