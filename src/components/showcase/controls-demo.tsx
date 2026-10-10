'use client';

import {
  FieldGroup,
  Field,
  FieldLabel,
  FieldSet,
  FieldLegend,
} from '@/components/ui/field';
import {
  InputGroup,
  InputGroupInput,
  InputGroupAddon,
} from '@/components/ui/input-group';
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectGroup,
  SelectItem,
} from '@/components/ui/select';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { Switch } from '@/components/ui/switch';
import { Checkbox } from '@/components/ui/checkbox';
import { SearchIcon } from 'lucide-react';

const formats = [
  { label: 'Kursformat wählen', value: null },
  { label: 'Tageskurs', value: 'tag' },
  { label: 'Wochenend-Seminar', value: 'wochenende' },
  { label: 'Online', value: 'online' },
];

export function ControlsDemo() {
  return (
    <FieldGroup>
      <Field>
        <FieldLabel htmlFor="ds-format">Kursformat</FieldLabel>
        <Select items={formats}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {formats
                .filter((f) => f.value)
                .map((f) => (
                  <SelectItem key={f.value} value={f.value}>
                    {f.label}
                  </SelectItem>
                ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </Field>
      <Field>
        <FieldLabel htmlFor="ds-suche">Suche</FieldLabel>
        <InputGroup>
          <InputGroupInput id="ds-suche" placeholder="Thema suchen …" />
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>
        </InputGroup>
      </Field>
      <Field orientation="horizontal">
        <FieldLabel id="ds-rhythmus">Rhythmus</FieldLabel>
        <ToggleGroup
          aria-labelledby="ds-rhythmus"
          defaultValue={['woche']}
          spacing={2}
        >
          <ToggleGroupItem value="tag">Tag</ToggleGroupItem>
          <ToggleGroupItem value="woche">Woche</ToggleGroupItem>
          <ToggleGroupItem value="monat">Monat</ToggleGroupItem>
        </ToggleGroup>
      </Field>
      <FieldSet>
        <FieldLegend variant="label">Präferenzen</FieldLegend>
        <FieldGroup className="gap-3">
          <Field orientation="horizontal">
            <Checkbox id="ds-news" />
            <FieldLabel htmlFor="ds-news" className="font-normal">
              Neuigkeiten erhalten
            </FieldLabel>
          </Field>
          <Field orientation="horizontal">
            <Switch id="ds-online" />
            <FieldLabel htmlFor="ds-online" className="font-normal">
              Online teilnehmen
            </FieldLabel>
          </Field>
        </FieldGroup>
      </FieldSet>
    </FieldGroup>
  );
}
