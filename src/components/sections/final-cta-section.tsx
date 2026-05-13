import type { BusinessConfig } from "@/types/business";
import { getWhatsAppUrl } from "@/config/business.config";

type FinalCtaSectionProps = {
  config: BusinessConfig;
};

export function FinalCtaSection({ config }: FinalCtaSectionProps) {
  return (
    <section className="section-shell pb-20 pt-4 lg:pb-24">
      <div className="relative overflow-hidden rounded-[2rem] border border-white/20 bg-[var(--color-primary)] px-6 py-12 text-[var(--color-primary-foreground)] shadow-2xl shadow-black/25 sm:px-10">
        <div className="absolute right-0 top-0 h-56 w-56 -translate-y-1/3 translate-x-1/4 rounded-full bg-white/20 blur-3xl" />
        <h2 className="relative max-w-3xl">{config.finalCta.title}</h2>
        <p className="relative mt-4 max-w-3xl text-base/relaxed sm:text-lg">{config.finalCta.subtitle}</p>
        <a
          href={getWhatsAppUrl(config)}
          target="_blank"
          rel="noreferrer"
          className="relative mt-8 inline-flex rounded-full bg-[var(--color-panel)] px-6 py-3 text-sm font-semibold tracking-[0.02em] text-[var(--color-primary)] transition hover:brightness-95"
        >
          {config.finalCta.buttonLabel}
        </a>
        <p className="relative mt-4 text-sm/relaxed">{config.finalCta.trustLine}</p>
      </div>
    </section>
  );
}
