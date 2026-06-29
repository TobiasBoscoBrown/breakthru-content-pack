const steps = [
  {
    n: "1",
    tint: "bg-sky",
    title: "Ingest",
    body: "Pull raw assets — Riverside interviews, product demos, founder voice notes, case studies.",
  },
  {
    n: "2",
    tint: "bg-lavender",
    title: "Script with AI",
    body: "Claude & ChatGPT to draft hooks, carousels and scripts in your voice. I direct, AI accelerates.",
  },
  {
    n: "3",
    tint: "bg-mint",
    title: "Produce",
    body: "CapCut & Descript for video, Figma & Canva for statics, ElevenLabs for VO, OpusClip for cutdowns.",
  },
  {
    n: "4",
    tint: "bg-peach",
    title: "Ship & learn",
    body: "10–15 pieces/week across LinkedIn, X, YouTube & IG. Track what converts, double down.",
  },
];

export default function Engine() {
  return (
    <section id="engine" className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/4 top-0 h-72 w-72 rounded-full bg-lavender/40 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 h-72 w-72 rounded-full bg-sky/40 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand">The system</p>
          <h2 className="mt-3 text-balance font-display text-3xl font-black leading-tight text-ink sm:text-4xl">
            How I&apos;d run your content engine
          </h2>
          <p className="mt-4 text-balance text-inkSoft">
            One repeatable loop that turns your raw material into a steady drumbeat of on-brand content.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, idx) => (
            <div key={s.n} className="relative">
              <div className="flex h-full flex-col rounded-4xl bg-white p-6 shadow-softer ring-1 ring-ink/5 transition hover:-translate-y-1 hover:shadow-soft">
                <div className={`flex h-12 w-12 items-center justify-center rounded-2xl font-display text-xl font-black text-ink ${s.tint}`}>
                  {s.n}
                </div>
                <h3 className="mt-5 font-display text-lg font-black text-ink">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-inkSoft">{s.body}</p>
              </div>
              {idx < steps.length - 1 && (
                <span aria-hidden className="absolute -right-3 top-1/2 hidden -translate-y-1/2 text-ink/20 lg:block">
                  <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-current stroke-[2.5]"><path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </span>
              )}
            </div>
          ))}
        </div>

        <div className="mx-auto mt-10 max-w-3xl rounded-4xl bg-ink px-6 py-5 text-center shadow-soft">
          <p className="text-xs font-bold uppercase tracking-wide text-cream/50">Daily tools</p>
          <p className="mt-2 text-sm font-semibold leading-relaxed text-cream/90">
            ChatGPT · Claude · Cursor · CapCut · Descript · Figma · Canva · ElevenLabs · Runway · OpusClip · Riverside
          </p>
        </div>
      </div>
    </section>
  );
}
