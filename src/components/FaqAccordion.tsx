import type { Faq } from '@/data/pages';

export default function FaqAccordion({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="divide-y divide-zinc-800 rounded-xl border border-zinc-800 bg-zinc-900">
      {faqs.map((f) => (
        <details key={f.q} className="group p-4">
          <summary className="flex cursor-pointer items-center justify-between gap-4 font-semibold text-zinc-100 focus-visible:outline-2 focus-visible:outline-emerald-400">
            {f.q}
            <span aria-hidden="true" className="text-emerald-400 transition-transform group-open:rotate-45">+</span>
          </summary>
          <p className="mt-3 max-w-prose leading-relaxed text-zinc-400">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
