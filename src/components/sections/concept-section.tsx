import Image from "next/image";
import type { BusinessConfig } from "@/types/business";

import { SectionHeading } from "@/components/ui/section-heading";

type ConceptSectionProps = {
  config: BusinessConfig;
};

export function ConceptSection({ config }: ConceptSectionProps) {
  return (
    <section id={config.concept.id} className="section-shell py-20 lg:py-24">
      <div className="warm-glass-panel overflow-hidden rounded-[2rem] shadow-2xl shadow-black/20">
        <div className="grid gap-8 lg:grid-cols-[1.02fr,0.98fr] lg:items-center">
          <div className="px-6 py-8 text-[#f7efe6] sm:px-8 lg:px-10">
            <SectionHeading title={config.concept.title} subtitle={config.concept.subtitle} />
            <p className="mt-5 text-base leading-relaxed text-[#dccaba] sm:text-lg">{config.concept.story}</p>

            <div className="mt-6 rounded-2xl border border-white/20 bg-white/5 p-5">
              <p className="text-xs uppercase tracking-[0.15em] text-[#e9c59e]">{config.concept.chefRole}</p>
              <p className="mt-1 text-2xl font-semibold text-[#f8ede1]">{config.concept.chefName}</p>
            </div>

            <ul className="mt-6 grid gap-3 sm:grid-cols-3">
              {config.concept.philosophyPoints.map((point) => (
                <li
                  key={point}
                  className="rounded-xl border border-white/20 bg-white/5 px-3 py-2 text-center text-sm font-semibold text-[#f1d7bc]"
                >
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <figure className="relative overflow-hidden">
            <Image
              src={config.concept.image.imageUrl}
              alt={config.concept.image.alt}
              width={1000}
              height={1100}
              className="h-[430px] w-full object-cover lg:h-[560px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent" />
          </figure>
        </div>
      </div>
    </section>
  );
}
