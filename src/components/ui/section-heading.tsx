type SectionHeadingProps = {
  title: string;
  subtitle: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
};

export function SectionHeading({ title, subtitle, align = "left", tone = "light" }: SectionHeadingProps) {
  const alignment = align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl";
  const titleColor = tone === "light" ? "text-[#f8ede1]" : "text-[var(--color-text)]";
  const subtitleColor = tone === "light" ? "text-[#dccaba]" : "text-[var(--color-muted-text)]";

  return (
    <div className={alignment}>
      <h2 className={`font-semibold leading-tight tracking-tight ${titleColor}`}>{title}</h2>
      <p className={`mt-4 text-base leading-relaxed sm:text-lg ${subtitleColor}`}>{subtitle}</p>
    </div>
  );
}
