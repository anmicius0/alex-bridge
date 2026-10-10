import { Badge } from '@/components/ui/badge';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  EmptyDescription,
  EmptyContent,
} from '@/components/ui/empty';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Progress,
  ProgressTrack,
  ProgressIndicator,
} from '@/components/ui/progress';
import { FolderIcon } from 'lucide-react';

export function FeedbackDemo() {
  return (
    <div className="flex flex-col gap-4">
      <Alert>
        <AlertTitle>Hinweis</AlertTitle>
        <AlertDescription>
          Callouts nutzen Alert, keine handgebauten Hinweis-Boxen.
        </AlertDescription>
      </Alert>
      <div className="flex flex-wrap items-center gap-2">
        <Badge>Neu</Badge>
        <Badge variant="secondary">+20,1 %</Badge>
        <Badge variant="outline" className="font-mono">
          Themenreihe · Teil 1 von 4
        </Badge>
        <Badge variant="destructive">Abgesagt</Badge>
      </div>
      <Progress value={62}>
        <ProgressTrack>
          <ProgressIndicator />
        </ProgressTrack>
      </Progress>
      <div className="flex flex-col gap-2">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
      </div>
      <Empty>
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <FolderIcon />
          </EmptyMedia>
          <EmptyTitle>Keine Einträge</EmptyTitle>
          <EmptyDescription>
            Leere Zustände nutzen Empty, kein eigenes Markup.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button variant="outline">Archiv öffnen</Button>
        </EmptyContent>
      </Empty>
      <div className="flex flex-col gap-3">
        <p className="type-detail-xs text-muted-foreground">Oben</p>
        <Separator />
        <p className="type-detail-xs text-muted-foreground">Unten</p>
      </div>
    </div>
  );
}

export function DosDemo() {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      <Alert>
        <AlertTitle>Richtig</AlertTitle>
        <AlertDescription>
          Abstände über gap, gleiche Maße über size, Kürzung über truncate.
        </AlertDescription>
      </Alert>
      <Alert>
        <AlertTitle>Ebenfalls richtig</AlertTitle>
        <AlertDescription>
          Semantische Farben, eingebaute Varianten, Bedingtes über cn.
        </AlertDescription>
      </Alert>
    </div>
  );
}
