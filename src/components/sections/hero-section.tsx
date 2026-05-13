import Image from "next/image";
import type { BusinessConfig } from "@/types/business";
import { getWhatsAppUrl } from "@/config/business.config";

type HeroSectionProps = {
  config: BusinessConfig;
};

export function HeroSection({ config }: HeroSectionProps) {
  const whatsappUrl = getWhatsAppUrl(config);

  return (
    <section id="home" className="relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] min-h-[calc(100vh-5rem)] w-screen overflow-hidden">
      <Image
        src={config.hero.media.primary.imageUrl}
        alt={config.hero.media.primary.alt}
        fill
        priority
        className="object-cover object-center"
      />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_58%,rgba(17,11,8,0.26),rgba(11,8,6,0.86)_62%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(13,10,8,0.5),rgba(13,10,8,0.88))]" />

      <figure className="pointer-events-none absolute left-[6%] top-20 hidden w-36 rotate-[-12deg] overflow-hidden rounded-[1.3rem] border border-white/25 bg-black/25 p-2 shadow-2xl shadow-black/35 backdrop-blur-sm md:block">
        <Image src={config.hero.media.secondary.imageUrl} alt={config.hero.media.secondary.alt} width={360} height={480} className="h-40 w-full rounded-xl object-cover" />
      </figure>
      <figure className="pointer-events-none absolute right-[7%] top-[16%] hidden w-36 rotate-[11deg] overflow-hidden rounded-[1.3rem] border border-white/25 bg-black/20 p-2 shadow-2xl shadow-black/35 backdrop-blur-sm md:block">
        <Image src={config.hero.media.accent.imageUrl} alt={config.hero.media.accent.alt} width={360} height={480} className="h-40 w-full rounded-xl object-cover" />
      </figure>
      <figure className="pointer-events-none absolute bottom-10 left-[11%] hidden w-40 rotate-[7deg] overflow-hidden rounded-[1.3rem] border border-white/20 bg-black/20 p-2 shadow-2xl shadow-black/30 xl:block">
        <Image src={config.concept.image.imageUrl} alt={config.concept.image.alt} width={420} height={520} className="h-44 w-full rounded-xl object-cover" />
      </figure>

      <div className="section-shell relative flex min-h-[calc(100vh-5rem)] items-center py-16">
        <div className="mx-auto w-full max-w-4xl text-center">
          <p className="reveal-up text-xs uppercase tracking-[0.3em] text-[#e9c59e]">{config.hero.badge}</p>
          <p className="reveal-up mt-5 text-4xl font-semibold text-[#fff3e6] sm:text-5xl lg:text-6xl" style={{ animationDelay: "70ms" }}>
            {config.businessName}
          </p>
          <h1 className="reveal-up mx-auto mt-4 max-w-4xl text-[#fdf4e8]" style={{ animationDelay: "130ms" }}>
            {config.hero.headline}
          </h1>
          <p className="reveal-up mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#e6d2bf] sm:text-lg" style={{ animationDelay: "180ms" }}>
            {config.hero.subheadline}
          </p>

          <div className="reveal-up mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row" style={{ animationDelay: "220ms" }}>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-w-56 items-center justify-center rounded-full bg-[var(--color-primary)] px-7 py-3 text-sm font-semibold tracking-[0.02em] text-[var(--color-primary-foreground)] transition hover:brightness-110"
            >
              {config.hero.primaryCtaLabel}
            </a>
            <a
              href={config.hero.secondaryCtaHref}
              className="inline-flex min-w-44 items-center justify-center rounded-full border border-white/30 bg-white/5 px-7 py-3 text-sm font-semibold text-[#fff2e4] transition hover:border-[#f4cc9f] hover:bg-white/10"
            >
              {config.hero.secondaryCtaLabel}
            </a>
          </div>

          <div className="reveal-up mt-9 flex flex-wrap items-center justify-center gap-2.5" style={{ animationDelay: "280ms" }}>
            {config.hero.trustBadges.map((badge) => (
              <article key={`${badge.value}-${badge.label}`} className="rounded-full border border-white/20 bg-white/5 px-4 py-2 backdrop-blur-sm">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#e9c59e]">
                  <span className="font-semibold text-[#ffdcb7]">{badge.value}</span> {badge.label}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
