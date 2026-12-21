import React from "react";
import { siteConfig } from "../config/siteConfig";

export const StepsSection: React.FC = () => {
  const { steps } = siteConfig;
  return (
    <section id="como-funciona" className="scroll-mt-20 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#9A7B3C]">{steps.kicker}</p>
        <h2 className="mt-3 font-editorial text-3xl sm:text-4xl font-semibold text-[#0F2952]">{steps.title}</h2>
        <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.items.map((step, i) => (
            <li key={step.title} className="rounded-3xl bg-[#F8FBFF] p-6 ring-1 ring-[#0F2952]/10">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#0F2952] text-sm font-semibold text-white">
                {i + 1}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-[#0F2952]">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#0F2952]/75">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
