import PieceHeader from "./PieceHeader";
import Wordmark from "./Wordmark";

export default function Statics() {
  return (
    <section id="piece-03" className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
      <PieceHeader
        number="03"
        format="Customer Story + Static Graphics"
        pillar="Customer Success"
        title="Proof, designed for the feed."
      />

      <div className="grid gap-5 md:grid-cols-3">
        {/* a) Case study card */}
        <article className="flex flex-col justify-between rounded-4xl bg-white p-6 shadow-softer ring-1 ring-ink/5 transition hover:-translate-y-1 hover:shadow-soft sm:p-7">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <span className="rounded-full bg-mint px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-ink">
                Healthcare
              </span>
              <span className="text-[11px] font-bold uppercase tracking-wide text-inkSoft/50">Case study</span>
            </div>
            <p className="font-display text-sm font-black text-brand">Sutter Health × Scout</p>
            <h3 className="mt-3 text-balance font-display text-xl font-black leading-snug text-ink">
              How a teen mental-health app earned trust by making it a game.
            </h3>
            <div className="mt-4 space-y-2.5 text-[15px] leading-relaxed text-inkSoft">
              <p>
                Scout helps teens build resilience — but resilience is hard to "market." So we didn't.
              </p>
              <p>
                Daily missions, streaks and small wins turned a clinical idea into something teens
                opened on their own.
              </p>
              <p className="font-semibold text-ink">
                Result: engagement that feels like a game, trust that feels like a friend.
              </p>
            </div>
          </div>
          <div className="mt-6 flex items-center justify-between border-t border-ink/5 pt-4">
            <Wordmark className="text-sm text-ink" dotClass="bg-brand" />
            <span className="text-[11px] font-bold uppercase tracking-wide text-inkSoft/50">1080 × 1350</span>
          </div>
        </article>

        {/* b) Stat card */}
        <article className="relative flex flex-col justify-between overflow-hidden rounded-4xl bg-gold p-6 shadow-softer ring-1 ring-ink/5 transition hover:-translate-y-1 hover:shadow-soft sm:p-7">
          <div aria-hidden className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-peach/60 blur-2xl" />
          <div className="relative">
            <span className="rounded-full bg-ink/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-ink">
              By the numbers
            </span>
          </div>
          <div className="relative my-6">
            <div className="font-display text-7xl font-black leading-none text-ink sm:text-[5.5rem]">
              500K
              <span className="text-brand">+</span>
            </div>
            <p className="mt-3 max-w-[14rem] text-balance font-display text-lg font-extrabold leading-tight text-ink">
              young people engaged through Breakthru communities
            </p>
          </div>
          <div className="relative flex items-center justify-between border-t border-ink/10 pt-4">
            <Wordmark className="text-sm text-ink" dotClass="bg-brand" />
            <span className="text-[11px] font-bold uppercase tracking-wide text-ink/40">1080 × 1080</span>
          </div>
        </article>

        {/* c) Quote card */}
        <article className="relative flex flex-col justify-between overflow-hidden rounded-4xl bg-lavender p-6 shadow-softer ring-1 ring-ink/5 transition hover:-translate-y-1 hover:shadow-soft sm:p-7">
          <div className="font-display text-7xl leading-[0.6] text-brand">“</div>
          <blockquote className="mt-2 text-balance font-display text-xl font-extrabold leading-snug text-ink">
            Breakthru allowed us to reach thousands of young people and turn civic engagement
            into something exciting.
          </blockquote>
          <div className="mt-6">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-brand font-display text-sm font-black text-cream">
                AK
              </div>
              <div>
                <p className="text-sm font-bold text-ink">Alexis Kosloski</p>
                <p className="text-xs text-inkSoft/70">Director of Organizing, OutVote</p>
              </div>
            </div>
            <div className="mt-5 flex items-center justify-between border-t border-ink/10 pt-4">
              <Wordmark className="text-sm text-ink" dotClass="bg-brand" />
              <span className="text-[11px] font-bold uppercase tracking-wide text-inkSoft/40">1080 × 1080</span>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
