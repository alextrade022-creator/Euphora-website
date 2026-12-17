type Props = { children: React.ReactNode; className?: string };

/** Small uppercase label that sits above section headings. */
export function Eyebrow({ children, className = "text-rust" }: Props) {
  return <div className={`text-[13px] uppercase tracking-[.22em] ${className}`}>{children}</div>;
}

/** Section heading in the Marcellus display face. */
export function SectionTitle({ children, className = "" }: Props) {
  return (
    <h2 className={`m-0 font-display text-h2 font-normal text-balance text-maroon ${className}`}>
      {children}
    </h2>
  );
}

/** Eyebrow + heading stacked, as used at the top of most sections. */
export function SectionHeader({
  eyebrow,
  title,
  children,
  className = "",
}: {
  eyebrow: string;
  title: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`flex flex-col gap-3 ${className}`}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <SectionTitle>{title}</SectionTitle>
      {children}
    </div>
  );
}
