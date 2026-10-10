import {
  NativeSelect,
  NativeSelectOptGroup,
  NativeSelectOption,
} from '@/components/ui/native-select';
import { Kbd, KbdGroup } from '@/components/ui/kbd';
import {
  Item,
  ItemGroup,
  ItemMedia,
  ItemContent,
  ItemTitle,
  ItemDescription,
  ItemActions,
} from '@/components/ui/item';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { Calendar } from '@/components/ui/calendar';
import { Button } from '@/components/ui/button';
import { CalendarIcon } from 'lucide-react';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import { ButtonGroup, ButtonGroupText } from '@/components/ui/button-group';
import { Label } from '@/components/ui/label';

export function RatioDemo() {
  return (
    <AspectRatio ratio={16 / 9}>
      <div className="flex size-full items-center justify-center rounded-xl bg-muted">
        <p className="type-detail-xs text-muted-foreground">
          16 : 9 Medienrahmen
        </p>
      </div>
    </AspectRatio>
  );
}

export function GroupDemo() {
  return (
    <ButtonGroup>
      <ButtonGroupText>Kurs</ButtonGroupText>
      <Button variant="outline" size="sm">
        Tag
      </Button>
      <Button variant="outline" size="sm">
        Woche
      </Button>
    </ButtonGroup>
  );
}

export function LabelDemo() {
  return (
    <div className="flex items-center gap-3">
      <CalendarIcon className="size-4 text-muted-foreground" />
      <Label htmlFor="ds-termin">Wunschtermin</Label>
      <span className="type-paragraph-s">12. Nov 2026</span>
    </div>
  );
}

export function NativeSelectDemo() {
  return (
    <NativeSelect defaultValue="tag" aria-label="Kursformat">
      <NativeSelectOptGroup label="Präsenz">
        <NativeSelectOption value="tag">Tageskurs</NativeSelectOption>
        <NativeSelectOption value="wochenende">
          Wochenend-Seminar
        </NativeSelectOption>
      </NativeSelectOptGroup>
      <NativeSelectOptGroup label="Digital">
        <NativeSelectOption value="online">Online</NativeSelectOption>
      </NativeSelectOptGroup>
    </NativeSelect>
  );
}

export function KbdDemo() {
  return (
    <p className="type-paragraph-s flex items-center gap-2">
      Suche öffnen mit
      <KbdGroup>
        <Kbd>Strg</Kbd>
        <Kbd>K</Kbd>
      </KbdGroup>
    </p>
  );
}

export function ItemDemo() {
  return (
    <ItemGroup>
      <Item>
        <ItemMedia variant="icon">
          <CalendarIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Tageskurs Reizung</ItemTitle>
          <ItemDescription>
            12. Nov 2026 · Lübeck · 4 Plätze frei
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button size="sm">Anmelden</Button>
        </ItemActions>
      </Item>
    </ItemGroup>
  );
}

export function ScrollDemo() {
  return (
    <ScrollArea className="h-32 rounded-lg border p-4">
      <div className="flex flex-col gap-2">
        {Array.from({ length: 12 }, (_, i) => (
          <p key={i} className="type-paragraph-s">
            Archiv-Eintrag {i + 1} — ruhig lesen, nichts blinkt.
          </p>
        ))}
      </div>
      <ScrollBar />
    </ScrollArea>
  );
}

export function CalendarDemo() {
  return <Calendar mode="single" defaultSelected={new Date(2026, 10, 12)} />;
}
