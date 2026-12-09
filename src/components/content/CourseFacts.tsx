export function CourseFacts({
  facts,
}: {
  facts: { term: string; value: string }[];
}) {
  return (
    <div className="app-contact">
      {facts.map((fact) => (
        <p className="govuk-body" key={fact.term}>
          <strong>{fact.term}:</strong>{' '}
          <span
            dangerouslySetInnerHTML={{
              __html: fact.value.replaceAll('<a ', '<a class="govuk-link" '),
            }}
          />
        </p>
      ))}
    </div>
  );
}
