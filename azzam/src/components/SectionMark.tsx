type Props = { n: string; title: string; dark?: boolean; className?: string };

/** Compact section index, e.g. "01 — About". Sticky on desktop so it rides alongside long sections. */
export function SectionMark({ n, title, dark, className = "" }: Props) {
  return (
    <div className={className}>
      <p className={`label md:sticky md:top-24 ${dark ? "text-muted" : "text-warm"}`}>
        <span className={dark ? "text-paper" : "text-ink"}>{n}</span> — {title}
      </p>
    </div>
  );
}
