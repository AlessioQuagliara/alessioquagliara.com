import type { ReactNode } from "react";

/** Sezione a pagina singola: ancora, etichetta e titolo sempre uguali. */
export function Section({
  id,
  label,
  title,
  children,
}: {
  id: string;
  label: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-20 border-t border-white/10 py-20 sm:py-24">
      <p className="section-label">{label}</p>
      <h2 id={`${id}-title`} className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      <div className="mt-10">{children}</div>
    </section>
  );
}

export function Chips({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="font-mono text-sm text-[#8cb4ff]">{title}</h3>
      <ul className="mt-3 flex flex-wrap gap-2">
        {items.map((item) => (
          <li key={item} className="rounded-md border border-white/15 px-3 py-1 font-mono text-xs text-[#eef4ff]">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
