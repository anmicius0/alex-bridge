import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';

export function TableDemo() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Kurs</TableHead>
          <TableHead>Termin</TableHead>
          <TableHead>Plätze</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>Tageskurs Reizung</TableCell>
          <TableCell>12. Nov 2026</TableCell>
          <TableCell>
            <Badge variant="secondary">4 frei</Badge>
          </TableCell>
        </TableRow>
        <TableRow>
          <TableCell>Seminar Gegenspiel</TableCell>
          <TableCell>28. Nov 2026</TableCell>
          <TableCell>
            <Badge variant="secondary">7 frei</Badge>
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}

export function AvatarDemo() {
  return (
    <div className="flex items-center gap-3">
      <Avatar>
        <AvatarImage src="/alex/square.webp" alt="Alexander Smirnov" />
        <AvatarFallback>AS</AvatarFallback>
      </Avatar>
      <p className="type-paragraph-s">Avatar trägt immer einen Fallback.</p>
    </div>
  );
}
