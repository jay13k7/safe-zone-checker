import SafeZoneTool from '@/components/SafeZoneTool';
import DimensionsTable from '@/components/DimensionsTable';
import FaqAccordion from '@/components/FaqAccordion';
import AdSlot from '@/components/AdSlot';
import CreatorToolsAffiliate from '@/components/CreatorToolsAffiliate';
import type { PageContent } from '@/data/pages';

const STEPS = [
  { title: 'Download the overlay', body: 'Pick your platform and caption height above, then click Download 1080×1920 PNG Overlay.' },
  { title: 'Place it above your footage', body: 'CapCut: Overlay → Add overlay. Premiere Pro: drag the PNG to V2 and scale to the sequence. DaVinci Resolve: put it on a track above the clip. Fit it to the full 1080×1920 frame.' },
  { title: 'Position text, then hide the layer', body: 'Keep titles and subtitles inside the green dashed box. Disable or delete the overlay layer before you export.' },
];

export default function PlatformPage({ content }: { content: PageContent }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: content.faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
      <header className="mb-8 max-w-2xl">
        <h1 className="text-3xl font-extrabold tracking-tight text-zinc-50 sm:text-4xl">{content.h1}</h1>
        <p className="mt-3 text-lg leading-relaxed text-zinc-400">{content.intro}</p>
      </header>

      <SafeZoneTool defaultPlatform={content.platform} />

      <AdSlot />

      <section aria-labelledby="dims-heading" className="mt-14">
        <h2 id="dims-heading" className="mb-4 text-xl font-bold text-zinc-100">Exact Safe Zone Dimensions Table</h2>
        <DimensionsTable ids={content.tableIds} />
      </section>

      <section aria-labelledby="howto-heading" className="mt-14">
        <h2 id="howto-heading" className="mb-4 text-xl font-bold text-zinc-100">How to Use the PNG Overlay in CapCut / Premiere Pro</h2>
        <ol className="grid gap-4 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <li key={s.title} className="rounded-xl border border-zinc-800 bg-zinc-900 p-4">
              <p className="font-bold text-zinc-100"><span className="mr-2 text-emerald-400">{i + 1}.</span>{s.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="faq-heading" className="mt-14">
        <h2 id="faq-heading" className="mb-4 text-xl font-bold text-zinc-100">Frequently Asked Questions</h2>
        <FaqAccordion faqs={content.faqs} />
      </section>

      <CreatorToolsAffiliate />
      <AdSlot />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </main>
  );
}
