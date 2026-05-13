import Image from "next/image";
import type { BusinessConfig } from "@/types/business";
import { getWhatsAppUrl } from "@/config/business.config";
import { SectionHeading } from "@/components/ui/section-heading";

type MenuSectionProps = {
  config: BusinessConfig;
};

export function MenuSection({ config }: MenuSectionProps) {
  const whatsappUrl = getWhatsAppUrl(config);
  const featuredDishes = config.menu.dishes.filter((dish) => dish.imageUrl).slice(0, 3);

  return (
    <section id={config.menu.id} className="section-shell py-20 lg:py-24">
      <SectionHeading title={config.menu.title} subtitle={config.menu.subtitle} />

      <div className="mt-8 flex flex-wrap gap-2">
        {config.menu.categories.map((category) => (
          <span
            key={category.id}
            className="rounded-full border border-white/25 bg-white/5 px-4 py-1.5 text-xs uppercase tracking-[0.16em] text-[#f1d7bc]"
          >
            {category.label}
          </span>
        ))}
      </div>

      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        {featuredDishes.map((dish) => (
          <article key={dish.name} className="overflow-hidden rounded-[1.5rem] border border-white/15 bg-white/5 shadow-2xl shadow-black/20">
            <div className="relative h-56">
              <Image src={dish.imageUrl as string} alt={dish.imageAlt || dish.name} fill className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent" />
              <span className="absolute left-4 top-4 rounded-full bg-[var(--color-secondary)] px-3 py-1 text-xs font-semibold text-[var(--color-secondary-foreground)]">
                {dish.tag}
              </span>
            </div>
            <div className="p-5 text-[#f7efe6]">
              <p className="text-xs uppercase tracking-[0.14em] text-[#e9c59e]">
                {config.menu.categories.find((category) => category.id === dish.categoryId)?.label}
              </p>
              <h3 className="mt-1">{dish.name}</h3>
              <p className="mt-2 text-sm text-[#dccaba]">{dish.description}</p>
              <p className="mt-4 text-sm font-semibold">{config.uiLabels.priceLabel}: {dish.price}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="warm-glass-panel mt-8 overflow-hidden rounded-[1.7rem] shadow-2xl shadow-black/15">
        {config.menu.dishes.map((dish) => (
          <article
            key={dish.name}
            className="grid gap-3 border-b border-white/15 px-5 py-5 text-[#f7efe6] transition hover:bg-white/5 md:grid-cols-[1.1fr,0.55fr,0.35fr,0.48fr] md:items-center md:px-7"
          >
            <div>
              <p className="text-[11px] uppercase tracking-[0.15em] text-[#e9c59e]">
                {config.menu.categories.find((category) => category.id === dish.categoryId)?.label}
              </p>
              <h3 className="mt-1 text-2xl text-[#f8ede1]">{dish.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#dccaba]">{dish.description}</p>
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.14em] text-[#e9c59e]">{config.uiLabels.dishTagLabel}</p>
              <p className="mt-1 text-sm font-semibold text-[#f1d7bc]">{dish.tag}</p>
            </div>

            <p className="text-base font-semibold text-[#f6e5d2]">{dish.price}</p>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-white/20 px-4 py-2 text-sm font-semibold text-[#f7efe6] transition hover:border-white/40 hover:bg-white/10 hover:text-[#fff3e6]"
            >
              {config.uiLabels.menuItemCtaLabel}
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
