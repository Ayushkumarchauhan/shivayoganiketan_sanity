import { fit } from "../components/picture";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Link } from "react-router";
import { PortableText, type PortableTextComponents, type PortableTextBlock } from "@portabletext/react";
import { imageUrl, type SanityImage } from "./image";

// ═══════════════════════════════════════════════════════════════════════════════
// RICH TEXT — renders Sanity "Portable Text" with the site's existing article
// styles (same classes as the original hand-built blog layout), so editor content
// looks identical to the designed pages. Used by blog posts and retreat pages.
// ═══════════════════════════════════════════════════════════════════════════════

const P = "t-body text-[#434a4a]";

/** Internal paths use the router (no full reload); everything else opens normally. */
function SmartLink({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) {
  if (href.startsWith("/")) return <Link to={href} className={className}>{children}</Link>;
  const external = /^https?:/.test(href);
  return (
    <a href={href} className={className} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {children}
    </a>
  );
}

interface AccordionValue { heading?: string; items?: { _key: string; title: string; body?: string }[] }
function Accordion({ value }: { value: AccordionValue }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="flex flex-col">
      {value.heading && (
        <h2 className="t-h3 text-[#151515] pb-6 border-b border-[#e8e0d8]">
          {value.heading}
        </h2>
      )}
      {(value.items ?? []).map((item, i) => (
        <div key={item._key ?? i}>
          <button
            type="button"
            onClick={() => setOpen(open === i ? null : i)}
            aria-expanded={open === i}
            className="acc-btn py-2"
          >
            <span className="t-h4 text-[#151515] group-hover:text-[#074240] transition-colors">
              {item.title}
            </span>
            <ChevronDown size={20} aria-hidden="true" />
          </button>
          {open === i ? (
            <div className="pb-6 border-b border-[#e8e0d8]"><p className={P}>{item.body}</p></div>
          ) : (
            <div className="border-b border-[#e8e0d8]" />
          )}
        </div>
      ))}
    </div>
  );
}

const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p className={P}>{children}</p>,
    h2: ({ children }) => (
      <h2 className="t-h2-sm text-[#151515]">{children}</h2>
    ),
    h3: ({ children }) => (
      <h3 className="t-h3 text-[#151515]">{children}</h3>
    ),
  },
  list: {
    bullet: ({ children }) => <ul className="flex flex-col gap-2.5">{children}</ul>,
    number: ({ children }) => <ol className={`list-decimal pl-6 flex flex-col gap-3 ${P}`}>{children}</ol>,
  },
  listItem: {
    bullet: ({ children }) => (
      <li className="flex items-start gap-4">
        <span aria-hidden="true" className="mt-[0.68em] w-[7px] h-[7px] rounded-full bg-[#074240] shrink-0" />
        <span className={`flex-1 ${P}`}>{children}</span>
      </li>
    ),
    number: ({ children }) => <li>{children}</li>,
  },
  marks: {
    strong: ({ children }) => <strong className="font-['Lato',sans-serif] font-bold text-[#151515]">{children}</strong>,
    em: ({ children }) => <em className="italic">{children}</em>,
    link: ({ value, children }) => (
      <SmartLink href={String(value?.href ?? "#")} className="text-[#074240] underline underline-offset-2 hover:text-[#0a5552]">{children}</SmartLink>
    ),
  },
  types: {
    bodyImage: ({ value }: { value: { image?: SanityImage; alt?: string; caption?: string; size?: string } }) => {
      const portrait = value.size === "portrait";
      const src = imageUrl(value.image, portrait ? { w: 900, h: 1200 } : { w: 1600 });
      if (!src) return null;
      return (
        <figure className="flex flex-col gap-4">
          <div className={`relative rounded-[20px] overflow-hidden ${portrait ? "w-full max-w-[420px] mx-auto aspect-[3/4]" : "h-[260px] sm:h-[360px] lg:h-[420px]"}`}>
            <img {...(portrait ? fit(src, ["", "min(94vw, 420px)", "min(125vw, 560px)"]) : fit(src, ["(min-width: 1024px)", "min(96vw, 1000px)", "420px"], ["(min-width: 640px)", "96vw", "360px"], ["", "94vw", "260px"]))} alt={value.alt ?? ""} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover" />
          </div>
          {value.caption && <figcaption className="t-small text-[#434a4a] text-center">{value.caption}</figcaption>}
        </figure>
      );
    },
    pullQuote: ({ value }: { value: { text: string; attribution?: string } }) => (
      <blockquote className="bg-white rounded-[20px] p-8 lg:p-[50px] lg:px-[60px]">
        <p className="t-h3 text-[#151515] text-center">“{value.text}”</p>
        {value.attribution && <p className="t-h5 text-[#151515] text-center mt-5">{value.attribution}</p>}
      </blockquote>
    ),
    highlight: ({ value }: { value: { text: string } }) => (
      <div className="bg-[#c3dbc5] rounded-[20px] px-8 sm:px-14 lg:px-[60px] py-10 lg:py-[60px]">
        <p className="t-h3 text-[#151515] text-center">{value.text}</p>
      </div>
    ),
    accordion: ({ value }: { value: AccordionValue }) => <Accordion value={value} />,
    ctaCard: ({ value }: { value: { image?: SanityImage; title: string; text?: string; buttonLabel?: string; buttonLink?: string } }) => {
      const src = imageUrl(value.image, { w: 1000, h: 800 });
      return (
        <div className="flex flex-col lg:flex-row rounded-[20px] overflow-hidden">
          {src && (
            <div className="relative flex-1 min-h-[260px] lg:min-h-[280px]">
              <img {...fit(src, ["(min-width: 1024px)", "560px", "460px"], ["", "94vw", "280px"])} alt="" loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover" />
            </div>
          )}
          <div className={`bg-white flex-shrink-0 flex flex-col gap-5 lg:gap-6 p-8 lg:p-[50px] justify-center ${src ? "lg:w-[44%]" : "w-full"}`}>
            <h2 className="t-h2-sm text-[#151515]">{value.title}</h2>
            {value.text && <p className="t-body text-[#434a4a]">{value.text}</p>}
            {value.buttonLink && (
              <SmartLink href={value.buttonLink} className="btn btn-sage self-start">
                {value.buttonLabel || "Learn more"}
              </SmartLink>
            )}
          </div>
        </div>
      );
    },
  },
};

export function RichText({ value, className = "article" }: { value: PortableTextBlock[]; className?: string }) {
  return (
    <div className={className}>
      <PortableText value={value} components={components} />
    </div>
  );
}
