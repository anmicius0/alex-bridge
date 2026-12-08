export function PageHeader({
  title,
  description,
  caption,
}: {
  title: string;
  description?: string;
  caption?: string;
}) {
  return (
    <>
      {caption && <span className="govuk-caption-xl">{caption}</span>}
      <h1 className="govuk-heading-xl">{title}</h1>
      {description && <p className="govuk-body-l">{description}</p>}
    </>
  );
}
