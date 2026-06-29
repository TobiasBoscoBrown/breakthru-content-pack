type Props = { className?: string; dotClass?: string };

/** Styled "Breakthru" text wordmark (original — not their logo). */
export default function Wordmark({ className = "", dotClass = "bg-brand" }: Props) {
  return (
    <span className={`inline-flex items-center font-display font-extrabold tracking-tight ${className}`}>
      <span>Breakthru</span>
      <span className={`ml-[2px] inline-block h-[0.34em] w-[0.34em] translate-y-[0.05em] rounded-full ${dotClass}`} />
    </span>
  );
}
