import {
  FieldGroup,
  Field,
  FieldLabel,
  FieldDescription,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

export function FormFieldsDemo() {
  return (
    <FieldGroup>
      <Field>
        <FieldLabel htmlFor="ds-name">Name</FieldLabel>
        <Input id="ds-name" placeholder="Vor- und Nachname" />
        <FieldDescription>
          So erscheint der Name auf der Anmeldung.
        </FieldDescription>
      </Field>
      <Field data-invalid>
        <FieldLabel htmlFor="ds-mail">E-Mail</FieldLabel>
        <Input
          id="ds-mail"
          type="email"
          aria-invalid
          placeholder="name@beispiel.de"
        />
        <FieldDescription>Diese Adresse ist ungültig.</FieldDescription>
      </Field>
      <Field data-disabled>
        <FieldLabel htmlFor="ds-code">Mitgliedsnummer</FieldLabel>
        <Input
          id="ds-code"
          disabled
          placeholder="Wird nach Anmeldung vergeben"
        />
      </Field>
      <Field>
        <FieldLabel htmlFor="ds-notiz">Nachricht</FieldLabel>
        <Textarea id="ds-notiz" placeholder="Wünsche und Vorkenntnisse …" />
      </Field>
    </FieldGroup>
  );
}
