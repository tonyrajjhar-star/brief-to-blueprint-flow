import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState, type ReactNode } from "react";
import { requirements, stories, flows, wireframes, type Block, type FlowStep } from "@/data/sample";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Blueprint — BRD to Wireframe Generator" },
      { name: "description", content: "Turn BRDs and user stories into user flows and wireframes, with full traceability." },
      { property: "og:title", content: "Blueprint — BRD to Wireframe Generator" },
      { property: "og:description", content: "Turn BRDs and user stories into user flows and wireframes, with full traceability." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

type Tab = "brd" | "stories" | "flows" | "wireframes" | "trace";

function Index() {
  const [files, setFiles] = useState<string[]>([]);
  const [stage, setStage] = useState<"input" | "flows" | "wireframes">("input");
  const [tab, setTab] = useState<Tab>("flows");
  const [loading, setLoading] = useState(false);
  const [focus, setFocus] = useState<string | null>(null);
  const [reportOpen, setReportOpen] = useState(true);
  const inputRef = useRef<HTMLInputElement>(null);

  const run = (next: "flows" | "wireframes") => {
    setLoading(true);
    setTimeout(() => { setLoading(false); setStage(next); setTab(next); }, 900);
  };

  const tabs: { id: Tab; label: string; show: boolean }[] = [
    { id: "brd", label: "1 · BRD", show: true },
    { id: "stories", label: "2 · User Stories", show: true },
    { id: "flows", label: "3 · User Flows", show: true },
    { id: "wireframes", label: "4 · Wireframes", show: stage === "wireframes" },
    { id: "trace", label: "Traceability", show: true },
  ];

  return (
    <div className="blueprint-bg min-h-screen text-foreground">
      <header className="border-b border-border/60 bg-background/70 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <button onClick={() => setStage("input")} className="font-mono text-lg font-bold tracking-tight">
            <span className="text-primary">▣</span> BLUEPRINT
          </button>
          <span className="font-mono text-xs text-muted-foreground">BRD → STORIES → FLOWS → WIREFRAMES</span>
        </div>
      </header>

      {stage === "input" ? (
        <main className="mx-auto max-w-3xl px-6 py-20">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">Requirements in · screens out</p>
          <h1 className="mt-3 text-5xl font-bold leading-tight tracking-tight">From business documents to wireframes.</h1>
          <p className="mt-4 text-lg text-muted-foreground">Load your BRD, user stories or other requirement documents. We map every requirement to a user flow and every flow to a wireframe.</p>

          <div onClick={() => inputRef.current?.click()}
            className="mt-10 cursor-pointer rounded-xl border-2 border-dashed border-primary/50 bg-card/60 p-10 text-center transition hover:border-primary hover:bg-card">
            <input ref={inputRef} type="file" multiple accept=".pdf,.doc,.docx,.txt,.md" className="hidden"
              aria-label="Upload documents"
              onChange={(e) => setFiles(Array.from(e.target.files ?? []).map((f) => f.name))} />
            <div className="font-mono text-3xl text-primary">⇪</div>
            <p className="mt-2 font-semibold">Drop or choose BRD, user stories, PDF or Word files</p>
            <p className="text-sm text-muted-foreground">.pdf · .docx · .txt · .md</p>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {(files.length ? files : []).map((f) => (
              <span key={f} className="rounded-md border border-border bg-card px-3 py-1 font-mono text-xs">📄 {f}</span>
            ))}
            {!files.length && (
              <button onClick={() => setFiles(["BRD_Retail_Portal.pdf", "User_Stories_v2.docx"])}
                className="font-mono text-xs text-primary underline underline-offset-4">Use sample documents</button>
            )}
          </div>

          <button disabled={!files.length || loading} onClick={() => run("flows")}
            className="mt-8 w-full rounded-lg bg-primary px-6 py-4 font-semibold text-primary-foreground shadow-glow transition hover:opacity-90 disabled:opacity-40">
            {loading ? "Analysing documents…" : "Generate User Flows →"}
          </button>
        </main>
      ) : (
        <main className="mx-auto max-w-6xl px-6 py-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-mono text-xs text-muted-foreground">Sources: {files.join(", ")}</p>
              <h1 className="text-3xl font-bold tracking-tight">Generation pipeline</h1>
            </div>
            <div className="font-mono text-xs text-muted-foreground">
              {requirements.length} requirements · {stories.length} stories · {flows.length} flows · {stage === "wireframes" ? wireframes.length : 0} wireframes
            </div>
          </div>

          <StoryReport open={reportOpen} onToggle={() => setReportOpen((v) => !v)} setFocus={setFocus} />

          <nav className="mt-6 flex flex-wrap gap-1 rounded-lg border border-border bg-card/70 p-1" role="tablist">
            {tabs.filter((t) => t.show).map((t) => (
              <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)}
                className={`rounded-md px-4 py-2 font-mono text-sm transition ${tab === t.id ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}>
                {t.label}
              </button>
            ))}
          </nav>

          {focus && (
            <div className="mt-4 flex items-center gap-3 rounded-md border border-primary/40 bg-primary/10 px-4 py-2 font-mono text-xs">
              Tracing <b className="text-primary">{focus}</b> — linked items are highlighted
              <button onClick={() => setFocus(null)} className="ml-auto underline">clear</button>
            </div>
          )}

          <section className="mt-6">
            {tab === "brd" && <Grid>{requirements.map((r) => (
              <Card key={r.id} id={r.id} focus={focus} setFocus={setFocus} lit={isLinked(r.id, focus)}>
                <h3 className="font-semibold">{r.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{r.detail}</p>
                <p className="mt-3 font-mono text-xs text-primary">Source: {r.source}</p>
              </Card>))}</Grid>}

            {tab === "stories" && <Grid>{stories.map((s) => (
              <Card key={s.id} id={s.id} focus={focus} setFocus={setFocus} lit={isLinked(s.id, focus)}>
                <p className="text-sm">As a <b>{s.as}</b>, I want <b>{s.want}</b>, so that {s.so}.</p>
                <Chips label="From BRD" ids={s.brd} setFocus={setFocus} />
              </Card>))}</Grid>}

            {tab === "flows" && (
              <div className="space-y-5">
                {flows.map((f) => (
                  <Card key={f.id} id={f.id} focus={focus} setFocus={setFocus} lit={isLinked(f.id, focus)}>
                    <h3 className="text-lg font-semibold">{f.name}</h3>
                    <div className="mt-2 rounded-md bg-muted/60 p-3 text-xs">
                      <span className="font-mono font-semibold text-primary">Derived from → </span>
                      {f.stories.map((sid) => {
                        const s = stories.find((x) => x.id === sid);
                        return s ? <span key={sid} className="mr-3"><b>{sid}</b> ({s.brd.join(", ")}): {s.want}</span> : null;
                      })}
                    </div>
                    <FlowDiagram steps={f.steps} />
                  </Card>
                ))}
                <button disabled={loading} onClick={() => run("wireframes")}
                  className="w-full rounded-lg bg-primary px-6 py-4 font-semibold text-primary-foreground shadow-glow transition hover:opacity-90 disabled:opacity-40">
                  {loading ? "Drawing wireframes…" : stage === "wireframes" ? "Regenerate Wireframes →" : "Generate Wireframes →"}
                </button>
              </div>
            )}

            {tab === "wireframes" && <div className="grid gap-6 md:grid-cols-3">{wireframes.map((w) => {
              const f = flows.find((x) => x.id === w.flow);
              return (
                <Card key={w.id} id={w.id} focus={focus} setFocus={setFocus} lit={isLinked(w.id, focus)}>
                  <h3 className="font-semibold">{w.name}</h3>
                  <WireframeView blocks={w.blocks} />
                  <Chips label="Flow" ids={[w.flow]} setFocus={setFocus} />
                  <Chips label="Stories" ids={f?.stories ?? []} setFocus={setFocus} />
                  <Chips label="BRD" ids={brdForFlow(w.flow)} setFocus={setFocus} />
                </Card>);
            })}</div>}

            {tab === "trace" && <TraceTable hasWf={stage === "wireframes"} focus={focus} setFocus={setFocus} />}
          </section>
        </main>
      )}
    </div>
  );
}

function StoryReport({ open, onToggle, setFocus }: { open: boolean; onToggle: () => void; setFocus: (s: string) => void }) {
  const covered = [...new Set(stories.flatMap((s) => s.brd))];
  const inFlows = new Set(flows.flatMap((f) => f.stories));
  const unmapped = stories.filter((s) => !inFlows.has(s.id));
  const pct = Math.round((covered.length / requirements.length) * 100);
  const perReq = requirements.map((r) => ({ r, n: stories.filter((s) => s.brd.includes(r.id)).length }));
  const maxN = Math.max(1, ...perReq.map((p) => p.n));

  return (
    <section className="mt-6 rounded-xl border border-primary/40 bg-card/80">
      <button onClick={onToggle} aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 px-5 py-3 text-left">
        <span className="flex items-center gap-3">
          <span className="font-mono text-xs uppercase tracking-widest text-primary">Generation report</span>
          <span className="font-mono text-xs text-muted-foreground">{stories.length} user stories generated</span>
        </span>
        <span className="font-mono text-sm text-primary">{open ? "− hide" : "+ show"}</span>
      </button>

      {open && (
        <div className="border-t border-border/70 p-5">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Stat value={String(stories.length)} label="User stories generated" sub={`from ${requirements.length} BRD requirements`} />
            <Stat value={`${covered.length}/${requirements.length}`} label="Requirements covered" sub={`${pct}% of the BRD mapped to a story`} />
            <Stat value={String(inFlows.size)} label="Stories mapped to flows" sub={`across ${flows.length} user flows`} />
            <Stat value={String(unmapped.length)} label="Stories with no flow" sub={unmapped.length ? unmapped.map((s) => s.id).join(", ") : "everything is mapped"} tone={unmapped.length ? "warn" : "ok"} />
          </div>

          <div className="mt-5 grid gap-5 lg:grid-cols-2">
            <div>
              <h4 className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">Stories generated per requirement</h4>
              <div className="mt-2 space-y-2">
                {perReq.map(({ r, n }) => (
                  <div key={r.id} className="flex items-center gap-3">
                    <button onClick={() => setFocus(r.id)} className="w-16 shrink-0 text-left font-mono text-xs font-bold text-primary hover:underline">{r.id}</button>
                    <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-muted">
                      <div className="h-full rounded-full bg-primary" style={{ width: `${(n / maxN) * 100}%` }} />
                    </div>
                    <span className="w-24 shrink-0 font-mono text-[11px] text-muted-foreground">{n} {n === 1 ? "story" : "stories"}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">Stories grouped into flows</h4>
              <div className="mt-2 space-y-2">
                {flows.map((f) => (
                  <div key={f.id} className="rounded-md border border-border bg-background/60 px-3 py-2">
                    <div className="flex items-center justify-between gap-3">
                      <button onClick={() => setFocus(f.id)} className="font-mono text-xs font-bold text-primary hover:underline">{f.id}</button>
                      <span className="font-mono text-[11px] text-muted-foreground">{f.stories.length} {f.stories.length === 1 ? "story" : "stories"}</span>
                    </div>
                    <div className="mt-1 flex flex-wrap gap-1.5">
                      {f.stories.map((sid) => (
                        <button key={sid} onClick={() => setFocus(sid)} className="rounded border border-primary/40 px-1.5 py-0.5 font-mono text-[11px] text-primary hover:bg-primary/10">{sid}</button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function Stat({ value, label, sub, tone = "ok" }: { value: string; label: string; sub: string; tone?: "ok" | "warn" }) {
  return (
    <div className={`rounded-lg border p-4 ${tone === "warn" ? "border-accent-foreground/50 bg-accent" : "border-border bg-background/60"}`}>
      <p className="font-mono text-3xl font-bold leading-none">{value}</p>
      <p className="mt-2 text-sm font-semibold">{label}</p>
      <p className={`mt-0.5 font-mono text-[11px] ${tone === "warn" ? "text-accent-foreground" : "text-muted-foreground"}`}>{sub}</p>
    </div>
  );
}

function brdForFlow(fid: string) {
  const f = flows.find((x) => x.id === fid);
  return [...new Set((f?.stories ?? []).flatMap((sid) => stories.find((s) => s.id === sid)?.brd ?? []))];
}

function chainOf(id: string): Set<string> {
  const set = new Set<string>([id]);
  flows.forEach((f) => {
    const brd = brdForFlow(f.id);
    const wf = wireframes.filter((w) => w.flow === f.id).map((w) => w.id);
    const all = [f.id, ...f.stories, ...brd, ...wf];
    if (all.includes(id)) {
      if (id.startsWith("US")) { const s = stories.find((x) => x.id === id); [f.id, ...(s?.brd ?? []), ...wf].forEach((x) => set.add(x)); }
      else if (id.startsWith("BR")) { f.stories.filter((sid) => stories.find((s) => s.id === sid)?.brd.includes(id)).forEach((x) => set.add(x)); [f.id, ...wf].forEach((x) => set.add(x)); }
      else all.forEach((x) => set.add(x));
    }
  });
  return set;
}
const isLinked = (id: string, focus: string | null) => (focus ? chainOf(focus).has(id) : false);

function Grid({ children }: { children: ReactNode }) {
  return <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{children}</div>;
}

function Card({ id, children, focus, setFocus, lit }: { id: string; children: ReactNode; focus: string | null; setFocus: (s: string) => void; lit: boolean }) {
  const dim = focus !== null && !lit;
  return (
    <div className={`rounded-xl border bg-card p-5 transition ${lit ? "border-primary ring-3 ring-primary/30" : "border-border"} ${dim ? "opacity-40" : ""}`}>
      <div className="mb-2 flex items-center justify-between">
        <span className="rounded bg-secondary px-2 py-0.5 font-mono text-xs font-bold">{id}</span>
        <button onClick={() => setFocus(id)} className="font-mono text-xs text-primary hover:underline">trace ⇄</button>
      </div>
      {children}
    </div>
  );
}

function Chips({ label, ids, setFocus }: { label: string; ids: string[]; setFocus: (s: string) => void }) {
  return (
    <div className="mt-3 flex flex-wrap items-center gap-1.5">
      <span className="font-mono text-[10px] uppercase text-muted-foreground">{label}</span>
      {ids.map((i) => <button key={i} onClick={() => setFocus(i)} className="rounded border border-primary/40 px-1.5 py-0.5 font-mono text-[11px] text-primary hover:bg-primary/10">{i}</button>)}
    </div>
  );
}

function FlowDiagram({ steps }: { steps: FlowStep[] }) {
  return (
    <div className="mt-4 flex flex-col items-start">
      {steps.map((s, i) => (
        <div key={i} className="flex flex-col items-center">
          <div className={`min-w-56 px-3 py-2 text-center text-xs font-medium ${
            s.kind === "decision" ? "rotate-0 border-2 border-dashed border-accent-foreground/60 bg-accent text-accent-foreground rounded-md" :
            s.kind === "start" || s.kind === "end" ? "rounded-full bg-primary text-primary-foreground" :
            "rounded-md border border-border bg-background"}`}>
            {s.kind === "decision" ? "◇ " : ""}{s.label}
          </div>
          {i < steps.length - 1 && <span className="font-mono leading-6 text-muted-foreground">↓</span>}
        </div>
      ))}
    </div>
  );
}

function WireframeView({ blocks }: { blocks: Block[] }) {
  return (
    <div className="mt-3 grid grid-cols-2 gap-2 rounded-lg border-2 border-foreground/70 bg-background p-3">
      {blocks.map((b, i) => (
        <div key={i} className={`${b.span === 2 ? "col-span-2" : ""} flex items-center justify-center border border-foreground/50 font-mono text-[10px] text-muted-foreground ${
          b.type === "button" ? "h-8 rounded-md bg-foreground/10 font-bold text-foreground" :
          b.type === "image" || b.type === "table" || b.type === "card" ? "wf-cross h-20" :
          b.type === "title" ? "h-7 border-none text-sm font-bold text-foreground" :
          b.type === "nav" ? "h-7 bg-muted" : "h-8 justify-start px-2"}`}>
          {b.label}
        </div>
      ))}
    </div>
  );
}

function TraceTable({ hasWf, focus, setFocus }: { hasWf: boolean; focus: string | null; setFocus: (s: string) => void }) {
  const rows = stories.map((s) => {
    const f = flows.find((x) => x.stories.includes(s.id));
    const w = f ? wireframes.find((x) => x.flow === f.id) : undefined;
    return { s, f, w };
  });
  return (
    <div className="overflow-x-auto rounded-xl border border-border bg-card">
      <table className="w-full text-left text-sm">
        <thead className="bg-muted font-mono text-xs uppercase text-muted-foreground">
          <tr><th className="p-3">BRD requirement</th><th className="p-3">User story</th><th className="p-3">User flow</th><th className="p-3">Wireframe</th></tr>
        </thead>
        <tbody>
          {rows.map(({ s, f, w }) => {
            const lit = focus ? chainOf(focus).has(s.id) : false;
            return (
              <tr key={s.id} className={`border-t border-border ${lit ? "bg-primary/10" : ""}`}>
                <td className="p-3">{s.brd.map((b) => <Id key={b} id={b} setFocus={setFocus} sub={requirements.find((r) => r.id === b)?.title} />)}</td>
                <td className="p-3"><Id id={s.id} setFocus={setFocus} sub={s.want} /></td>
                <td className="p-3">{f && <Id id={f.id} setFocus={setFocus} sub={f.name} />}</td>
                <td className="p-3">{hasWf && w ? <Id id={w.id} setFocus={setFocus} sub={w.name} /> : <span className="font-mono text-xs text-muted-foreground">not generated</span>}</td>
              </tr>);
          })}
        </tbody>
      </table>
    </div>
  );
}

function Id({ id, sub, setFocus }: { id: string; sub?: string | undefined; setFocus: (s: string) => void }) {
  return (
    <button onClick={() => setFocus(id)} className="block text-left">
      <span className="font-mono text-xs font-bold text-primary">{id}</span>{" "}
      <span className="text-xs text-muted-foreground">{sub}</span>
    </button>
  );
}
