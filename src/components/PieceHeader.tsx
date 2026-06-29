type Props = {
  number: string;
  pillar: string;
  title: string;
  format: string;
};

export default function PieceHeader({ number, pillar, title, format }: Props) {
  return (
    <div className="mb-8 sm:mb-10">
      <div className="flex flex-wrap items-center gap-2.5">
        <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-ink font-display text-sm font-black text-cream">
          {number}
        </span>
        <span className="rounded-full bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-brand ring-1 ring-ink/5">
          {format}
        </span>
        <span className="text-[11px] font-semibold uppercase tracking-wide text-inkSoft/60">
          {pillar} pillar
        </span>
      </div>
      <h2 className="mt-4 max-w-2xl text-balance font-display text-2xl font-black leading-tight text-ink sm:text-3xl">
        {title}
      </h2>
    </div>
  );
}
