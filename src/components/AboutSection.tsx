import React from "react";
import { siteConfig } from "../config/siteConfig";

export const AboutSection: React.FC = () => {
  const { about, brand } = siteConfig;
  return (
    <section id="sobre" className="scroll-mt-20 bg-white py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <img
            src={brand.portraitSrc}
            alt={`${brand.shortName}, corretor de imóveis`}
            width={560}
            height={549}
            loading="lazy"
            className="mx-auto w-full max-w-sm rounded-[1.75rem] object-cover lg:max-w-none"
          />
        </div>
        <div className="lg:col-span-7">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#9A7B3C]">{about.kicker}</p>
          <h2 className="mt-3 font-editorial text-3xl sm:text-4xl font-semibold text-[#0F2952]">{about.title}</h2>
          {about.paragraphs.map((p) => (
            <p key={p} className="mt-4 text-base leading-relaxed text-[#0F2952]/80">
              {p}
            </p>
          ))}
          <p className="mt-6 inline-flex rounded-full bg-[#EBF5FC] px-4 py-2 text-sm font-medium text-[#0F2952]">
            {brand.roleTitle} · {brand.creci}
          </p>
        </div>
      </div>
    </section>
  );
};
