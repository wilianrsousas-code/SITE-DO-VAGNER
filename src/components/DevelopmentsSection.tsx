import React, { useState } from "react";
import { Images, MapPin } from "lucide-react";
import { siteConfig, isCampaignActive, formatDay, DevelopmentItem, RegionId } from "../config/siteConfig";
import { useNow, photosOf, whatsappFor } from "../lib/listing";
import { onInternalLinkClick, propertyPath } from "../router";
import { WhatsAppIcon } from "./SocialIcons";

type Filter = "todos" | RegionId;

export const ListingCard: React.FC<{ item: DevelopmentItem; now: Date }> = ({ item, now }) => {
  const active = isCampaignActive(item.campaign, now);
  const photos = photosOf(item);
  const cover = active && item.campaign?.artSrc ? item.campaign.artSrc : photos[0]?.src;
  const isArt = Boolean(cover && cover === item.campaign?.artSrc);
  const href = propertyPath(item.id);

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-[#0F2952]/10 transition-shadow hover:shadow-md">
      <a href={href} onClick={onInternalLinkClick} className="relative block aspect-[4/3] overflow-hidden" aria-label={`Ver o ${item.name}`}>
        {cover ? (
          <img
            src={cover}
            referrerPolicy="no-referrer"
            alt={isArt ? `Arte da campanha do ${item.name}` : `Imagem ilustrativa do ${item.name}`}
            loading="lazy"
            decoding="async"
            className={`h-full w-full ${isArt ? "object-contain bg-[#0B1E3D]" : "object-cover"} transition-transform duration-500 group-hover:scale-[1.03]`}
          />
        ) : (
          <div className="flex h-full w-full flex-col justify-end bg-gradient-to-br from-[#0F2952] to-[#1B3B6F] p-5 text-white">
            <span className="text-xs tracking-[0.2em] uppercase text-[#D4AF6A]">{item.builder}</span>
            <span className="mt-3 flex flex-wrap gap-2">
              {item.programTags.map((tag) => (
                <span key={tag} className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/90">
                  {tag}
                </span>
              ))}
            </span>
            <span className="mt-3 text-xs text-white/70">Peça fotos e plantas ao Vagner</span>
          </div>
        )}
        {photos.length > 1 && (
          <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1 text-xs text-white">
            <Images className="h-3.5 w-3.5" aria-hidden="true" />
            {photos.length} fotos
          </span>
        )}
        {cover && !isArt && item.imageNote && (
          <span className="absolute right-3 top-3 rounded-full bg-black/60 px-2.5 py-1 text-[11px] text-white">Imagem ilustrativa</span>
        )}
        {item.status === "vendido" && (
          <span className="absolute left-3 top-3 rounded-full bg-[#9B1C1C] px-3 py-1 text-xs font-semibold text-white">100% vendido</span>
        )}
      </a>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-lg font-semibold text-[#0F2952] tabular-nums">
          {item.status === "vendido"
            ? "Vendido"
            : active && item.campaign
              ? item.campaign.priceHighlight
              : "Peça a tabela atual"}
        </p>
        {active && item.campaign && (
          <p className="text-xs text-[#0F2952]/60">
            {item.campaign.name} · válida até {formatDay(item.campaign.validUntil)}
          </p>
        )}
        <h3 className="mt-2 font-editorial text-2xl font-semibold leading-tight text-[#0F2952]">
          <a href={href} onClick={onInternalLinkClick} className="hover:underline">
            {item.name}
          </a>
        </h3>
        <p className="mt-1 flex items-center gap-1.5 text-sm text-[#0F2952]/70">
          <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
          {item.neighborhood}
        </p>
        <p className="mt-3 flex flex-wrap gap-2 text-xs">
          <span className="rounded-full bg-[#EBF5FC] px-3 py-1 text-[#0F2952]">{item.propertyType}</span>
          <span className="rounded-full bg-[#EBF5FC] px-3 py-1 text-[#0F2952]">{item.builder}</span>
        </p>

        <div className="mt-auto flex gap-2 pt-5">
          <a
            href={href}
            onClick={onInternalLinkClick}
            className="flex-1 rounded-full border border-[#0F2952]/20 px-4 py-3 text-center text-sm font-medium text-[#0F2952] hover:border-[#0F2952]"
          >
            Ver imóvel
          </a>
          <a
            href={whatsappFor("info", item)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Falar com o Vagner sobre o ${item.name}`}
            className="inline-flex items-center justify-center rounded-full bg-[#1E9E5A] px-4 py-3 text-white hover:bg-[#19874D]"
          >
            <WhatsAppIcon className="h-5 w-5" />
          </a>
        </div>
      </div>
    </article>
  );
};

export const DevelopmentsSection: React.FC = () => {
  const { developments } = siteConfig;
  const [filter, setFilter] = useState<Filter>("todos");
  const now = useNow();

  const available = developments.items.filter((i) => i.status === "disponivel");
  const sold = developments.items.filter((i) => i.status === "vendido");
  const visible = filter === "todos" ? available : available.filter((i) => i.region === filter);

  const filters: { id: Filter; label: string }[] = [
    { id: "todos", label: `Todos (${available.length})` },
    ...(Object.keys(developments.regionLabels) as RegionId[]).map((id) => ({
      id,
      label: `${developments.regionLabels[id]} (${available.filter((i) => i.region === id).length})`,
    })),
  ];

  return (
    <section id="imoveis" className="scroll-mt-20 bg-[#EBF5FC] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#9A7B3C]">{developments.kicker}</p>
            <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-semibold text-[#0F2952]">{developments.title}</h2>
            <p className="mt-2 max-w-xl text-sm sm:text-base leading-relaxed text-[#0F2952]/75">{developments.subtitle}</p>
          </div>
          <div role="group" aria-label="Filtrar por região" className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={filter === f.id}
                onClick={() => setFilter(f.id)}
                className={`rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                  filter === f.id ? "bg-[#0F2952] text-white" : "bg-white text-[#0F2952] hover:bg-white/70"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((item) => (
            <ListingCard key={item.id} item={item} now={now} />
          ))}
        </div>

        {sold.length > 0 && (
          <div className="mt-10 rounded-xl border border-dashed border-[#0F2952]/20 p-5">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#0F2952]/60">Já vendidos</p>
            <ul className="mt-3 flex flex-wrap gap-3">
              {sold.map((item) => (
                <li key={item.id}>
                  <a
                    href={propertyPath(item.id)}
                    onClick={onInternalLinkClick}
                    className="inline-block rounded-full bg-white px-4 py-2 text-sm text-[#0F2952] hover:ring-1 hover:ring-[#0F2952]/30"
                  >
                    {item.name} · {item.neighborhood} · 100% vendido
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
};
