import Link from 'next/link';
import { contact } from '@lib/site';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="govuk-footer">
      <div className="govuk-width-container">
        <div className="govuk-footer__navigation govuk-!-display-none-print">
          <div className="govuk-footer__section govuk-grid-column-two-thirds">
            <h2 className="govuk-footer__heading govuk-heading-m">Lernen</h2>
            <ul className="govuk-footer__list govuk-footer__list--columns-2">
              <li className="govuk-footer__list-item">
                <Link className="govuk-footer__link" href="/kurse">
                  Kurse
                </Link>
              </li>
              <li className="govuk-footer__list-item">
                <Link className="govuk-footer__link" href="/quiz">
                  Quiz
                </Link>
              </li>
              <li className="govuk-footer__list-item">
                <Link className="govuk-footer__link" href="/file">
                  Unterlagen
                </Link>
              </li>
              <li className="govuk-footer__list-item">
                <Link className="govuk-footer__link" href="/blog">
                  Blog
                </Link>
              </li>
              <li className="govuk-footer__list-item">
                <Link className="govuk-footer__link" href="/holiday">
                  Alle Reisen
                </Link>
              </li>
            </ul>
          </div>
          <div className="govuk-footer__section govuk-grid-column-one-third">
            <h2 className="govuk-footer__heading govuk-heading-m">Kontakt</h2>
            <ul className="govuk-footer__list">
              <li className="govuk-footer__list-item">
                <a
                  className="govuk-footer__link"
                  href={`mailto:${contact.email}`}
                >
                  E-Mail: {contact.email}
                </a>
              </li>
              <li className="govuk-footer__list-item">
                <a className="govuk-footer__link" href={contact.whatsappUrl}>
                  WhatsApp: {contact.whatsappLabel}
                </a>
              </li>
            </ul>
          </div>
        </div>
        <hr className="govuk-footer__section-break" />
        <div className="govuk-footer__meta">
          <div className="govuk-footer__meta-item govuk-footer__meta-item--grow">
            <h2 className="govuk-visually-hidden">Support-Links</h2>
            <ul className="govuk-footer__inline-list govuk-!-display-none-print">
              <li className="govuk-footer__inline-list-item">
                <Link className="govuk-footer__link" href="/datenschutz">
                  Datenschutz
                </Link>
              </li>
              <li className="govuk-footer__inline-list-item">
                <Link className="govuk-footer__link" href="/agb">
                  AGB
                </Link>
              </li>
              {process.env.NODE_ENV !== 'production' && (
                <li className="govuk-footer__inline-list-item">
                  <Link className="govuk-footer__link" href="/design-system">
                    Design-System
                  </Link>
                </li>
              )}
            </ul>
            <div className="govuk-footer__meta-custom">
              © {year} Bridge mit Alexander. Alle Rechte vorbehalten.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
