import type { ReactNode } from 'react';

export type CourseFact = { term: string; value: ReactNode };

export function CourseFacts({ facts }: { facts: CourseFact[] }) {
  return (
    <div className="app-contact">
      {facts.map((fact) => (
        <p className="govuk-body" key={fact.term}>
          <strong>{fact.term}:</strong> {fact.value}
        </p>
      ))}
    </div>
  );
}

/** External link, named after the destination as on GOV.UK. */
export function BridgeBaseLink() {
  return (
    <a className="govuk-link" href="https://www.bridgebase.com">
      Bridge Base Online (BBO)
    </a>
  );
}
