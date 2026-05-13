type FloatingWhatsAppProps = {
  href: string;
  desktopLabel: string;
  mobileLabel: string;
  iconText: string;
};

export function FloatingWhatsApp({ href, desktopLabel, mobileLabel, iconText }: FloatingWhatsAppProps) {
  return (
    <>
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        aria-label={desktopLabel}
        className="fixed bottom-5 right-5 z-40 hidden items-center gap-2 rounded-full border border-white/15 bg-[var(--color-whatsapp)] px-4 py-3 text-sm font-semibold text-[var(--color-whatsapp-foreground)] shadow-2xl transition hover:brightness-110 md:inline-flex"
      >
        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-black/15 text-xs font-black">
          {iconText}
        </span>
        <span>{desktopLabel}</span>
      </a>

      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        aria-label={mobileLabel}
        className="fixed inset-x-4 bottom-4 z-40 inline-flex items-center justify-center rounded-full bg-[var(--color-whatsapp)] px-6 py-3 text-sm font-semibold text-[var(--color-whatsapp-foreground)] shadow-2xl transition hover:brightness-110 md:hidden"
      >
        {mobileLabel}
      </a>
    </>
  );
}
