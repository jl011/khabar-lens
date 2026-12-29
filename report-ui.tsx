import type { ReactNode } from "react";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

export function PageIntro({ kicker, title, children }: { kicker: string; title: string; children: ReactNode }) {
  return (
    <div className="max-w-3xl">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-fake">{kicker}</p>
      <h1 className="mt-3 text-4xl font-semibold leading-tight sm:text-5xl">{title}</h1>
      <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{children}</p>
    </div>
  );
}

export function Section({ title, lead, children }: { title: string; lead?: string; children: ReactNode }) {
  return (
    <section className="mt-16">
      <h2 className="border-b border-foreground pb-2 text-2xl font-semibold">{title}</h2>
      {lead ? <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">{lead}</p> : null}
      <div className="mt-6">{children}</div>
    </section>
  );
}

export function DataTable({
  headers,
  rows,
  highlightRow,
}: {
  headers: string[];
  rows: string[][];
  highlightRow?: number;
}) {
  return (
    <div className="overflow-x-auto rounded-md border border-border bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            {headers.map((h) => (
              <TableHead key={h} className="whitespace-nowrap font-mono text-xs uppercase tracking-wide">
                {h}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row, i) => (
            <TableRow key={row[0] ?? i} className={cn(i === highlightRow && "bg-accent font-medium")}>
              {row.map((cell, j) => (
                <TableCell key={j} className={cn("align-top", j === 0 && "font-medium")}>
                  {cell}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

/** A signed bar: positive values grow right in the "fake" colour, negative left in "real". */
export function SignedBar({ score, max }: { score: number; max: number }) {
  const width = max > 0 ? Math.min(100, (Math.abs(score) / max) * 100) : 0;
  return (
    <div className="grid h-3 grid-cols-2" aria-hidden="true">
      <div className="flex justify-end border-r border-foreground/40">
        {score < 0 ? <div className="h-full bg-real" style={{ width: `${width}%` }} /> : null}
      </div>
      <div>{score > 0 ? <div className="h-full bg-fake" style={{ width: `${width}%` }} /> : null}</div>
    </div>
  );
}
