import Image from "next/image";
import type { BusinessConfig } from "@/types/business";
import { SectionHeading } from "@/components/ui/section-heading";

type GallerySectionProps = {
  config: BusinessConfig;
};

export function GallerySection({ config }: GallerySectionProps) {
  return (
    <section id={config.gallery.id} className="section-shell py-20 lg:py-24">
      <SectionHeading title={config.gallery.title} subtitle={config.gallery.subtitle} />

      <div className="mt-7 flex flex-wrap gap-2">
        {config.gallery.categories.map((category) => (
          <span
            key={category.id}
            className="rounded-full border border-white/25 bg-white/5 px-4 py-1.5 text-xs uppercase tracking-[0.15em] text-[#f0d5b9]"
          >
            {category.label}
          </span>
        ))}
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-12 md:grid-rows-2">
        {config.gallery.items.map((item, index) => {
          const featuredClasses = index === 0 ? "md:col-span-7 md:row-span-2" : "md:col-span-5";

          return (
            <article key={`${item.title}-${index}`} className={`${featuredClasses} group reveal-up`} style={{ animationDelay: `${index * 80}ms` }}>
              <div className="relative h-64 overflow-hidden rounded-[1.5rem] border border-white/15 bg-black/20 shadow-2xl shadow-black/25 sm:h-72 md:h-full">
                <Image
                  src={item.imageUrl}
                  alt={item.alt}
                  width={1200}
                  height={900}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-[#f8ede1]">
                  <p className="text-xs uppercase tracking-[0.15em] text-[#f5cc9f]">
                    {config.gallery.categories.find((category) => category.id === item.categoryId)?.label}
                  </p>
                  <h3 className="mt-1 text-2xl">{item.title}</h3>
                  <p className="mt-1 text-sm text-[#ead7c6]">{item.caption}</p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
