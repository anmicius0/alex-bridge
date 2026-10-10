'use client';

import { Button } from '@/components/ui/button';
import { Field, FieldLabel } from '@/components/ui/field';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Toggle } from '@/components/ui/toggle';
import { Slider } from '@/components/ui/slider';
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
  InputOTPSeparator,
} from '@/components/ui/input-otp';
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from '@/components/ui/collapsible';
import {
  HoverCard,
  HoverCardTrigger,
  HoverCardContent,
} from '@/components/ui/hover-card';
import {
  Command,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
} from '@/components/ui/command';
import {
  Menubar,
  MenubarMenu,
  MenubarTrigger,
  MenubarContent,
  MenubarGroup,
  MenubarLabel,
  MenubarItem,
  MenubarSeparator,
} from '@/components/ui/menubar';
import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
} from '@/components/ui/alert-dialog';
import {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuSeparator,
} from '@/components/ui/context-menu';
import { DirectionProvider } from '@/components/ui/direction';
import {
  Combobox,
  ComboboxInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxList,
  ComboboxItem,
} from '@/components/ui/combobox';
import { BookmarkIcon } from 'lucide-react';

const kurse = ['Tageskurs', 'Wochenend-Seminar', 'Online', 'Einzelcoaching'];

export function RadioDemo() {
  return (
    <RadioGroup defaultValue="tag">
      <Field orientation="horizontal">
        <RadioGroupItem value="tag" id="ds-r1" />
        <FieldLabel htmlFor="ds-r1" className="font-normal">
          Tageskurs
        </FieldLabel>
      </Field>
      <Field orientation="horizontal">
        <RadioGroupItem value="wochenende" id="ds-r2" />
        <FieldLabel htmlFor="ds-r2" className="font-normal">
          Wochenend-Seminar
        </FieldLabel>
      </Field>
    </RadioGroup>
  );
}

export function ToggleDemo() {
  return (
    <div className="flex items-center gap-3">
      <Toggle aria-label="Lesezeichen" defaultPressed>
        <BookmarkIcon />
      </Toggle>
      <Toggle aria-label="Fettdruck">Fett</Toggle>
    </div>
  );
}

export function SliderDemo() {
  return <Slider defaultValue={50} max={100} step={1} aria-label="Tempo" />;
}

export function OtpDemo() {
  return (
    <InputOTP maxLength={6} aria-label="Bestätigungscode">
      <InputOTPGroup>
        <InputOTPSlot index={0} />
        <InputOTPSlot index={1} />
        <InputOTPSlot index={2} />
      </InputOTPGroup>
      <InputOTPSeparator />
      <InputOTPGroup>
        <InputOTPSlot index={3} />
        <InputOTPSlot index={4} />
        <InputOTPSlot index={5} />
      </InputOTPGroup>
    </InputOTP>
  );
}

export function CollapsibleDemo() {
  return (
    <Collapsible>
      <CollapsibleTrigger render={<Button variant="outline" />}>
        Details einblenden
      </CollapsibleTrigger>
      <CollapsibleContent>
        <p className="type-paragraph-s pt-3">
          Ruhig aufgeklappt: Material, Zeiten und Anreise stehen hier.
        </p>
      </CollapsibleContent>
    </Collapsible>
  );
}

export function HoverCardDemo() {
  return (
    <HoverCard>
      <HoverCardTrigger render={<Button variant="link" />}>
        Alexander Smirnov
      </HoverCardTrigger>
      <HoverCardContent>
        <p className="type-paragraph-s">
          Deutscher Meister · Bridge-Lehrer in Lübeck.
        </p>
      </HoverCardContent>
    </HoverCard>
  );
}

export function CommandDemo() {
  return (
    <Command>
      <CommandInput placeholder="Befehl oder Seite suchen …" />
      <CommandList>
        <CommandEmpty>Nichts gefunden.</CommandEmpty>
        <CommandGroup>
          <CommandItem>Kurse</CommandItem>
          <CommandItem>Reisen</CommandItem>
          <CommandItem>Über uns</CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  );
}

export function MenubarDemo() {
  return (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>Kurse</MenubarTrigger>
        <MenubarContent>
          <MenubarGroup>
            <MenubarLabel>Angebot</MenubarLabel>
            <MenubarItem>Tageskurs</MenubarItem>
            <MenubarItem>Seminar</MenubarItem>
          </MenubarGroup>
          <MenubarSeparator />
          <MenubarGroup>
            <MenubarItem>Archiv</MenubarItem>
          </MenubarGroup>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Reisen</MenubarTrigger>
        <MenubarContent>
          <MenubarGroup>
            <MenubarItem>Lissabon</MenubarItem>
            <MenubarItem>Timmendorf</MenubarItem>
          </MenubarGroup>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
}

export function AlertDialogDemo() {
  return (
    <AlertDialog>
      <AlertDialogTrigger render={<Button variant="destructive" />}>
        Anmeldung stornieren
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Wirklich stornieren?</AlertDialogTitle>
          <AlertDialogDescription>
            Der reservierte Platz wird wieder freigegeben.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Behalten</AlertDialogCancel>
          <AlertDialogAction>Stornieren</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export function ComboDemo() {
  return (
    <Combobox items={kurse}>
      <ComboboxInput placeholder="Kurs suchen …" />
      <ComboboxContent>
        <ComboboxEmpty>Nichts gefunden.</ComboboxEmpty>
        <ComboboxList>
          {(item: string) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}

export function ContextMenuDemo() {
  return (
    <ContextMenu>
      <ContextMenuTrigger className="flex h-24 items-center justify-center rounded-lg border border-dashed type-paragraph-s">
        Rechtsklick für Optionen
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuGroup>
          <ContextMenuItem>Öffnen</ContextMenuItem>
          <ContextMenuItem>Teilen</ContextMenuItem>
        </ContextMenuGroup>
        <ContextMenuSeparator />
        <ContextMenuGroup>
          <ContextMenuItem>Archivieren</ContextMenuItem>
        </ContextMenuGroup>
      </ContextMenuContent>
    </ContextMenu>
  );
}

export function DirectionDemo() {
  return (
    <div dir="rtl">
      <DirectionProvider direction="rtl">
        <div className="flex items-center gap-3 rounded-lg border p-4">
          <Button size="sm">Weiter</Button>
          <p className="type-paragraph-s">
            Provider allein genügt nicht — dir gehört dazu.
          </p>
        </div>
      </DirectionProvider>
    </div>
  );
}
