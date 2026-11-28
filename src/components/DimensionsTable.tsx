import { CANVAS_HEIGHT, CANVAS_WIDTH, PLATFORMS, getSafeArea, type PlatformId } from '@/config/platforms';

export default function DimensionsTable({ ids }: { ids: PlatformId[] }) {
  return (
    <div>
      <div className="overflow-x-auto rounded-xl border border-zinc-800">
        <table className="w-full min-w-[640px] text-left text-sm">
          <caption className="sr-only">Safe zone margins in pixels on a {CANVAS_WIDTH}×{CANVAS_HEIGHT} frame</caption>
          <thead className="bg-zinc-900 text-zinc-300">
            <tr>
              <th scope="col" className="p-3">Platform</th>
              <th scope="col" className="p-3">Top</th>
              <th scope="col" className="p-3">Bottom</th>
              <th scope="col" className="p-3">Bottom (expanded)</th>
              <th scope="col" className="p-3">Right</th>
              <th scope="col" className="p-3">Left</th>
              <th scope="col" className="p-3">Safe area</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800 text-zinc-400">
            {ids.map((id) => {
              const p = PLATFORMS[id];
              const area = getSafeArea(id, true);
              return (
                <tr key={id}>
                  <th scope="row" className="p-3 font-semibold text-zinc-100">{p.name}</th>
                  <td className="p-3 tabular-nums">{p.insets.top}px</td>
                  <td className="p-3 tabular-nums">{p.insets.bottom}px</td>
                  <td className="p-3 tabular-nums">{p.bottomExpanded}px</td>
                  <td className="p-3 tabular-nums">{p.insets.right}px</td>
                  <td className="p-3 tabular-nums">{p.insets.left}px</td>
                  <td className="p-3 tabular-nums text-emerald-300">{area.width}×{area.height}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-xs text-zinc-500">
        Practical estimates on a {CANVAS_WIDTH}×{CANVAS_HEIGHT} frame, not official platform specs. Apps change their interfaces, so leave a little extra margin. Safe area is measured with the expanded caption.
      </p>
    </div>
  );
}
