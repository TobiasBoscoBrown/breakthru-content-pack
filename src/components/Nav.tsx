import Wordmark from "./Wordmark";

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-ink/5 bg-cream/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
        <a href="#top" className="flex items-center gap-2 text-[15px] sm:text-base">
          <Wordmark className="text-ink" dotClass="bg-brand" />
          <span className="mx-0.5 text-ink/30">×</span>
          <span className="font-display font-bold text-ink">Tobias Brown</span>
        </a>
        <span className="hidden rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-inkSoft shadow-softer ring-1 ring-ink/5 sm:inline-block">
          Content Starter Pack
        </span>
        <span className="rounded-full bg-brand px-3 py-1.5 text-[11px] font-bold uppercase tracking-wide text-white sm:hidden">
          Pack
        </span>
      </nav>
    </header>
  );
}
