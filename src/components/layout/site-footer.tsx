import type { BusinessConfig } from "@/types/business";

type SiteFooterProps = {
  config: BusinessConfig;
};

export function SiteFooter({ config }: SiteFooterProps) {
  return (
    <footer className="border-t border-white/10 bg-[#15100d] py-14 text-[#f4e8da]">
      <div className="section-shell grid gap-10 lg:grid-cols-[1.2fr,0.9fr,0.9fr,0.8fr]">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#cdb8a3]">{config.businessType}</p>
          <p className="mt-2 text-2xl font-semibold">{config.businessName}</p>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-[#c9b39f]">{config.footer.brandDescription}</p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-[#f2cc9f]">{config.footer.contactTitle}</h3>
          <ul className="mt-4 space-y-2 text-sm text-[#ceb9a5]">
            <li>{config.location.addressLine}</li>
            <li>{config.location.cityLine}</li>
            <li>{config.contact.phoneLabel}</li>
            <li>
              <a href={config.contact.instagramUrl} target="_blank" rel="noreferrer" className="hover:text-[#f7eadb]">
                {config.contact.instagramHandle}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-[#f2cc9f]">{config.footer.quickLinksTitle}</h3>
          <ul className="mt-4 space-y-2 text-sm text-[#ceb9a5]">
            {config.footer.quickLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="hover:text-[#f7eadb]">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-[#f2cc9f]">{config.footer.hoursTitle}</h3>
          <ul className="mt-4 space-y-1.5 text-sm text-[#ceb9a5]">
            {config.location.openingHours.slice(0, 3).map((hour) => (
              <li key={hour.day}>
                {hour.day}: {hour.hours}
              </li>
            ))}
          </ul>

          <h3 className="mt-7 text-sm font-semibold uppercase tracking-[0.16em] text-[#f2cc9f]">{config.footer.legalTitle}</h3>
          <ul className="mt-3 space-y-1.5 text-sm text-[#ceb9a5]">
            {config.footer.legalLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="hover:text-[#f7eadb]">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="section-shell mt-10 border-t border-white/10 pt-5 text-xs text-[#bfa691]">
        <p>{config.footer.copyright}</p>
      </div>
    </footer>
  );
}
