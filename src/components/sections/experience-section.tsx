import Image from "next/image";
import type { BusinessConfig } from "@/types/business";
import { SectionHeading } from "@/components/ui/section-heading";

type ExperienceSectionProps = {
  config: BusinessConfig;
};

export function ExperienceSection({ config }: ExperienceSectionProps) {
  return (
    <section id={config.experience.id} className="section-shell py-20 lg:py-24">
      <div className="grid gap-8 lg:grid-cols-[1fr,1.05fr] lg:items-center">
        <figure className="reveal-up relative overflow-hidden rounded-[2rem] border border-white/15 shadow-2xl shadow-black/20">
          <Image
            src={config.experience.image.imageUrl}
            alt={config.experience.image.alt}
            width={1100}
            height={900}
            className="h-[420px] w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent" />
        </figure>

        <div className="reveal-up" style={{ animationDelay: "100ms" }}>
          <SectionHeading title={config.experience.title} subtitle={config.experience.subtitle} />
          <p className="mt-5 text-base leading-relaxed text-[#dccab9] sm:text-lg">{config.experience.description}</p>
          <ul className="mt-7 grid gap-3 sm:grid-cols-2">
            {config.experience.highlights.map((highlight) => (
              <li
                key={highlight}
                className="rounded-2xl border border-white/20 bg-white/5 px-4 py-3 text-sm font-medium text-[#f7e7d6]"
              >
                {highlight}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
