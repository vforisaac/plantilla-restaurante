import type { BusinessConfig } from "@/types/business";
import { getWhatsAppUrl } from "@/config/business.config";
import { SectionHeading } from "@/components/ui/section-heading";

type ReservationFlowSectionProps = {
  config: BusinessConfig;
};

export function ReservationFlowSection({ config }: ReservationFlowSectionProps) {
  return (
    <section id={config.reservationFlow.id} className="section-shell py-20 lg:py-24">
      <div className="rounded-[2rem] border border-white/15 bg-white/5 px-5 py-10 backdrop-blur-sm sm:px-8 lg:px-10">
        <SectionHeading title={config.reservationFlow.title} subtitle={config.reservationFlow.subtitle} />

        <div className="mt-8 grid gap-4 lg:grid-cols-4">
          {config.reservationFlow.steps.map((step, index) => (
            <article key={step.title} className="rounded-2xl border border-white/15 bg-white/5 p-5">
              <p className="text-xs uppercase tracking-[0.18em] text-[#f4caa2]">
                {config.uiLabels.stepPrefix} {index + 1}
              </p>
              <h3 className="mt-3 text-[#f8ede1]">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#dccaba]">{step.description}</p>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          {config.reservationFlow.reassurancePoints.map((point) => (
            <span
              key={point}
              className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs uppercase tracking-[0.14em] text-[#efd2b5]"
            >
              {point}
            </span>
          ))}
        </div>

        <a
          href={getWhatsAppUrl(config)}
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-flex items-center justify-center rounded-full bg-[var(--color-primary)] px-6 py-3 text-sm font-semibold tracking-[0.02em] text-[var(--color-primary-foreground)] transition hover:brightness-110"
        >
          {config.reservationFlow.ctaLabel}
        </a>
      </div>
    </section>
  );
}
