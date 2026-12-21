import React from "react";
import { ChevronDown } from "lucide-react";
import { siteConfig } from "../config/siteConfig";

export const FaqSection: React.FC = () => {
  const { faq } = siteConfig;
  return (
    <section id="duvidas" className="scroll-mt-20 bg-[#F8FBFF] py-20 sm:py-24">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#9A7B3C]">{faq.kicker}</p>
        <h2 className="mt-3 font-editorial text-3xl sm:text-4xl font-semibold text-[#0F2952]">{faq.title}</h2>
        <div className="mt-8 divide-y divide-[#0F2952]/10 rounded-3xl bg-white ring-1 ring-[#0F2952]/10">
          {faq.items.map((item) => (
            <details key={item.question} className="group px-6 py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-[#0F2952]">
                {item.question}
                <ChevronDown className="h-5 w-5 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-[#0F2952]/80">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};
