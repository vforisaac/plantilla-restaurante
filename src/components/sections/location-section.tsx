import type { BusinessConfig } from "@/types/business";
import { SectionHeading } from "@/components/ui/section-heading";
import { getWhatsAppUrl } from "@/config/business.config";

type LocationSectionProps = {
  config: BusinessConfig;
};

export function LocationSection({ config }: LocationSectionProps) {
  return (
    <section id={config.location.id} className="section-shell py-20 lg:py-24">
      <SectionHeading title={config.location.title} subtitle={config.location.subtitle} />

      <div className="mt-10 grid gap-6 lg:grid-cols-[0.95fr,1.05fr]">
        <div className="warm-glass-panel rounded-[1.7rem] p-6 text-[#f7efe6] shadow-2xl shadow-black/15 sm:p-7">
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-[#e9c59e]">{config.location.addressLabel}</p>
            <p className="mt-2 text-xl font-semibold">{config.location.addressLine}</p>
            <p className="text-sm text-[#dccaba]">{config.location.cityLine}</p>
          </div>

          <div className="mt-6">
            <p className="text-xs uppercase tracking-[0.16em] text-[#e9c59e]">{config.location.hoursLabel}</p>
            <ul className="mt-3 space-y-2">
              {config.location.openingHours.map((hour) => (
                <li key={hour.day} className="flex items-center justify-between border-b border-white/15 pb-2 text-sm">
                  <span>{hour.day}</span>
                  <span className="text-[#dccaba]">{hour.hours}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 space-y-2 text-sm">
            <p>
              {config.uiLabels.whatsappLabel}: <span className="text-[#f1d7bc]">{config.contact.phoneLabel}</span>
            </p>
            <a href={config.contact.instagramUrl} target="_blank" rel="noreferrer" className="block text-[#f1d7bc] hover:underline">
              {config.uiLabels.instagramLabel}: {config.contact.instagramHandle}
            </a>
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a
              href={config.location.directionsHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-white/20 px-5 py-3 text-sm font-semibold transition hover:border-white/40 hover:bg-white/10"
            >
              {config.location.directionsLabel}
            </a>
            <a
              href={getWhatsAppUrl(config)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-[var(--color-primary)] px-5 py-3 text-sm font-semibold text-[var(--color-primary-foreground)] transition hover:brightness-110"
            >
              {config.location.reserveLabel}
            </a>
          </div>
        </div>

        <div className="overflow-hidden rounded-[1.7rem] border border-white/15 shadow-2xl shadow-black/20">
          <iframe
            src={config.location.mapsEmbedUrl}
            width="100%"
            height="100%"
            loading="lazy"
            className="h-[420px] w-full border-0 lg:h-full"
            referrerPolicy="no-referrer-when-downgrade"
            title={config.location.title}
          />
        </div>
      </div>
    </section>
  );
}
