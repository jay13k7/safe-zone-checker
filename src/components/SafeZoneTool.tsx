'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Crosshair, Download, Grid3x3, Pause, Play, Repeat, ShieldCheck, Upload, Volume2, VolumeX, X,
} from 'lucide-react';
import { CANVAS_HEIGHT, CANVAS_WIDTH, PLATFORMS, PLATFORM_ORDER, getInsets, type PlatformId } from '@/config/platforms';
import { drawDemoScene, drawOverlay, type OverlayStyle } from '@/lib/draw';

interface Media { url: string; kind: 'video' | 'image'; name: string }

const ACCEPT = '.mp4,.webm,.mov,.png,.jpg,.jpeg,.webp,video/*,image/*';

const STYLES: { id: OverlayStyle; label: string }[] = [
  { id: 'realistic', label: 'Realistic UI' },
  { id: 'danger', label: 'Danger Zones' },
  { id: 'both', label: 'Both' },
];

function fmt(t: number) {
  if (!Number.isFinite(t)) return '0:00';
  const m = Math.floor(t / 60);
  const s = Math.floor(t % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

const chip = (active: boolean) =>
  `rounded-lg px-3 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 ${
    active ? 'bg-emerald-400 text-zinc-950' : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
  }`;

export default function SafeZoneTool({ defaultPlatform = 'universal' }: { defaultPlatform?: PlatformId }) {
  const [platform, setPlatform] = useState<PlatformId>(defaultPlatform);
  const [style, setStyle] = useState<OverlayStyle>('both');
  const [opacity, setOpacity] = useState(85);
  const [expanded, setExpanded] = useState(false);
  const [grid, setGrid] = useState(false);
  const [cross, setCross] = useState(false);
  const [media, setMedia] = useState<Media | null>(null);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState('');
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [loop, setLoop] = useState(true);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const videoRef = useRef<HTMLVideoElement>(null);
  const overlayRef = useRef<HTMLCanvasElement>(null);
  const demoRef = useRef<HTMLCanvasElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const urlRef = useRef<string | null>(null);

  useEffect(() => () => { if (urlRef.current) URL.revokeObjectURL(urlRef.current); }, []);

  useEffect(() => {
    const ctx = overlayRef.current?.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    drawOverlay(ctx, { platform, style, expanded, grid, cross, labels: style !== 'realistic' });
  }, [platform, style, expanded, grid, cross]);

  useEffect(() => {
    if (media) return;
    const ctx = demoRef.current?.getContext('2d');
    if (ctx) drawDemoScene(ctx);
  }, [media]);

  const clearMedia = useCallback(() => {
    if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    urlRef.current = null;
    setMedia(null);
    setPlaying(false);
    setTime(0);
    setDuration(0);
  }, []);

  const loadFile = useCallback((file: File | undefined) => {
    if (!file) return;
    const kind = file.type.startsWith('video/') ? 'video' : file.type.startsWith('image/') ? 'image' : null;
    if (!kind) {
      setError('Unsupported file. Use MP4, WebM, MOV, PNG, JPG or WebP.');
      return;
    }
    setError('');
    if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    const url = URL.createObjectURL(file);
    urlRef.current = url;
    setTime(0);
    setMedia({ url, kind, name: file.name });
  }, []);

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    loadFile(e.dataTransfer.files?.[0]);
  };

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) void v.play(); else v.pause();
  };

  const download = () => {
    const c = document.createElement('canvas');
    c.width = CANVAS_WIDTH;
    c.height = CANVAS_HEIGHT;
    const ctx = c.getContext('2d');
    if (!ctx) return;
    drawOverlay(ctx, { platform, style: 'danger', expanded, grid: false, cross: false, labels: true });
    c.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${platform}-safe-zone-overlay-1080x1920.png`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }, 'image/png');
  };

  const ins = getInsets(platform, expanded);

  return (
    <section aria-label="Safe zone preview" className="grid gap-8 lg:grid-cols-[minmax(0,380px)_1fr]">
      {/* Preview column */}
      <div className="mx-auto w-full max-w-[380px]">
        <div
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={onDrop}
          className={`relative aspect-[9/16] w-full overflow-hidden rounded-2xl bg-black ring-2 ${dragging ? 'ring-emerald-400' : 'ring-zinc-800'}`}
        >
          {!media && <canvas ref={demoRef} width={CANVAS_WIDTH} height={CANVAS_HEIGHT} className="absolute inset-0 h-full w-full" aria-label="Demo video frame" />}
          {media?.kind === 'video' && (
            <video
              key={media.url}
              ref={videoRef}
              src={media.url}
              className="absolute inset-0 h-full w-full object-cover"
              autoPlay
              playsInline
              muted={muted}
              loop={loop}
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
              onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
            />
          )}
          {media?.kind === 'image' && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={media.url} alt="Your uploaded frame" className="absolute inset-0 h-full w-full object-cover" />
          )}
          <canvas
            ref={overlayRef}
            width={CANVAS_WIDTH}
            height={CANVAS_HEIGHT}
            style={{ opacity: opacity / 100 }}
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          />
          {dragging && (
            <div className="absolute inset-0 grid place-items-center bg-emerald-400/20 text-sm font-bold text-white">Drop to preview</div>
          )}
        </div>

        {media?.kind === 'video' && (
          <div className="mt-3 flex items-center gap-2 rounded-xl bg-zinc-900 px-3 py-2">
            <button onClick={togglePlay} aria-label={playing ? 'Pause' : 'Play'} className="rounded-md p-1.5 text-zinc-100 hover:bg-zinc-800">
              {playing ? <Pause size={18} /> : <Play size={18} />}
            </button>
            <input
              type="range" min={0} max={duration || 0} step={0.01} value={time}
              onChange={(e) => { const v = videoRef.current; if (v) v.currentTime = Number(e.target.value); setTime(Number(e.target.value)); }}
              aria-label="Seek" className="h-1 flex-1 accent-emerald-400"
            />
            <span className="w-20 text-right text-xs tabular-nums text-zinc-400">{fmt(time)} / {fmt(duration)}</span>
            <button onClick={() => setMuted((m) => !m)} aria-label={muted ? 'Unmute' : 'Mute'} className="rounded-md p-1.5 text-zinc-100 hover:bg-zinc-800">
              {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
            </button>
            <button onClick={() => setLoop((l) => !l)} aria-label="Toggle loop" aria-pressed={loop} className={`rounded-md p-1.5 hover:bg-zinc-800 ${loop ? 'text-emerald-400' : 'text-zinc-500'}`}>
              <Repeat size={18} />
            </button>
          </div>
        )}
      </div>

      {/* Controls column */}
      <div className="space-y-6">
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5">
          <div className="flex flex-wrap items-center gap-3">
            <button onClick={() => inputRef.current?.click()} className="inline-flex items-center gap-2 rounded-lg bg-zinc-100 px-4 py-2.5 text-sm font-bold text-zinc-950 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400">
              <Upload size={16} /> Choose video or image
            </button>
            {media && (
              <button onClick={clearMedia} className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-800 px-3 py-2.5 text-sm font-semibold text-zinc-200 hover:bg-zinc-700">
                <X size={14} /> Back to demo
              </button>
            )}
            <input ref={inputRef} type="file" accept={ACCEPT} className="hidden" onChange={(e) => { loadFile(e.target.files?.[0]); e.target.value = ''; }} />
          </div>
          <p className="mt-3 text-sm text-zinc-400">Or drag a file onto the preview. {media ? `Loaded: ${media.name}` : 'Showing the built-in demo frame.'}</p>
          <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-emerald-400/10 px-3 py-1.5 text-xs font-semibold text-emerald-300">
            <ShieldCheck size={14} /> 100% Local Processing — Your files never leave your browser.
          </p>
          {error && <p role="alert" className="mt-3 text-sm text-rose-400">{error}</p>}
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5 space-y-5">
          <div>
            <h2 className="mb-2 text-sm font-bold text-zinc-200">Platform</h2>
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Platform">
              {PLATFORM_ORDER.map((id) => (
                <button key={id} role="tab" aria-selected={platform === id} onClick={() => setPlatform(id)} className={chip(platform === id)}>
                  {PLATFORMS[id].name}
                </button>
              ))}
            </div>
            <p className="mt-2 text-xs text-zinc-400">
              Top {ins.top}px · Bottom {ins.bottom}px · Right {ins.right}px · Left {ins.left}px. {PLATFORMS[platform].note}
            </p>
          </div>

          <div>
            <h2 className="mb-2 text-sm font-bold text-zinc-200">Overlay style</h2>
            <div className="flex flex-wrap gap-2">
              {STYLES.map((s) => (
                <button key={s.id} onClick={() => setStyle(s.id)} aria-pressed={style === s.id} className={chip(style === s.id)}>{s.label}</button>
              ))}
            </div>
          </div>

          <div>
            <h2 className="mb-2 text-sm font-bold text-zinc-200">Caption height</h2>
            <div className="flex flex-wrap gap-2">
              <button onClick={() => setExpanded(false)} aria-pressed={!expanded} className={chip(!expanded)}>Short Caption (1 line)</button>
              <button onClick={() => setExpanded(true)} aria-pressed={expanded} className={chip(expanded)}>Expanded Caption (3+ lines)</button>
            </div>
          </div>

          <div>
            <label htmlFor="opacity" className="mb-2 flex justify-between text-sm font-bold text-zinc-200">
              <span>Overlay opacity</span><span className="tabular-nums text-zinc-400">{opacity}%</span>
            </label>
            <input id="opacity" type="range" min={0} max={100} value={opacity} onChange={(e) => setOpacity(Number(e.target.value))} className="w-full accent-emerald-400" />
          </div>

          <div className="flex flex-wrap gap-2">
            <button onClick={() => setGrid((g) => !g)} aria-pressed={grid} className={`${chip(grid)} inline-flex items-center gap-2`}><Grid3x3 size={16} /> Rule-of-thirds grid</button>
            <button onClick={() => setCross((c) => !c)} aria-pressed={cross} className={`${chip(cross)} inline-flex items-center gap-2`}><Crosshair size={16} /> Center crosshair</button>
          </div>
        </div>

        <div className="rounded-2xl border border-rose-500/30 bg-rose-500/5 p-5">
          <button onClick={download} className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-rose-500 px-5 py-3 text-sm font-bold text-white hover:bg-rose-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-300 sm:w-auto">
            <Download size={18} /> Download 1080×1920 PNG Overlay
          </button>
          <p className="mt-3 text-sm text-zinc-400">
            Transparent PNG with the {PLATFORMS[platform].name} danger zones and safe-area outline. Import it as a reference layer in CapCut, Premiere Pro or DaVinci Resolve.
          </p>
        </div>
      </div>
    </section>
  );
}
