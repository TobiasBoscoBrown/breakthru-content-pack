import PieceHeader from "./PieceHeader";
import Wordmark from "./Wordmark";

/**
 * 9:16 auto-looping kinetic-typography reel.
 * One ~12s CSS loop. Each beat uses the shared `reelBeat` keyframe with a delay,
 * so the whole sequence cycles seamlessly forever.
 */

const LOOP = 12; // seconds
const beats = [
  { t: 0, node: <Counter /> },
  { t: 3, node: <Big>reached.</Big> },
  { t: 5.6, node: <Mid>Most platforms<br />stop at a click.</Mid> },
  { t: 8.4, node: <Mid>Breakthru turns the click<br />into a <span className="text-gold">community</span>.</Mid> },
];

function Big({ children }: { children: React.ReactNode }) {
  return <span className="font-display text-5xl font-black leading-none text-cream sm:text-6xl">{children}</span>;
}
function Mid({ children }: { children: React.ReactNode }) {
  return <span className="font-display text-3xl font-black leading-tight text-cream sm:text-[2.1rem]">{children}</span>;
}

function Counter() {
  return (
    <div className="text-center">
      <div className="font-display text-[3.4rem] font-black leading-none text-cream sm:text-7xl">500,000</div>
      <div className="mt-2 font-display text-lg font-bold uppercase tracking-[0.2em] text-sky">young people</div>
    </div>
  );
}

export default function Reel() {
  return (
    <section id="piece-02" className="bg-gradient-to-b from-transparent via-lavender/30 to-transparent">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        <PieceHeader
          number="02"
          format="Short-form Reel"
          pillar="Product"
          title="500,000 young people, reached — now turn the click into a community."
        />

        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,360px)_minmax(0,1fr)]">
          {/* Reel frame */}
          <div className="mx-auto w-full max-w-[300px]">
            <div className="relative aspect-[9/16] overflow-hidden rounded-[2rem] bg-brandDark shadow-lift ring-1 ring-ink/10">
              {/* drifting pastel blobs */}
              <div aria-hidden className="absolute inset-0">
                <div className="absolute -left-10 top-10 h-40 w-40 rounded-full bg-brand opacity-70 blur-2xl" style={{ animation: "blobDrift 9s ease-in-out infinite" }} />
                <div className="absolute right-0 top-1/3 h-44 w-44 rounded-full bg-lavender opacity-30 blur-2xl" style={{ animation: "blobDrift 11s ease-in-out infinite reverse" }} />
                <div className="absolute bottom-6 left-1/4 h-40 w-40 rounded-full bg-sky opacity-30 blur-2xl" style={{ animation: "blobDrift 13s ease-in-out infinite" }} />
              </div>

              {/* expanding rings */}
              <div aria-hidden className="absolute inset-0 flex items-center justify-center">
                {[0, 1, 2].map((r) => (
                  <span
                    key={r}
                    className="absolute h-24 w-24 rounded-full border-2 border-cream/30"
                    style={{ animation: "ringPulse 4s ease-out infinite", animationDelay: `${r * 1.3}s` }}
                  />
                ))}
              </div>

              {/* kinetic beats */}
              <div className="absolute inset-0 flex items-center justify-center p-6 text-center">
                {beats.map((b, idx) => (
                  <div
                    key={idx}
                    className="absolute px-4"
                    style={{ animation: `reelBeat ${LOOP}s ${b.t}s ease-in-out infinite`, opacity: 0 }}
                  >
                    {b.node}
                  </div>
                ))}

                {/* end card — appears last, persists through wrap */}
                <div
                  className="absolute flex flex-col items-center"
                  style={{ animation: `reelBeat ${LOOP}s 10.6s ease-in-out infinite`, opacity: 0 }}
                >
                  <Wordmark className="text-2xl text-cream" dotClass="bg-gold" />
                  <div className="mt-3 rounded-full bg-gold px-5 py-2 text-sm font-black text-ink">
                    Schedule a demo
                  </div>
                </div>
              </div>

              {/* UI overlay */}
              <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between p-3">
                <span className="rounded-full bg-ink/40 px-2 py-1 text-[10px] font-bold text-cream backdrop-blur">
                  ▶ 0:11 · sound off
                </span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ink/40 text-cream backdrop-blur">
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-none stroke-current stroke-2"><path d="M3 9v6m4-9v12m4-14v16m4-12v8m4-6v4" strokeLinecap="round" /></svg>
                </span>
              </div>

              {/* progress bar */}
              <div className="absolute inset-x-3 bottom-3">
                <div className="h-1 overflow-hidden rounded-full bg-cream/20">
                  <div className="h-full rounded-full bg-cream" style={{ animation: `progressBar ${LOOP}s linear infinite` }} />
                </div>
                <div className="mt-2 flex items-center gap-1.5 text-[10px] font-semibold text-cream/80">
                  <Wordmark className="text-xs text-cream" dotClass="bg-gold" />
                  <span>· original audio</span>
                </div>
              </div>
            </div>
          </div>

          {/* caption */}
          <div className="rounded-4xl bg-white p-6 shadow-softer ring-1 ring-ink/5 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-wide text-brand">Format</p>
            <p className="mt-1.5 font-display text-lg font-extrabold text-ink">
              Short-form product reel · 9:16
            </p>
            <p className="mt-4 leading-relaxed text-inkSoft">
              A looping kinetic-typography cut built for <span className="font-semibold text-ink">IG Reels,
              YouTube Shorts & TikTok</span>. It opens on the headline stat, reframes the problem in
              one breath, and lands on the product promise — ending on a clean demo CTA.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm font-semibold text-inkSoft">
              {[
                "Hook in the first 1.5s — the number does the work",
                "Native-feeling captions, sound-off legible",
                "Seamless ~11s loop for max watch-time",
              ].map((x) => (
                <li key={x} className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-mint text-ink">✓</span>
                  {x}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-2">
              {["#Reels", "#ProductMarketing", "#Breakthru", "#ShortForm"].map((t) => (
                <span key={t} className="text-sm font-semibold text-brand">{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
