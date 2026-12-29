import { createFileRoute, Link } from "@tanstack/react-router";

import { DataTable, PageIntro, Section } from "@/components/report-ui";
import { project } from "@/lib/report-data";
import {
  abstract,
  activitySteps,
  aim,
  architectureLayers,
  background,
  conclusion,
  feasibility,
  functionalRequirements,
  keywords,
  literature,
  nonFunctionalRequirements,
  operationalSummary,
  problem,
  scopeAvoids,
  scopeIncludes,
  sequenceSteps,
  targetUsers,
  trainingRegimes,
  useCases,
} from "@/lib/report-text";

const description =
  "The full project report: abstract, background, literature review, scope, requirements, system architecture and conclusion for the English-Hindi fake news detector.";

export const Route = createFileRoute("/report")({
  head: () => ({
    meta: [
      { title: "Project report — Khabar Lens" },
      { name: "description", content: description },
      { property: "og:title", content: "Project report — Khabar Lens" },
      { property: "og:description", content: description },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ReportPage,
});

function Bullets({ items }: { items: readonly string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="border-l-2 border-fake pl-3 leading-relaxed">
          {item}
        </li>
      ))}
    </ul>
  );
}

function Flow({ steps }: { steps: readonly (readonly [string, string])[] }) {
  return (
    <ol className="space-y-2">
      {steps.map(([head, detail], i) => (
        <li
          key={head}
          className="grid grid-cols-[2rem_minmax(0,1fr)] items-baseline gap-3 rounded-md border border-border bg-card px-4 py-3"
        >
          <span className="font-mono text-xs text-fake">{String(i + 1).padStart(2, "0")}</span>
          <span>
            <span className="font-semibold">{head}</span>
            <span className="text-muted-foreground"> — {detail}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}

function ReportPage() {
  return (
    <div>
      <PageIntro kicker="Project report" title={project.title}>
        By {project.author} ({project.rollNo}), under the supervision of {project.supervisor}.{" "}
        {project.institute} · {project.university} · Session {project.session}.
      </PageIntro>

      <Section title="Abstract">
        <p className="max-w-3xl text-lg leading-relaxed">{abstract}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {keywords.map((k) => (
            <li key={k} className="rounded-sm border border-border bg-card px-2 py-1 font-mono text-xs">
              {k}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="1. Introduction">
        <div className="max-w-3xl space-y-4 leading-relaxed">
          {background.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </Section>

      <Section title="Problem statement">
        <div className="grid gap-4 sm:grid-cols-2">
          {problem.map((p) => (
            <div key={p.title} className="rounded-md border border-border bg-card p-5">
              <h3 className="text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 max-w-3xl border-l-2 border-foreground pl-4 font-display text-xl leading-snug">
          A text-based system is needed that classifies English and Hindi news, explains each
          prediction and acts as an aid to human verification rather than a replacement for it.
        </p>
      </Section>

      <Section title="Aim of the project">
        <p className="max-w-3xl leading-relaxed">{aim}</p>
      </Section>

      <Section title="Scope and target users">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="mb-3 text-lg font-semibold">The scope includes</h3>
            <Bullets items={scopeIncludes} />
          </div>
          <div>
            <h3 className="mb-3 text-lg font-semibold">The system strictly avoids</h3>
            <Bullets items={scopeAvoids} />
          </div>
          <div>
            <h3 className="mb-3 text-lg font-semibold">Target users</h3>
            <Bullets items={targetUsers} />
          </div>
        </div>
      </Section>

      <Section title="2. Literature review and existing systems">
        <div className="grid gap-x-10 gap-y-8 md:grid-cols-2">
          {literature.map((item) => (
            <div key={item.title}>
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        title="3. System analysis"
        lead="Existing automated detectors largely analyse only English text and say little about how a decision was made. The proposed system adds a binary classification head to XLM-RoBERTa, uses SHAP to identify the text influencing each classification, and presents the analysis in an interactive interface."
      >
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <h3 className="mb-3 text-lg font-semibold">Functional requirements</h3>
            <Bullets items={functionalRequirements} />
          </div>
          <div>
            <h3 className="mb-3 text-lg font-semibold">Non-functional requirements</h3>
            <Bullets items={nonFunctionalRequirements.map(([k, v]) => `${k}: ${v}`)} />
          </div>
        </div>
      </Section>

      <Section
        title="Use cases"
        lead="The primary user — a news reader or fact checker — enters an English or Hindi news item, reads the predicted class and probability, and inspects the highlighted words to judge the basis of the prediction."
      >
        <div className="grid gap-3 sm:grid-cols-3">
          {useCases.map((u) => (
            <div key={u} className="rounded-full border-2 border-foreground bg-card px-5 py-4 text-center font-medium">
              {u}
            </div>
          ))}
        </div>
      </Section>

      <Section title="Feasibility">
        <DataTable headers={["Feasibility type", "Observation"]} rows={feasibility} />
      </Section>

      <Section
        title="System architecture"
        lead="The system is arranged in layers. Text flows from the data layer through pre-processing and the XLM-R model to the explanation and presentation layers."
      >
        <Flow steps={architectureLayers} />
      </Section>

      <Section title="Sequence of operation" lead="From user input to final output.">
        <Flow steps={sequenceSteps} />
      </Section>

      <Section title="Activity flow" lead="The system repeats this activity for each news item.">
        <ol className="flex flex-wrap items-center gap-2">
          {activitySteps.map((s, i) => (
            <li key={s} className="flex items-center gap-2">
              <span className="rounded-md border border-border bg-card px-3 py-2 text-sm">{s}</span>
              {i < activitySteps.length - 1 ? <span aria-hidden="true">→</span> : null}
            </li>
          ))}
        </ol>
      </Section>

      <Section
        title="Training regimes"
        lead="Macro-F1 balances the real and fake classes so the larger class cannot hide results for the smaller one. Flagging real information as fake damages user confidence; missing fake material lets misinformation circulate. Three training approaches are used to analyse transfer."
      >
        <Flow steps={trainingRegimes} />
      </Section>

      <Section
        title="Operational summary"
        lead="Every prediction is shown together with the words that influenced it."
      >
        <Bullets items={operationalSummary} />
      </Section>

      <Section title="5. Conclusion">
        <div className="max-w-3xl space-y-4 leading-relaxed">
          {conclusion.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted-foreground">
          See the{" "}
          <Link to="/results" className="font-medium text-foreground underline underline-offset-4">
            results
          </Link>{" "}
          for all tables and figures, and{" "}
          <Link to="/method" className="font-medium text-foreground underline underline-offset-4">
            how it works
          </Link>{" "}
          for the workflow, datasets, limits, future scope and references.
        </p>
      </Section>
    </div>
  );
}
