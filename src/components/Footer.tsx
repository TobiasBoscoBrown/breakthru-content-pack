import Wordmark from "./Wordmark";

export default function Footer() {
  return (
    <footer className="border-t border-ink/5 bg-cream">
      <div className="mx-auto max-w-6xl px-5 py-12 text-center sm:px-8">
        <Wordmark className="text-2xl text-ink" dotClass="bg-gold" />
        <p className="mt-5 font-display text-lg font-black text-ink">
          Made for Breakthru by Tobias Brown
        </p>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-inkSoft/70">
          Independent sample — not affiliated with Breakthru. Built in an afternoon as a hello.
        </p>
        <div className="mt-7 flex items-center justify-center gap-2 text-xs font-semibold text-inkSoft/50">
          <span>© {new Date().getFullYear()} Tobias Brown</span>
          <span className="text-ink/20">·</span>
          <span>joinbreakthru.com</span>
        </div>
      </div>
    </footer>
  );
}
