import React from "react";
import { ArrowDown } from "lucide-react";
import { siteConfig, buildWhatsAppUrl } from "../config/siteConfig";
import { WhatsAppIcon } from "./SocialIcons";

export const HeroSection: React.FC = () => {
  const whatsappHref = buildWhatsAppUrl(siteConfig.contact.defaultWhatsappMessage);
  const { hero, brand } = siteConfig;

  return (
    <section id="inicio" className="relative overflow-hidden bg-[#0B1E3D] text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 h-[520px] w-[520px] rounded-full bg-[#D4AF6A]/10 blur-[120px]"
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-12 sm:px-6 sm:py-14 lg:grid-cols-12 lg:py-16">
        <div className="lg:col-span-7">
          <p className="text-xs sm:text-sm font-medium tracking-[0.18em] uppercase text-[#D4AF6A]">
            {hero.kicker}
          </p>
          <h1 className="mt-4 font-editorial text-[clamp(2.4rem,5.5vw,4.25rem)] font-semibold leading-[1.05] text-balance">
            {hero.headline}
          </h1>
          <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-white/85 text-pretty">
            {hero.subtitle}
          </p>

          <div className="mt-9 flex flex-col sm:flex-row gap-3">
            <a
              href="#imoveis"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D4AF6A] px-7 py-4 text-sm font-semibold text-[#0B1E3D] hover:bg-[#e2c389] transition-colors"
            >
              {hero.primaryCta}
              <ArrowDown className="h-4 w-4" />
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-7 py-4 text-sm font-semibold hover:border-white hover:bg-white/5 transition-colors"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
              {hero.secondaryCta}
            </a>
          </div>

          <p className="mt-8 text-xs text-white/60">
            {brand.shortName} · {brand.roleTitle} · {brand.creci}
          </p>
        </div>

        <div className="lg:col-span-5">
          <figure className="relative mx-auto max-w-xs sm:max-w-sm">
            <div aria-hidden="true" className="absolute -inset-3 rounded-[2rem] border border-[#D4AF6A]/30" />
            <img
              src={brand.portraitSrc}
              alt={`${brand.shortName}, corretor de imóveis`}
              width={560}
              height={549}
              fetchPriority="high"
              className="relative w-full rounded-[1.75rem] object-cover"
            />
            <figcaption className="absolute bottom-4 left-4 rounded-full bg-[#0B1E3D]/85 px-4 py-2 text-xs text-white backdrop-blur">
              “{brand.motto}”
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
};
