import Wordmark from "./Wordmark";

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

/** Floating pastel content tokens behind the headline. */
function FloatingTokens() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* quote card */}
      <div
        className="absolute left-[2%] top-[12%] w-36 rotate-[-8deg] rounded-3xl bg-lavender p-4 shadow-soft animate-floaty sm:left-[4%] sm:w-44"
        style={{ ["--rot" as string]: "-8deg", animationDelay: "0s" }}
      >
        <div className="font-display text-3xl leading-none text-brand">“</div>
        <div className="mt-1 space-y-1.5">
          <div className="h-2 w-full rounded-full bg-ink/10" />
          <div className="h-2 w-4/5 rounded-full bg-ink/10" />
          <div className="h-2 w-2/3 rounded-full bg-ink/10" />
        </div>
        <div className="mt-3 h-2 w-1/2 rounded-full bg-brand/40" />
      </div>

      {/* carousel slide */}
      <div
        className="absolute right-[3%] top-[8%] w-32 rotate-[7deg] rounded-3xl bg-mint p-4 shadow-soft animate-floatySlow sm:right-[6%] sm:w-40"
        style={{ ["--rot" as string]: "7deg", animationDelay: "0.8s" }}
      >
        <div className="mb-2 flex gap-1">
          <span className="h-1.5 w-4 rounded-full bg-ink/50" />
          <span className="h-1.5 w-1.5 rounded-full bg-ink/20" />
          <span className="h-1.5 w-1.5 rounded-full bg-ink/20" />
        </div>
        <div className="font-display text-sm font-extrabold leading-tight text-ink">
          Why Gen Z trusts what they help build
        </div>
        <div className="mt-2 text-[10px] font-semibold text-inkSoft/70">swipe →</div>
      </div>

      {/* reel token */}
      <div
        className="absolute bottom-[10%] left-[6%] w-24 rotate-[-5deg] overflow-hidden rounded-3xl bg-peach p-0 shadow-soft animate-floaty sm:left-[12%] sm:w-28"
        style={{ ["--rot" as string]: "-5deg", animationDelay: "1.4s" }}
      >
        <div className="relative flex aspect-[9/16] items-center justify-center">
          <div className="absolute inset-0 bg-gradient-to-br from-gold/40 to-peach" />
          <div className="relative z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-brand shadow-sm">
            <svg viewBox="0 0 24 24" className="ml-0.5 h-4 w-4 fill-current"><path d="M8 5v14l11-7z" /></svg>
          </div>
          <span className="absolute bottom-2 left-2 rounded-full bg-ink/70 px-1.5 py-0.5 text-[8px] font-bold text-white">0:11</span>
        </div>
      </div>

      {/* stat token */}
      <div
        className="absolute bottom-[16%] right-[5%] w-32 rotate-[6deg] rounded-3xl bg-sky p-4 shadow-soft animate-floatySlow sm:right-[10%] sm:w-36"
        style={{ ["--rot" as string]: "6deg", animationDelay: "0.4s" }}
      >
        <div className="font-display text-3xl font-black text-brandDark">500K+</div>
        <div className="mt-1 text-[10px] font-semibold leading-snug text-ink/70">
          young people engaged
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="grain absolute inset-0 opacity-60" aria-hidden />
      {/* soft color washes */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 top-0 h-80 w-80 rounded-full bg-lavender/60 blur-3xl" />
        <div className="absolute -right-20 top-24 h-72 w-72 rounded-full bg-sky/50 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-peach/50 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-5 pb-16 pt-14 sm:px-8 sm:pb-24 sm:pt-20">
        <div className="relative min-h-[150px] sm:min-h-[210px]">
          <FloatingTokens />
        </div>

        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <p className="animate-fadeUp text-[11px] font-bold uppercase tracking-[0.18em] text-brand sm:text-xs">
            AI-Native Content Producer — Sample Pack
          </p>
          <h1
            className="mt-4 text-balance font-display text-4xl font-black leading-[1.04] tracking-tight text-ink animate-fadeUp sm:text-6xl"
            style={{ animationDelay: "0.08s" }}
          >
            Content I already made for{" "}
            <span className="relative whitespace-nowrap text-brand">
              Breakthru
              <svg className="absolute -bottom-2 left-0 h-3 w-full text-gold" viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden>
                <path d="M2 8 C 50 2, 150 2, 198 7" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" />
              </svg>
            </span>
            .
          </h1>
          <p
            className="mx-auto mt-7 max-w-xl text-balance text-base leading-relaxed text-inkSoft animate-fadeUp sm:text-lg"
            style={{ animationDelay: "0.16s" }}
          >
            Three finished pieces, in your formats, in your voice — built from your real
            case studies in an afternoon.
          </p>

          <div
            className="mt-9 flex flex-col items-center justify-center gap-3 animate-fadeUp sm:flex-row"
            style={{ animationDelay: "0.24s" }}
          >
            <button
              onClick={() => scrollTo("piece-01")}
              className="w-full rounded-full bg-brand px-7 py-3.5 text-sm font-bold text-white shadow-soft transition-all hover:-translate-y-0.5 hover:bg-brandDark hover:shadow-lift sm:w-auto"
            >
              See the pieces
            </button>
            <button
              onClick={() => scrollTo("engine")}
              className="w-full rounded-full bg-white px-7 py-3.5 text-sm font-bold text-ink shadow-softer ring-1 ring-ink/10 transition-all hover:-translate-y-0.5 hover:shadow-soft sm:w-auto"
            >
              How I&apos;d run your engine
            </button>
          </div>

          <div
            className="mt-8 flex items-center justify-center gap-2 text-xs font-medium text-inkSoft/70 animate-fadeUp"
            style={{ animationDelay: "0.32s" }}
          >
            <span>Made for</span>
            <Wordmark className="text-ink" dotClass="bg-gold" />
            <span>by Tobias Brown</span>
          </div>
        </div>
      </div>
    </section>
  );
}
