import type { Metadata } from "next";
import Link from "next/link";

import { buttonClass } from "@/components/ui/button";
import { Chips, Section } from "@/components/ui/section";
import { getLocalizedBlogPosts } from "@/lib/blog";
import { getLocaleFromLang, getMessages, withLang } from "@/lib/i18n";
import { CALENDLY_URL, CONTACT_EMAIL, SITE_URL } from "@/lib/site-config";

const PATH = "/sviluppo-web-app-automazioni";
// Articoli che raccontano il lavoro offerto qui: link interni utili a chi legge e a Google.
const RELATED_SLUGS = [
  "automazione-freelancer-clienti-flussi",
  "ai-pmi-como-ollama-llamacpp",
  "erp-custom-vs-licenza-pragmatica-scelta-per-piccole-imprese",
];

type ServicesPageProps = {
  searchParams: Promise<{ lang?: string }>;
};

export async function generateMetadata({ searchParams }: ServicesPageProps): Promise<Metadata> {
  const locale = getLocaleFromLang((await searchParams).lang);
  const { title, description } = getMessages(locale).site.services.metadata;

  return {
    title,
    description,
    alternates: { canonical: PATH },
    openGraph: { title, description, url: PATH, type: "website", images: ["/profile_image.jpg"] },
  };
}

export default async function ServicesPage({ searchParams }: ServicesPageProps) {
  const locale = getLocaleFromLang((await searchParams).lang);
  const { metadata, hero, pain, offer, steps, why, related, cta } = getMessages(locale).site.services;
  const relatedPosts = getLocalizedBlogPosts(locale).filter((post) => RELATED_SLUGS.includes(post.slug));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: hero.title,
    description: metadata.description,
    url: `${SITE_URL}${PATH}`,
    serviceType: "Sviluppo web app e automazioni",
    areaServed: { "@type": "City", name: "Como" },
    provider: { "@type": "Person", "@id": `${SITE_URL}/#person`, name: "Alessio Quagliara", url: SITE_URL },
  };

  const actions = (
    <div className="mt-9 flex flex-wrap gap-4">
      <a href={CALENDLY_URL} target="_blank" rel="noreferrer" className={buttonClass({ variant: "primary", size: "lg" })}>
        {hero.ctaBook}
      </a>
      <a href={`mailto:${CONTACT_EMAIL}`} className={buttonClass({ variant: "secondary", size: "lg" })}>
        {hero.ctaMail}
      </a>
    </div>
  );

  return (
    <div className="mx-auto max-w-5xl px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <section className="py-20 sm:py-28">
        <p className="section-label">{hero.eyebrow}</p>
        <h1 className="mt-5 max-w-3xl text-4xl font-bold tracking-tight text-white sm:text-5xl">{hero.title}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-[#c9ddff]">{hero.text}</p>
        {actions}
      </section>

      <Section id="problema" label={pain.label} title={pain.title}>
        <ul className="space-y-3 text-lg leading-8 text-[#c9ddff]">
          {pain.items.map((item) => (
            <li key={item} className="flex gap-3">
              <span aria-hidden="true" className="font-mono text-[#8cb4ff]">-</span>
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-8 text-xl font-semibold text-white">{pain.outro}</p>
      </Section>

      <Section id="cosa-faccio" label={offer.label} title={offer.title}>
        <div className="grid gap-5 md:grid-cols-3">
          {offer.items.map((item) => (
            <div key={item.title} className="rounded-xl border border-white/15 p-6">
              <h3 className="font-semibold text-white">{item.title}</h3>
              <p className="mt-2 leading-7 text-[#c9ddff]">{item.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="come-funziona" label={steps.label} title={steps.title}>
        <ol className="grid gap-5 md:grid-cols-3">
          {steps.items.map((item, index) => (
            <li key={item}>
              <p className="font-mono text-sm text-[#8cb4ff]">0{index + 1}</p>
              <p className="mt-2 text-lg leading-8 text-[#eef4ff]">{item}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="perche-io" label={why.label} title={why.title}>
        <div className="grid gap-12 md:grid-cols-[3fr_2fr]">
          <div className="space-y-5 text-lg leading-8 text-[#c9ddff]">
            {why.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <Chips title={why.stackTitle} items={why.stack} />
        </div>
      </Section>

      {relatedPosts.length > 0 && (
        <Section id="da-leggere" label={related.label} title={related.title}>
          <ul>
            {relatedPosts.map((post) => (
              <li key={post.slug} className="border-t border-white/10 last:border-b">
                <Link
                  href={withLang(`/blog/${post.slug}`, locale)}
                  className="block py-5 font-semibold text-white transition-colors hover:text-[#8cb4ff]"
                >
                  {post.title}
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section id="contatti" label={cta.label} title={cta.title}>
        <p className="max-w-xl text-lg leading-8 text-[#c9ddff]">{cta.text}</p>
        {actions}
      </Section>
    </div>
  );
}
