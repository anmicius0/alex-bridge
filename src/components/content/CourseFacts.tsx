import { SummaryList } from '@components/govuk/SummaryList';

export function CourseFacts({
  facts,
}: {
  facts: { term: string; value: string }[];
}) {
  return (
    <div className="app-course-facts govuk-!-margin-bottom-7">
      <SummaryList
        rows={facts.map((fact) => ({
          key: fact.term,
          value: (
            <span
              dangerouslySetInnerHTML={{
                __html: fact.value.replaceAll('<a ', '<a class="govuk-link" '),
              }}
            />
          ),
        }))}
      />
    </div>
  );
}
