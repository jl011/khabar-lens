import { useMutation } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, BookOpen, ExternalLink, Link2, LoaderCircle, ScanText, ShieldCheck } from "lucide-react";

import { SignedBar } from "@/components/report-ui";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { sourceLinkSchema } from "@/lib/source-link";
import {
  aggregateWordScores,
  analyzeInputSchema,
  buildSegments,
  MAX_CHARS,
  type Analysis,
} from "@/lib/analyze";
import { analyzeText } from "@/lib/analyze.functions";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Khabar Lens — English & Hindi fake news checker" },
      {
        name: "description",
        content:
          "Paste English or Hindi news text to get a real-or-fake probability estimate and see the words that influenced it.",
      },
      { property: "og:title", content: "Khabar Lens — English & Hindi fake news checker" },
      {
        property: "og:description",
        content:
          "Paste English or Hindi news text to get a real-or-fake probability estimate and see the words that influenced it.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const samples = [
  {
    label: "English · rumour style",
    text: "SHOCKING!!! Doctors don't want you to know this: drinking hot lemon water every hour kills the virus in 24 hours. Share before they delete it!",
  },
  {
    label: "English · report style",
    text: "The health ministry reported 1,204 new confirmed cases on Tuesday, according to its daily bulletin. Officials said testing capacity had increased by 8% over the past week.",
  },
  {
    label: "हिंदी · अफ़वाह शैली",
    text: "बड़ी खबर!!! सरकार कल से सभी के खाते में 50,000 रुपये डाल रही है, बस इस लिंक पर क्लिक करें और तुरंत सबको फॉरवर्ड करें!",
  },
  {
    label: "हिंदी · समाचार शैली",
    text: "स्वास्थ्य मंत्रालय के अनुसार पिछले 24 घंटों में देश में 1,150 नए मामले दर्ज किए गए। मंत्रालय ने बताया कि टीकाकरण अभियान सभी राज्यों में जारी है।",
  },
];

function Index() {
  const [text, setText] = useState("");
  const [sourceLink, setSourceLink] = useState("");
  const [sourceError, setSourceError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const analyze = useServerFn(analyzeText);
  const mutation = useMutation({
    mutationFn: async ({ input, source }: { input: string; source: string }) => ({ input, source, result: await analyze({ data: { text: input } }) }),
  });

  const resultsRef = useRef<HTMLDivElement>(null);

  // Scroll once to a stable analysis area, not again when the result arrives.
  useEffect(() => {
    if (!mutation.isPending) return;
    const node = resultsRef.current;
    if (!node) return;
    const frame = window.requestAnimationFrame(() =>
      node.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "start" }),
    );
    return () => window.cancelAnimationFrame(frame);
  }, [mutation.isPending]);

  const submit = () => {
    const source = sourceLinkSchema.safeParse(sourceLink);
    setSourceError(source.success ? null : (source.error.issues[0]?.message ?? "Check your source link."));
    const parsed = analyzeInputSchema.safeParse({ text });
    if (!parsed.success) {
      setFormError(parsed.error.issues[0]?.message ?? "Enter some news text.");
      return;
    }
    setFormError(null);
    if (!source.success || mutation.isPending) return;
    mutation.mutate({ input: parsed.data.text, source: source.data });
  };

  const data = mutation.data;
  const error =
    formError ??
    (mutation.isError ? "Something went wrong while analysing the text." : null) ??
    (data && !data.result.ok ? data.result.error : null);

  return (
    <div>
      <div className="max-w-3xl">
        <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 font-mono text-xs uppercase tracking-[0.12em] text-real">
          <ScanText className="size-3.5" aria-hidden="true" />
          English · हिंदी · Explainable
        </p>
        <h1 className="mt-5 text-4xl font-semibold leading-[1.12] sm:text-5xl">
          Is this news likely real or fake — and why?
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          Paste a news item or social post in English or Hindi. You get a probability estimate and
          the words that pushed it either way, so you can judge the basis of the prediction
          yourself.
        </p>
      </div>

      <div className="mt-9 grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_15rem]">
      <form
        noValidate
        className="min-w-0 rounded-xl border border-border bg-card p-5 shadow-sm sm:p-7"
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
      >
        <div className="mb-6 flex items-center gap-3 border-b border-border pb-5">
          <span className="flex size-10 items-center justify-center rounded-lg bg-secondary text-primary"><ScanText className="size-5" aria-hidden="true" /></span>
          <div><h2 className="font-sans text-lg font-semibold">News analysis workspace</h2><p className="text-xs text-muted-foreground">Add your text. Understand the prediction.</p></div>
        </div>
        <label htmlFor="news-text" className="font-mono text-xs uppercase tracking-wide">
          News text
        </label>
        <Textarea
          id="news-text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={MAX_CHARS}
          rows={6}
          placeholder="Paste English or Hindi news text here…"
          className="mt-2 min-h-40 resize-y rounded-lg bg-background text-base leading-relaxed"
        />
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
          <span className="font-mono">
            {text.length} / {MAX_CHARS}
          </span>
          <span>Text is sent for analysis; not saved by this app.</span>
        </div>

        <div className="mt-6">
          <label htmlFor="source-link" className="flex items-center gap-2 text-sm font-medium"><Link2 className="size-4 text-muted-foreground" aria-hidden="true" />Source link <span className="font-normal text-muted-foreground">(optional)</span></label>
          <Input id="source-link" type="url" value={sourceLink} onChange={(e) => { setSourceLink(e.target.value); setSourceError(null); }} placeholder="https://www.example.com/news/article" maxLength={2048} aria-describedby="source-help source-error" aria-invalid={Boolean(sourceError)} className="mt-2 h-11 rounded-lg bg-background" />
          <p id="source-help" className="mt-2 text-xs leading-relaxed text-muted-foreground">Shown with your result for reference. We do not open or verify the linked article.</p>
          <p id="source-error" role={sourceError ? "alert" : undefined} className="mt-2 text-sm text-destructive">{sourceError}</p>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-border pt-5">
          <span className="w-full text-xs text-muted-foreground">Try an illustrative sample (not verified news):</span>
          {samples.map((s) => (
            <Button
              key={s.label}
              type="button"
              variant="outline"
              size="sm"
              onClick={() => {
                setText(s.text);
                setFormError(null);
              }}
            >
              {s.label}
            </Button>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Button type="submit" size="lg" className="w-full rounded-lg sm:w-auto" disabled={mutation.isPending}>
            {mutation.isPending ? "Analysing…" : "Analyse text"}
            {mutation.isPending ? <LoaderCircle className="ml-2 size-4 motion-safe:animate-spin" aria-hidden="true" /> : <ArrowRight className="ml-2 size-4" aria-hidden="true" />}
          </Button>
          {error ? (
            <p role="alert" className="text-sm font-medium text-destructive">
              {error}
            </p>
          ) : null}
        </div>
      </form>
      <aside className="rounded-xl border border-border bg-secondary/40 p-5">
        <h2 className="font-sans text-sm font-semibold">A clearer way to read news</h2>
        <ol className="mt-5 space-y-5">
          {[
            { title: "Add the context", text: "Paste English or Hindi text and an optional source link.", icon: BookOpen },
            { title: "Explore the signals", text: "See the estimated probability and influential words.", icon: ScanText },
            { title: "Check the evidence", text: "Read the original source and compare trusted reporting.", icon: ShieldCheck },
          ].map(({ title, text: description, icon: Icon }, i) => <li key={title} className="flex gap-3"><Icon className="mt-0.5 size-4 shrink-0 text-real" aria-hidden="true" /><div><p className="text-sm font-medium">{i + 1}. {title}</p><p className="mt-1 text-xs leading-relaxed text-muted-foreground">{description}</p></div></li>)}
        </ol>
        <p className="mt-6 border-t border-border pt-4 text-xs leading-relaxed text-muted-foreground">A research prototype, not a verified fact-checking service. A source link does not change the prediction.</p>
      </aside>
      </div>

      <div ref={resultsRef} className="scroll-mt-6" data-testid="analysis-area">
        {mutation.isPending || data || mutation.isError ? (
          <section className="mt-10 min-h-[32rem]" aria-label="Your analysis" aria-busy={mutation.isPending}>
            <h2 className="mb-5 text-2xl font-semibold">Your analysis</h2>
            {mutation.isPending ? (
              <div data-testid="analysis-loading" className="rounded-xl border border-border bg-card p-6 shadow-sm">
                <div className="flex items-start gap-4" role="status">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary"><LoaderCircle className="size-5 motion-safe:animate-spin" aria-hidden="true" /></span>
                  <div><p className="font-medium">Analysing your news…</p><p className="mt-1 text-sm leading-relaxed text-muted-foreground">Classifying the text and scoring each word. This can take a little time; your result will appear here automatically.</p></div>
                </div>
                <div aria-hidden="true" className="mt-7 grid gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] motion-safe:animate-pulse">
                  <div className="space-y-5 rounded-lg border border-border p-5"><div className="h-3 w-24 rounded bg-secondary" /><div className="h-10 w-3/4 rounded bg-secondary" /><div className="h-3 w-full rounded bg-secondary" /><div className="h-4 w-full rounded bg-secondary" /><div className="h-20 rounded bg-secondary" /></div>
                  <div className="space-y-5 rounded-lg border border-border p-5"><div className="h-5 w-3/4 rounded bg-secondary" /><div className="h-3 w-full rounded bg-secondary" /><div className="h-24 rounded bg-secondary" /><div className="h-3 w-4/5 rounded bg-secondary" /><div className="h-3 w-3/5 rounded bg-secondary" /></div>
                </div>
              </div>
            ) : data?.result.ok ? (
              <Result text={data.input} source={data.source} analysis={data.result.analysis} />
            ) : (
              <p role="alert" className="rounded-xl border border-border bg-card p-6 text-destructive">{error} Please try analysing again.</p>
            )}
          </section>
        ) : null}
      </div>

      <div className="mt-12 border-t border-border pt-8"><p className="mb-5 font-mono text-xs uppercase tracking-widest text-muted-foreground">From the project report · trained model benchmarks</p>
      <div className="grid gap-6 sm:grid-cols-3">
        <Fact value="97.80%" label="English accuracy of the trained XLM-R model on held-out CONSTRAINT 2021 data" />
        <Fact value="96.81%" label="Hindi accuracy of the same model, reported separately" />
        <Fact value="51.42%" label="Macro-F1 when trained on English only and tested on Hindi" />
      </div>
      </div>
      <p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted-foreground">
        This online checker uses a general AI language model to estimate the result and the
        influential words. The scores above come from the XLM-RoBERTa and SHAP experiments in the
        project report — see the{" "}
        <Link to="/results" className="font-medium text-foreground underline underline-offset-4">
          results
        </Link>{" "}
        and{" "}
        <Link to="/method" className="font-medium text-foreground underline underline-offset-4">
          how it works
        </Link>
        .
      </p>
    </div>
  );
}

function Fact({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-lg border border-border bg-card p-5">
      <p className="font-display text-4xl font-semibold">{value}</p>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{label}</p>
    </div>
  );
}

function Result({ text, source, analysis }: { text: string; source: string; analysis: Analysis }) {
  const fakePct = Math.round(analysis.fakeProbability * 100);
  const realPct = 100 - fakePct;
  const isFake = analysis.fakeProbability >= 0.5;
  const segments = buildSegments(text, analysis.words);
  const ranked = [...aggregateWordScores(analysis.words).entries()]
    .filter(([, score]) => score !== 0)
    .sort((a, b) => Math.abs(b[1]) - Math.abs(a[1]));
  const max = Math.max(0, ...ranked.map(([, score]) => Math.abs(score)));

  return (
    <div className="motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-300" aria-live="polite">
      {source ? <div className="mb-5 rounded-xl border border-border bg-card p-5"><p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Source supplied by you · not verified</p><a href={source} target="_blank" rel="noopener noreferrer" className="mt-2 flex items-center gap-2 text-sm font-medium text-primary underline underline-offset-4"><span className="min-w-0 break-all">{new URL(source).hostname} — Open source article</span><ExternalLink className="size-4 shrink-0" aria-hidden="true" /></a><p className="mt-2 break-all text-xs text-muted-foreground">{source}</p><p className="mt-2 text-xs text-muted-foreground">This link was not read by the checker and is not evidence that the claim is true.</p></div> : <p className="mb-5 text-sm text-muted-foreground">No source link supplied. Check important claims against trusted reporting.</p>}
      <div className="grid gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <div className="rounded-xl border border-border bg-card p-6">
          <p className="font-mono text-xs uppercase tracking-wide text-muted-foreground">
            Predicted class · {analysis.language}
          </p>
          <p
            data-testid="verdict"
            className={`mt-2 font-display text-4xl font-semibold ${isFake ? "text-fake" : "text-real"}`}
          >
            {isFake ? "Likely fake" : "Likely real"}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Estimated probability: {isFake ? fakePct : realPct}% {isFake ? "fake" : "real"}
          </p>

          <div className="mt-6 flex h-4 overflow-hidden rounded-sm" aria-hidden="true">
            <div className="bg-real" style={{ width: `${realPct}%` }} />
            <div className="bg-fake" style={{ width: `${fakePct}%` }} />
          </div>
          <div className="mt-2 flex justify-between font-mono text-xs">
            <span className="text-real">Real {realPct}%</span>
            <span className="text-fake">Fake {fakePct}%</span>
          </div>

          <p className="mt-6 text-sm leading-relaxed">{analysis.summary}</p>
          <p className="mt-4 border-t border-border pt-4 text-xs leading-relaxed text-muted-foreground">
            This is a probability estimate, not a verified fact-check. Confirm important claims with
            trusted sources.
          </p>
        </div>

        <div className="min-w-0 rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold">Features Influencing Model Prediction</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            <span className="font-medium text-fake">Red</span> words push towards fake,{" "}
            <span className="font-medium text-real">green</span> words push towards real. Stronger
            colour means stronger influence.
          </p>

          <p className="mt-5 text-lg leading-loose" data-testid="highlighted-text">
            {segments.map((seg, i) => {
              if (seg.score === 0 || max === 0) return <span key={i}>{seg.text}</span>;
              const strength = Math.round(15 + (Math.abs(seg.score) / max) * 45);
              return (
                <mark
                  key={i}
                  title={`${seg.score > 0 ? "+" : ""}${seg.score.toFixed(2)}`}
                  className="rounded-sm px-0.5 text-foreground"
                  style={{
                    backgroundColor: `color-mix(in oklch, var(${seg.score > 0 ? "--fake" : "--real"}) ${strength}%, transparent)`,
                  }}
                >
                  {seg.text}
                </mark>
              );
            })}
          </p>

          {ranked.length > 0 ? (
            <ul className="mt-6 space-y-2 border-t border-border pt-5">
              {ranked.map(([word, score]) => (
                <li
                  key={word}
                  className="grid grid-cols-[minmax(0,7rem)_minmax(0,1fr)_3.5rem] items-center gap-3 text-sm"
                >
                  <span className="truncate font-medium">{word}</span>
                  <SignedBar score={score} max={max} />
                  <span className="text-right font-mono text-xs">
                    {score > 0 ? "+" : ""}
                    {score.toFixed(2)}
                  </span>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </div>
  );
}
