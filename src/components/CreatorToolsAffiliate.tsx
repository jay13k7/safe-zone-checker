import { AFFILIATE_TOOLS } from '@/data/affiliates';

export default function CreatorToolsAffiliate() {
  if (AFFILIATE_TOOLS.length === 0) return null;
  return (
    <section aria-labelledby="tools-heading" className="my-14">
      <h2 id="tools-heading" className="text-xl font-bold text-zinc-100">Recommended Editing &amp; Royalty-Free Music Tools</h2>
      <p className="mt-1 text-sm text-zinc-500">Some links may be affiliate links. They cost you nothing extra.</p>
      <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {AFFILIATE_TOOLS.map((t) => (
          <li key={t.name}>
            <a href={t.url} target="_blank" rel="sponsored noopener noreferrer" className="block h-full rounded-xl border border-zinc-800 bg-zinc-900 p-4 transition-colors hover:border-zinc-600 focus-visible:outline-2 focus-visible:outline-emerald-400">
              <span className="text-xs text-zinc-500">{t.category}</span>
              <span className="mt-1 block font-bold text-zinc-100">{t.name}</span>
              <span className="mt-1 block text-sm text-zinc-400">{t.description}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
