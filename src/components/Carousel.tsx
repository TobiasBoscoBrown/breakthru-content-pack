import { useRef, useState } from "react";
import PieceHeader from "./PieceHeader";
import Wordmark from "./Wordmark";

type Slide = {
  tint: string;
  kicker?: string;
  body: string;
  cover?: boolean;
  cta?: boolean;
};

const slides: Slide[] = [
  {
    tint: "bg-brand text-cream",
    cover: true,
    body: "Why Gen Z trusts what they help build",
  },
  {
    tint: "bg-lavender",
    kicker: "01",
    body: "Young people don't want to be marketed to. They want to be part of it.",
  },
  {
    tint: "bg-peach",
    kicker: "02",
    body: "Passive reach is dying. 1 ad impression ≠ 1 relationship.",
  },
  {
    tint: "bg-mint",
    kicker: "03",
    body: "Trust is earned through participation — missions, challenges, rewards. Not broadcasts.",
  },
  {
    tint: "bg-sky",
    kicker: "04",
    body: "That's the whole idea behind Breakthru: turn attention into action.",
  },
  {
    tint: "bg-gold",
    cta: true,
    body: "Build the community, not just the campaign.",
  },
];

export default function Carousel() {
  const [i, setI] = useState(0);
  const touchX = useRef<number | null>(null);
  const last = slides.length - 1;

  const go = (n: number) => setI((p) => Math.min(Math.max(p + n, 0), last));

  const onTouchStart = (e: React.TouchEvent) => {
    touchX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (dx < -40) go(1);
    else if (dx > 40) go(-1);
    touchX.current = null;
  };

  return (
    <section id="piece-01" className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
      <PieceHeader
        number="01"
        format="LinkedIn Carousel"
        pillar="Youth Engagement Thought Leadership"
        title="Why Gen Z trusts what they help build."
      />

      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
        {/* Carousel frame */}
        <div className="mx-auto w-full max-w-md">
          <div
            className="relative aspect-square select-none overflow-hidden rounded-4xl shadow-lift ring-1 ring-ink/5"
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <div
              className="flex h-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ transform: `translateX(-${i * 100}%)` }}
            >
              {slides.map((s, idx) => (
                <div
                  key={idx}
                  className={`relative flex h-full w-full shrink-0 flex-col justify-between p-7 sm:p-9 ${s.tint}`}
                >
                  {/* top row */}
                  <div className="flex items-center justify-between">
                    <Wordmark
                      className={`text-sm ${s.cover || s.tint.includes("text-cream") ? "text-cream" : "text-ink"}`}
                      dotClass={s.cover ? "bg-gold" : "bg-brand"}
                    />
                    {s.kicker && (
                      <span className="font-display text-sm font-black text-ink/30">
                        {s.kicker}/04
                      </span>
                    )}
                  </div>

                  {/* body */}
                  <div className="flex flex-1 flex-col justify-center py-6">
                    {s.cover ? (
                      <>
                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-cream/70">
                          Thought leadership
                        </p>
                        <h3 className="mt-3 font-display text-[2rem] font-black leading-[1.05] text-cream sm:text-4xl">
                          {s.body}
                        </h3>
                      </>
                    ) : s.cta ? (
                      <>
                        <h3 className="font-display text-3xl font-black leading-[1.08] text-ink sm:text-4xl">
                          {s.body}
                        </h3>
                        <div className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-bold text-cream">
                          joinbreakthru.com
                          <span aria-hidden>→</span>
                        </div>
                      </>
                    ) : (
                      <h3 className="text-balance font-display text-[1.6rem] font-extrabold leading-[1.18] text-ink sm:text-3xl">
                        {s.body}
                      </h3>
                    )}
                  </div>

                  {/* bottom row */}
                  <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wide">
                    {s.cover ? (
                      <span className="text-cream/80">swipe →</span>
                    ) : s.cta ? (
                      <Wordmark className="text-sm text-ink" dotClass="bg-brand" />
                    ) : (
                      <span className="text-ink/40">Breakthru × Tobias Brown</span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* arrows */}
            <button
              aria-label="Previous slide"
              onClick={() => go(-1)}
              disabled={i === 0}
              className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink shadow-soft ring-1 ring-ink/5 backdrop-blur transition disabled:opacity-0 hover:scale-105"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current stroke-[2.5]"><path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
            <button
              aria-label="Next slide"
              onClick={() => go(1)}
              disabled={i === last}
              className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink shadow-soft ring-1 ring-ink/5 backdrop-blur transition disabled:opacity-0 hover:scale-105"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current stroke-[2.5]"><path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          </div>

          {/* dots */}
          <div className="mt-5 flex items-center justify-center gap-2">
            {slides.map((_, idx) => (
              <button
                key={idx}
                aria-label={`Go to slide ${idx + 1}`}
                onClick={() => setI(idx)}
                className={`h-2 rounded-full transition-all ${idx === i ? "w-7 bg-brand" : "w-2 bg-ink/20 hover:bg-ink/40"}`}
              />
            ))}
          </div>
        </div>

        {/* LinkedIn post body */}
        <div className="rounded-4xl bg-white p-6 shadow-softer ring-1 ring-ink/5 sm:p-8">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-brand font-display text-sm font-black text-cream">
              TB
            </div>
            <div>
              <p className="text-sm font-bold text-ink">Tobias Brown</p>
              <p className="text-xs text-inkSoft/70">AI-native content producer · 1st</p>
            </div>
          </div>

          <div className="mt-5 space-y-3 text-[15px] leading-relaxed text-inkSoft">
            <p>Most brands try to <span className="font-semibold text-ink">reach</span> young people.</p>
            <p>
              The ones who win <span className="font-semibold text-ink">build with them</span> —
              missions, challenges, rewards. Participation, not broadcast.
            </p>
            <p>
              That's exactly what Breakthru is for: turning attention into action, and action
              into trust.
            </p>
            <p className="font-semibold text-ink">Swipe through the 6-slide breakdown →</p>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {["#YouthEngagement", "#CommunityBuilding", "#GenZ", "#CivicTech"].map((t) => (
              <span key={t} className="text-sm font-semibold text-brand">{t}</span>
            ))}
          </div>

          <div className="mt-6 flex items-center gap-5 border-t border-ink/5 pt-4 text-xs font-semibold text-inkSoft/60">
            <span>👍 Like</span>
            <span>💬 Comment</span>
            <span>↻ Repost</span>
            <span>➤ Send</span>
          </div>
        </div>
      </div>
    </section>
  );
}
