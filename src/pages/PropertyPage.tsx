import React, { useEffect, useState } from "react";
import { Building2, Check, ChevronLeft, ChevronRight, ChevronRight as Sep, Home, Images, MapPin, BadgeCheck, Landmark } from "lucide-react";
import { siteConfig, buildWhatsAppUrl, isCampaignActive, formatDay } from "../config/siteConfig";
import { useNow, photosOf, whatsappFor } from "../lib/listing";
import { onInternalLinkClick, propertyPath } from "../router";
import { WhatsAppIcon } from "../components/SocialIcons";

const Gallery: React.FC<{ photos: { src: string; label: string }[]; name: string; note?: string }> = ({ photos, name, note }) => {
  const [index, setIndex] = useState(0);
  const count = photos.length;

  if (count === 0) {
    return (
      <div className="flex h-full min-h-[280px] w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#0F2952] to-[#1B3B6F] p-8 text-center text-white">
        <Images className="h-8 w-8 text-[#D4AF6A]" aria-hidden="true" />
        <p className="text-sm text-white/80">As fotos e plantas do {name} o Vagner envia pelo WhatsApp.</p>
      </div>
    );
  }
  const current = photos[Math.min(index, count - 1)];
  return (
    <figure className="relative h-full min-h-[280px] w-full bg-[#0B1E3D]">
      <img src={current.src} referrerPolicy="no-referrer" alt={note ? `${current.label}, ${note.toLowerCase()}` : current.label} className="absolute inset-0 h-full w-full object-cover" />
      {note && (
        <span className="absolute right-3 top-3 rounded-full bg-black/60 px-3 py-1 text-[11px] text-white">{note}</span>
      )}
      {count > 1 && (
        <>
          <button
            type="button"
            aria-label="Foto anterior"
            onClick={() => setIndex((i) => (i - 1 + count) % count)}
            className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#0F2952] shadow"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label="Próxima foto"
            onClick={() => setIndex((i) => (i + 1) % count)}
            className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#0F2952] shadow"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </>
      )}
      <figcaption className="absolute bottom-3 left-3 flex flex-wrap gap-2 text-xs text-white">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1.5">
          <Images className="h-3.5 w-3.5" aria-hidden="true" />
          {count} {count === 1 ? "foto" : "fotos"}
        </span>
        <span className="rounded-full bg-black/60 px-3 py-1.5">{current.label}</span>
      </figcaption>
    </figure>
  );
};

export const PropertyPage: React.FC<{ id: string }> = ({ id }) => {
  const now = useNow();
  const item = siteConfig.developments.items.find((i) => i.id === id);

  useEffect(() => {
    document.title = item
      ? `${item.name} | ${siteConfig.brand.shortName}, Corretor de Imóveis`
      : `Imóvel não encontrado | ${siteConfig.brand.shortName}`;
  }, [item]);

  if (!item) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="font-editorial text-3xl font-semibold text-[#0F2952]">Não encontramos este imóvel.</h1>
        <a href="/#imoveis" onClick={onInternalLinkClick} className="mt-6 inline-block rounded-full bg-[#0F2952] px-6 py-3 text-sm font-semibold text-white">
          Ver os imóveis disponíveis
        </a>
      </section>
    );
  }

  const active = isCampaignActive(item.campaign, now);
  const photos = photosOf(item);
  const sold = item.status === "vendido";
  const regionLabel = siteConfig.developments.regionLabels[item.region];
  const related = siteConfig.developments.items.filter((i) => i.id !== item.id && i.status === "disponivel" && i.region === item.region);

  const characteristics = [
    { icon: Home, label: "Tipo", value: item.propertyType },
    { icon: Building2, label: "Construtora", value: item.builder },
    { icon: MapPin, label: "Localização", value: item.neighborhood },
    { icon: Landmark, label: "Programa", value: item.programTags.join(" · ") },
    { icon: BadgeCheck, label: "Situação", value: sold ? "100% vendido" : "À venda" },
  ];

  return (
    <article>
      {/* Topo: título e valores à esquerda, fotos à direita */}
      <div className="grid bg-[#EEF3F9] lg:grid-cols-2">
        <div className="flex flex-col justify-between gap-8 px-4 py-8 sm:px-8 lg:py-10">
          <div>
            <span className="inline-block rounded-full bg-[#0F2952]/10 px-3 py-1 text-xs font-medium text-[#0F2952]">
              {item.builder} · {regionLabel.split(" · ")[0]}
            </span>
            <h1 className="mt-4 font-editorial text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.08] text-[#0F2952] text-balance">
              {item.name}
            </h1>
            <p className="mt-2 flex items-center gap-1.5 text-base text-[#0F2952]/75">
              <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
              {item.neighborhood}
            </p>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-[#0F2952]/80">{item.summary}</p>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9A7B3C]">Valores</h2>
            {sold ? (
              <p className="mt-1 text-2xl font-semibold text-[#0F2952]">100% vendido</p>
            ) : active && item.campaign ? (
              <>
                <p className="mt-1 text-2xl font-semibold text-[#0F2952] tabular-nums">{item.campaign.priceHighlight}</p>
                <p className="text-xs text-[#0F2952]/60">
                  {item.campaign.name} · válida até {formatDay(item.campaign.validUntil)}
                </p>
              </>
            ) : (
              <p className="mt-1 text-2xl font-semibold text-[#0F2952]">Peça a tabela atual</p>
            )}

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <a
                href={sold ? whatsappFor("info", item) : whatsappFor("visit", item)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1E9E5A] px-6 py-4 text-sm font-semibold text-white hover:bg-[#19874D]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                {sold ? "Ver opções parecidas" : "Agendar visita"}
              </a>
              {!sold && (
                <a
                  href={whatsappFor("simulation", item)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-[#0F2952]/30 px-6 py-4 text-sm font-semibold text-[#0F2952] hover:border-[#0F2952]"
                >
                  Pedir simulação
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="relative min-h-[320px] lg:min-h-[520px]">
          <Gallery key={item.id} photos={photos} name={item.name} note={item.imageNote} />
        </div>
      </div>

      {/* Caminho */}
      <nav aria-label="Você está em" className="border-b border-[#0F2952]/10 bg-white">
        <ol className="mx-auto flex max-w-7xl flex-wrap items-center gap-1.5 px-4 py-3 text-xs text-[#0F2952]/70 sm:px-6">
          <li>
            <a href="/" onClick={onInternalLinkClick} className="hover:underline">Início</a>
          </li>
          <Sep className="h-3 w-3" aria-hidden="true" />
          <li>
            <a href="/#imoveis" onClick={onInternalLinkClick} className="hover:underline">Imóveis</a>
          </li>
          <Sep className="h-3 w-3" aria-hidden="true" />
          <li>{regionLabel}</li>
          <Sep className="h-3 w-3" aria-hidden="true" />
          <li aria-current="page" className="text-[#0F2952]/45">{item.name}</li>
        </ol>
      </nav>

      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-12">
        <div className="space-y-10 lg:col-span-8">
          <section>
            <h2 className="text-lg font-semibold uppercase tracking-wide text-[#0F2952]">
              Características <span className="font-normal">do imóvel</span>
            </h2>
            <dl className="mt-4 divide-y divide-[#0F2952]/10 border-y border-[#0F2952]/10">
              {characteristics.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center justify-between gap-4 py-3.5 text-sm">
                  <dt className="flex items-center gap-3 font-semibold text-[#0F2952]">
                    <Icon className="h-5 w-5 text-[#9A7B3C]" aria-hidden="true" />
                    {label}
                  </dt>
                  <dd className="text-right text-[#0F2952]/80">{value}</dd>
                </div>
              ))}
            </dl>
          </section>

          {active && item.campaign && !sold && (
            <section>
              <h2 className="text-lg font-semibold uppercase tracking-wide text-[#0F2952]">
                Condições <span className="font-normal">da campanha</span>
              </h2>
              <ul className="mt-4 divide-y divide-[#0F2952]/10 rounded-xl bg-white ring-1 ring-[#0F2952]/10">
                {item.campaign.conditions.map((c, i) => (
                  <li key={i} className="flex flex-wrap items-baseline justify-between gap-2 px-4 py-3 text-sm">
                    <span>{c.label}</span>
                    <span className="tabular-nums">
                      {c.originalPrice && <span className="mr-2 text-xs text-[#0F2952]/50 line-through">{c.originalPrice}</span>}
                      <strong>{c.price}</strong>
                    </span>
                    <span className="w-full text-xs text-[#0F2952]/60">{c.detail}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-xs text-[#0F2952]/60">
                {item.campaign.name}, válida de {formatDay(item.campaign.validFrom)} a {formatDay(item.campaign.validUntil)}. Sujeita à
                disponibilidade de unidades e à análise de crédito.
              </p>
            </section>
          )}

          <section>
            <h2 className="text-lg font-semibold uppercase tracking-wide text-[#0F2952]">
              Destaques <span className="font-normal">do empreendimento</span>
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {item.highlights.map((h) => (
                <li key={h} className="flex gap-2 text-sm text-[#0F2952]/85">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1E9E5A]" aria-hidden="true" />
                  {h}
                </li>
              ))}
            </ul>
          </section>

          {related.length > 0 && (
            <section>
              <h2 className="text-lg font-semibold uppercase tracking-wide text-[#0F2952]">
                Mais imóveis <span className="font-normal">na região</span>
              </h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {related.map((r) => (
                  <li key={r.id}>
                    <a
                      href={propertyPath(r.id)}
                      onClick={onInternalLinkClick}
                      className="inline-block rounded-full bg-[#EBF5FC] px-4 py-2 text-sm text-[#0F2952] hover:ring-1 hover:ring-[#0F2952]/30"
                    >
                      {r.name}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        {/* Caixa de contato lateral */}
        <aside className="lg:col-span-4">
          <div className="space-y-3 rounded-xl bg-white p-5 ring-1 ring-[#0F2952]/10 lg:sticky lg:top-24">
            <a
              href={whatsappFor("info", item)}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-full bg-[#D4AF6A] px-6 py-3.5 text-center text-sm font-semibold text-[#0B1E3D] hover:bg-[#e2c389]"
            >
              Quero mais informações
            </a>
            <p className="flex items-center gap-3 text-xs text-[#0F2952]/50">
              <span className="h-px flex-1 bg-[#0F2952]/15" />
              ou
              <span className="h-px flex-1 bg-[#0F2952]/15" />
            </p>
            <a
              href={buildWhatsAppUrl(siteConfig.contact.defaultWhatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-full border border-[#0F2952]/25 px-6 py-3 text-sm font-medium text-[#0F2952] hover:border-[#0F2952]"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#1E9E5A]" />
              Converse pelo WhatsApp
            </a>
            {!sold && (
              <a
                href={whatsappFor("visit", item)}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-full border border-[#0F2952]/25 px-6 py-3 text-center text-sm font-medium text-[#0F2952] hover:border-[#0F2952]"
              >
                Agendar visita
              </a>
            )}
            <p className="pt-2 text-center text-xs text-[#0F2952]/60">
              {siteConfig.brand.shortName} · {siteConfig.brand.creci}
            </p>
          </div>
        </aside>
      </div>
    </article>
  );
};
