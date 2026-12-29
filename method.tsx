import { createFileRoute } from "@tanstack/react-router";

import { DataTable, PageIntro, Section } from "@/components/report-ui";
import {
  advantages,
  datasets,
  futureScope,
  leakageChecks,
  limits,
  modelOverview,
  objectives,
  pipelineStages,
  project,
  references,
  researchGaps,
} from "@/lib/report-data";

const description =
  "The five-stage XLM-RoBERTa and SHAP workflow behind the English-Hindi fake news classifier: data, leakage checks, explanations, limits and future scope.";

export const Route = createFileRoute("/method")({
  head: () => ({
    meta: [
      { title: "How it works — Khabar Lens" },
      { name: "description", content: description },
      { property: "og:title", content: "How it works — Khabar Lens" },
      { property: "og:description", content: description },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MethodPage,
});

function PairList({ items }: { items: readonly (readonly [string, string])[] }) {
  return (
    <dl className="grid gap-6 sm:grid-cols-2">
      {items.map(([term, detail]) => (
        <div key={term} className="border-l-2 border-fake pl-4">
          <dt className="font-semibold">{term}</dt>
          <dd className="mt-1 text-sm leading-relaxed text-muted-foreground">{detail}</dd>
        </div>
      ))}
    </dl>
  );
}

function MethodPage() {
  return (
    <div>
      <PageIntro kicker="The project" title="One multilingual model, with its reasoning on show">
        The system adds a binary classification head to XLM-RoBERTa to classify English and Hindi
        news as real or fake, uses SHAP to highlight the words behind each prediction, and presents
        every result as a probability estimate. It is an aid to human verification, not a
        replacement for it.
      </PageIntro>

      <Section
        title="The problem"
        lead="Hundreds of millions of people read news in Hindi, yet most automated detectors analyse only English and explain little. People are also reluctant to trust a ‘black box’: if a classifier calls a true article false without justification, they doubt it."
      >
        <PairList items={researchGaps} />
      </Section>

      <Section title="Objectives">
        <ol className="max-w-3xl list-decimal space-y-3 pl-5 leading-relaxed">
          {objectives.map((o) => (
            <li key={o}>{o}</li>
          ))}
        </ol>
      </Section>

      <Section
        title="Five-stage workflow"
        lead="Instead of one monolithic script, the workflow is split into five independent stages, so a problem in data, tokenisation, the model or the explainer can be investigated on its own."
      >
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {pipelineStages.map((stage, i) => (
            <li key={stage.name} className="rounded-md border border-border bg-card p-4">
              <p className="font-mono text-xs text-fake">Stage {i + 1}</p>
              <h3 className="mt-1 text-lg font-semibold leading-snug">{stage.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{stage.summary}</p>
              <ul className="mt-3 space-y-1 text-sm">
                {stage.points.map((p) => (
                  <li key={p} className="border-t border-border pt-1">
                    {p}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
        <p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted-foreground">
          Heavy pre-processing such as lower-casing, stop-word removal and stemming is deliberately
          left out. ALL CAPS, quotation marks and repeated exclamation marks carry stylistic
          information, and SHAP is then used to check whether the model leans on them too much.
        </p>
      </Section>

      <Section
        title="Whole-word explanations"
        lead="XLM-R’s tokeniser often splits a Hindi word into three or four pieces, which are hard to read. The pieces are merged back into whole words and their SHAP values are added together, so each word gets one positive or negative value."
      >
        <div className="rounded-md border border-border bg-card p-6 text-center font-display text-2xl">
          Φ(w<sub>i</sub>) = Σ<sub>j ∈ w<sub>i</sub></sub> φ<sub>j</sub>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          φ<sub>j</sub> is the Shapley value of subword token j, and w<sub>i</sub> is the list of
          subword tokens that make up word i.
        </p>
      </Section>

      <Section title="Datasets">
        <DataTable headers={["Dataset", "Language / scope", "Characteristics", "Role"]} rows={datasets} />
      </Section>

      <Section
        title="Leakage prevention"
        lead="Data is split 70/15/15 with stratification so each class is represented equally. Before training, three leakage checks are applied."
      >
        <PairList items={leakageChecks} />
      </Section>

      <Section title="Compared with existing systems">
        <DataTable headers={["Existing systems", "Proposed system"]} rows={advantages} />
      </Section>

      <Section title="Models and explanation methods studied">
        <DataTable
          headers={["Model / method", "Representation", "Key advantage", "Primary drawback", "Role"]}
          rows={modelOverview}
          highlightRow={modelOverview.findIndex((r) => r[0] === "XLM-R")}
        />
      </Section>

      <Section title="Practical limits" lead="Four limits define the scope of this text-only system.">
        <PairList items={limits} />
      </Section>

      <Section title="Future scope">
        <PairList items={futureScope} />
      </Section>

      <Section title="About the project">
        <p className="max-w-3xl leading-relaxed">
          “{project.title}” — a B.Tech project report by {project.author} ({project.rollNo}), under
          the supervision of {project.supervisor}, {project.institute}. {project.university},
          session {project.session}.
        </p>
      </Section>

      <Section title="References">
        <ol className="max-w-4xl list-decimal space-y-2 pl-6 text-sm leading-relaxed text-muted-foreground">
          {references.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ol>
      </Section>
    </div>
  );
}
