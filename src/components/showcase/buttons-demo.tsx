import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { SearchIcon, ArrowRightIcon } from 'lucide-react';

export function ButtonsDemo() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <Button>Primär-CTA</Button>
        <Button variant="secondary">Sekundär</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="link">Quiet-Link</Button>
        <Button variant="destructive">Löschen</Button>
        <Button disabled>
          <Spinner data-icon="inline-start" />
          Speichert …
        </Button>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Button size="sm">Klein</Button>
        <Button size="lg">Groß</Button>
        <Button>
          <SearchIcon data-icon="inline-start" />
          Suchen
        </Button>
        <Button>
          Weiter
          <ArrowRightIcon data-icon="inline-end" />
        </Button>
      </div>
    </div>
  );
}
