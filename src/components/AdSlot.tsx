/**
 * Horizontal ad placeholder. Hidden unless NEXT_PUBLIC_ADS_ENABLED=true.
 * Paste your AdSense <ins> snippet where indicated.
 */
export default function AdSlot({ label = 'Advertisement' }: { label?: string }) {
  if (process.env.NEXT_PUBLIC_ADS_ENABLED !== 'true') return null;
  return (
    <aside aria-label={label} className="my-10">
      <p className="mb-1 text-center text-xs text-zinc-500">{label}</p>
      <div className="mx-auto flex min-h-[90px] w-full max-w-[970px] items-center justify-center rounded-lg border border-dashed border-zinc-700 bg-zinc-900/50 text-xs text-zinc-600">
        {/* Paste AdSense code here */}
        Ad container (728×90 / 970×90)
      </div>
    </aside>
  );
}
