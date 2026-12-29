import { createFileRoute } from "@tanstack/react-router";

import { DataTable, PageIntro, Section, SignedBar } from "@/components/report-ui";
import {
  evaluationDimensions,
  modelResults,
  partitions,
  regimes,
  shapExamples,
  training,
  type Regime,
} from "@/lib/report-data";

const description =
  "Held-out test results for XLM-R against classical, neural and transformer baselines, reported separately for English and Hindi.";

export const Route = createFileRoute("/results")({
  head: () => ({
    meta: [
      { title: "Results — Khabar Lens" },
      { name: "description", content: description },
      { property: "og:title", content: "Results — Khabar Lens" },
      { property: "og:description", content: description },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ResultsPage,
});

function F1Bars() {
  return (
    <div className="space-y-4 rounded-md border border-border bg-card p-4 sm:p-6">
      <div className="flex gap-6 font-mono text-xs">
        <span className="flex items-center gap-2">
          <span className="size-3 bg-foreground" /> English Macro-F1
        </span>
        <span className="flex items-center gap-2">
          <span className="size-3 bg-fake" /> Hindi Macro-F1
        </span>
      </div>
      {modelResults.map((m) => (
        <div key={m.model} className="grid gap-1 sm:grid-cols-[10rem_minmax(0,1fr)] sm:items-center sm:gap-4">
          <p className={`text-sm ${m.primary ? "font-semibold" : ""}`}>{m.model}</p>
          <div className="space-y-1">
            {(
              [
                [m.enF1, "bg-foreground"],
                [m.hiF1, "bg-fake"],
              ] as const
            ).map(([value, color]) => (
              <div key={color} className="grid grid-cols-[minmax(0,1fr)_3.5rem] items-center gap-2">
                <div className="h-3 bg-muted">
                  <div className={`h-full ${color}`} style={{ width: `${value}%` }} />
                </div>
                <span className="text-right font-mono text-xs">{value.toFixed(2)}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function ConfusionMatrix({ regime }: { regime: Regime }) {
  const cells = [
    { label: "True fake", value: regime.tp, good: true },
    { label: "Missed fake", value: regime.fn, good: false },
    { label: "Real flagged fake", value: regime.fp, good: false },
    { label: "True real", value: regime.tn, good: true },
  ];
  const total = regime.tp + regime.tn + regime.fp + regime.fn;
  return (
    <div className="rounded-md border border-border bg-card p-4">
      <p className="font-medium">{regime.name}</p>
      <p className="font-mono text-xs text-muted-foreground">Macro-F1 {regime.macroF1.toFixed(2)}%</p>
      <div className="mt-3 grid grid-cols-2 gap-1">
        {cells.map((c) => (
          <div
            key={c.label}
            className="rounded-sm p-3"
            style={{
              backgroundColor: `color-mix(in oklch, var(${c.good ? "--real" : "--fake"}) ${Math.round(8 + (c.value / total) * 110)}%, transparent)`,
            }}
          >
            <p className="font-mono text-xl font-medium">{c.value}</p>
            <p className="text-xs">{c.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ResultsPage() {
  return (
    <div>
      <PageIntro kicker="Experimental results" title="XLM-R leads in both languages — but only with Hindi training data">
        On held-out CONSTRAINT 2021 data, XLM-R reached 97.80% accuracy for English and 96.81% for
        Hindi, just ahead of mBERT and MuRIL. Trained on English alone, it managed only 51.42%
        Macro-F1 on Hindi.
      </PageIntro>

      <Section
        title="Model comparison"
        lead="Classical, neural and transformer models were tested on the same English and Hindi hold-out data. English and Hindi are always reported separately, never as a combined average."
      >
        <F1Bars />
        <div className="mt-6">
          <DataTable
            headers={["Model", "EN Acc. (%)", "EN Macro-F1 (%)", "HI Acc. (%)", "HI Macro-F1 (%)", "Train time (s)"]}
            rows={modelResults.map((m) => [
              m.model,
              m.enAcc.toFixed(2),
              m.enF1.toFixed(2),
              m.hiAcc.toFixed(2),
              m.hiF1.toFixed(2),
              String(m.trainTime),
            ])}
            highlightRow={modelResults.findIndex((m) => m.primary)}
          />
        </div>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground">
          Linear SVM is the best classical model and trains in under a second. The CNN-LSTM trained
          from scratch does poorly on English (34.64% Macro-F1) because it has no pre-training.
        </p>
      </Section>

      <Section
        title="Training regimes and confusion matrices"
        lead="Three ways of training XLM-R: each language on its own, both together, and English only then tested on Hindi. Joint training costs at most 0.25 points, so one model can serve both languages. Zero-shot transfer flags 513 real Hindi posts as fake."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {regimes.map((r) => (
            <ConfusionMatrix key={r.name} regime={r} />
          ))}
        </div>
      </Section>

      <Section
        title="Word-level explanation audit"
        lead="Examples from the English test set where the model was wrong. Topic words pushed the first towards fake; formal medical vocabulary pushed the second towards real."
      >
        <div className="grid gap-4 md:grid-cols-2">
          {shapExamples.map((ex) => {
            const max = Math.max(...ex.words.map((w) => Math.abs(w.score)));
            return (
              <div key={ex.kind} className="rounded-md border border-border bg-card p-5">
                <p className="font-mono text-xs uppercase tracking-wide text-fake">{ex.kind}</p>
                <p className="mt-2 leading-relaxed">“{ex.snippet}”</p>
                <p className="mt-1 text-sm text-muted-foreground">{ex.predTrue}</p>
                <ul className="mt-4 space-y-2">
                  {ex.words.map((w) => (
                    <li
                      key={w.word}
                      className="grid grid-cols-[minmax(0,6.5rem)_minmax(0,1fr)_3.5rem] items-center gap-3 text-sm"
                    >
                      <span className="truncate font-medium">{w.word}</span>
                      <SignedBar score={w.score} max={max} />
                      <span className="text-right font-mono text-xs">
                        {w.score > 0 ? "+" : "−"}
                        {Math.abs(w.score).toFixed(3)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </Section>

      <Section title="How the models were evaluated">
        <DataTable headers={["Dimension", "Metrics / checks", "Purpose"]} rows={evaluationDimensions} />
        <div className="mt-6 rounded-md border border-border bg-card p-5 font-mono text-sm leading-loose">
          <p>Precision = TP / (TP + FP)</p>
          <p>Recall = TP / (TP + FN)</p>
          <p>F1 = 2 · Precision · Recall / (Precision + Recall)</p>
        </div>
      </Section>

      <Section title="Data partitions and training setup" lead={training.dedup}>
        <DataTable
          headers={["Partition", "Raw count (full)", "After deduplication", "Real / Fake", "Max tokens"]}
          rows={partitions}
        />
        <dl className="mt-6 grid gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
          {(
            [
              ["Hardware", training.hardware],
              ["Random seed", String(training.seed)],
              ["Epochs", String(training.epochs)],
              ["Batch size", String(training.batchSize)],
              ["Learning rate", training.learningRate],
              ["Weight decay", String(training.weightDecay)],
              ["XLM-R training time", training.xlmrTime],
              ["All models", training.totalTime],
            ] as const
          ).map(([k, v]) => (
            <div key={k}>
              <dt className="font-mono text-xs uppercase tracking-wide text-muted-foreground">{k}</dt>
              <dd className="mt-1 font-medium">{v}</dd>
            </div>
          ))}
        </dl>
      </Section>
    </div>
  );
}
