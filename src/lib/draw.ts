import { CANVAS_HEIGHT as H, CANVAS_WIDTH as W, getInsets, type Insets, type PlatformId } from '@/config/platforms';

export type OverlayStyle = 'realistic' | 'danger' | 'both';

export interface OverlayOptions {
  platform: PlatformId;
  style: OverlayStyle;
  expanded: boolean;
  grid: boolean;
  cross: boolean;
  labels: boolean;
}

const DANGER_FILL = 'rgba(244,63,94,0.38)';
const SAFE_LINE = '#34d399';
const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';

function rr(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function text(ctx: CanvasRenderingContext2D, s: string, x: number, y: number, size: number, weight = 600, align: CanvasTextAlign = 'left', color = '#fff') {
  ctx.font = `${weight} ${size}px ${FONT}`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillStyle = color;
  ctx.fillText(s, x, y);
}

function tag(ctx: CanvasRenderingContext2D, s: string, x: number, y: number, color = '#fff') {
  ctx.save();
  ctx.font = `700 28px ${FONT}`;
  const w = ctx.measureText(s).width + 28;
  ctx.fillStyle = 'rgba(0,0,0,0.72)';
  rr(ctx, x - w / 2, y - 22, w, 44, 10);
  ctx.fill();
  text(ctx, s, x, y + 1, 28, 700, 'center', color);
  ctx.restore();
}

function drawDanger(ctx: CanvasRenderingContext2D, i: Insets, labels: boolean) {
  const midH = H - i.top - i.bottom;
  ctx.save();
  ctx.fillStyle = DANGER_FILL;
  ctx.fillRect(0, 0, W, i.top);
  ctx.fillRect(0, H - i.bottom, W, i.bottom);
  ctx.fillRect(W - i.right, i.top, i.right, midH);
  ctx.fillRect(0, i.top, i.left, midH);
  ctx.setLineDash([24, 14]);
  ctx.lineWidth = 5;
  ctx.strokeStyle = SAFE_LINE;
  ctx.strokeRect(i.left, i.top, W - i.left - i.right, midH);
  ctx.setLineDash([]);
  if (labels) {
    tag(ctx, `TOP ${i.top}px`, W / 2, i.top / 2);
    tag(ctx, `BOTTOM ${i.bottom}px`, W / 2, H - i.bottom / 2);
    ctx.save();
    ctx.translate(W - i.right / 2, H / 2);
    ctx.rotate(-Math.PI / 2);
    tag(ctx, `RIGHT ${i.right}px`, 0, 0);
    ctx.restore();
    ctx.save();
    ctx.translate(i.left / 2, H / 2);
    ctx.rotate(-Math.PI / 2);
    tag(ctx, `LEFT ${i.left}px`, 0, 0);
    ctx.restore();
    tag(ctx, `SAFE ZONE ${W - i.left - i.right} x ${midH}`, W / 2, i.top + 44, SAFE_LINE);
  }
  ctx.restore();
}

interface Rail { glyph: string; label: string }

const RAILS: Record<PlatformId, Rail[]> = {
  tiktok: [{ glyph: '+', label: '' }, { glyph: '♥', label: '1.2M' }, { glyph: '💬', label: '8,431' }, { glyph: '🔖', label: '52K' }, { glyph: '➦', label: '3,904' }],
  reels: [{ glyph: '♥', label: '248K' }, { glyph: '💬', label: '1,204' }, { glyph: '➤', label: '9,310' }, { glyph: '⋯', label: '' }],
  shorts: [{ glyph: '👍', label: '96K' }, { glyph: '👎', label: 'Dislike' }, { glyph: '💬', label: '1.4K' }, { glyph: '➦', label: 'Share' }, { glyph: '🔁', label: 'Remix' }],
  universal: [{ glyph: '♥', label: 'Like' }, { glyph: '💬', label: 'Comment' }, { glyph: '➦', label: 'Share' }, { glyph: '⋯', label: 'More' }],
};

const TABS: Record<PlatformId, string[]> = {
  tiktok: ['Home', 'Friends', '+', 'Inbox', 'Profile'],
  reels: ['Home', 'Reels', 'Send', 'Search', 'Profile'],
  shorts: ['Home', 'Shorts', '+', 'Subscriptions', 'You'],
  universal: ['Home', 'Discover', '+', 'Inbox', 'Profile'],
};

function drawRealistic(ctx: CanvasRenderingContext2D, platform: PlatformId, i: Insets, expanded: boolean) {
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.6)';
  ctx.shadowBlur = 8;

  const ty = Math.round(i.top * 0.55);
  if (platform === 'reels') {
    text(ctx, 'Reels', 40, ty, 52, 800);
    text(ctx, 'Friends', 200, ty, 34, 500, 'left', 'rgba(255,255,255,0.7)');
    text(ctx, '📷', W - 80, ty, 44, 500, 'center');
  } else if (platform === 'shorts') {
    text(ctx, '▶ Shorts', 40, ty, 44, 800);
    text(ctx, '🔍', W - 170, ty, 40, 500, 'center');
    text(ctx, '⋮', W - 80, ty, 48, 800, 'center');
  } else {
    text(ctx, 'Following', W / 2 - 110, ty, 34, 500, 'center', 'rgba(255,255,255,0.65)');
    text(ctx, 'For You', W / 2 + 90, ty, 34, 800, 'center');
    ctx.fillStyle = '#fff';
    ctx.fillRect(W / 2 + 90 - 40, ty + 28, 80, 5);
    text(ctx, '🔍', W - 80, ty, 40, 500, 'center');
  }

  const cx = W - i.right / 2;
  const rail = RAILS[platform];
  rail.forEach((item, idx) => {
    const y = H - 340 - (rail.length - 1 - idx) * 140;
    ctx.fillStyle = 'rgba(255,255,255,0.2)';
    ctx.beginPath();
    ctx.arc(cx, y, 38, 0, Math.PI * 2);
    ctx.fill();
    text(ctx, item.glyph, cx, y + 2, 38, 700, 'center');
    if (item.label) text(ctx, item.label, cx, y + 62, 24, 700, 'center');
  });

  ctx.shadowBlur = 0;
  ctx.fillStyle = 'rgba(0,0,0,0.62)';
  ctx.fillRect(0, H - 120, W, 120);
  const tabs = TABS[platform];
  tabs.forEach((label, idx) => {
    const x = (W / tabs.length) * (idx + 0.5);
    if (label === '+') {
      ctx.fillStyle = '#fff';
      rr(ctx, x - 44, H - 92, 88, 56, 14);
      ctx.fill();
      text(ctx, '+', x, H - 63, 44, 800, 'center', '#000');
    } else {
      text(ctx, label, x, H - 60, 26, idx === 0 ? 800 : 500, 'center', idx === 0 ? '#fff' : 'rgba(255,255,255,0.65)');
    }
  });

  ctx.shadowColor = 'rgba(0,0,0,0.6)';
  ctx.shadowBlur = 8;
  const lines = expanded ? 4 : 1;
  const maxW = Math.min(700, W - i.right - 60);
  const x0 = Math.max(i.left, 40);
  text(ctx, '♫  Original audio  -  creator', x0, H - 165, 28, 500);
  for (let n = 0; n < lines; n++) {
    const y = H - 230 - (lines - 1 - n) * 46;
    ctx.fillStyle = 'rgba(255,255,255,0.78)';
    rr(ctx, x0, y - 13, n === lines - 1 ? maxW * 0.7 : maxW, 26, 13);
    ctx.fill();
  }
  const uy = H - 230 - (lines - 1) * 46 - 62;
  const isShorts = platform === 'shorts';
  text(ctx, isShorts ? '@channelname' : '@username', x0, uy, 36, 800);
  const bx = x0 + 300;
  ctx.fillStyle = isShorts ? '#fff' : 'rgba(255,255,255,0.22)';
  rr(ctx, bx, uy - 24, isShorts ? 190 : 140, 48, 24);
  ctx.fill();
  text(ctx, isShorts ? 'Subscribe' : 'Follow', bx + (isShorts ? 95 : 70), uy + 1, 26, 700, 'center', isShorts ? '#000' : '#fff');
  ctx.restore();
}

function drawGuides(ctx: CanvasRenderingContext2D, grid: boolean, cross: boolean) {
  ctx.save();
  ctx.strokeStyle = 'rgba(255,255,255,0.7)';
  ctx.lineWidth = 3;
  ctx.setLineDash([12, 12]);
  if (grid) {
    ctx.beginPath();
    for (let n = 1; n < 3; n++) {
      ctx.moveTo((W / 3) * n, 0); ctx.lineTo((W / 3) * n, H);
      ctx.moveTo(0, (H / 3) * n); ctx.lineTo(W, (H / 3) * n);
    }
    ctx.stroke();
  }
  if (cross) {
    ctx.setLineDash([]);
    ctx.strokeStyle = '#38bdf8';
    ctx.beginPath();
    ctx.moveTo(W / 2 - 60, H / 2); ctx.lineTo(W / 2 + 60, H / 2);
    ctx.moveTo(W / 2, H / 2 - 60); ctx.lineTo(W / 2, H / 2 + 60);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(W / 2, H / 2, 18, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}

/** Draws the overlay onto a 1080x1920 context. Untouched pixels stay transparent. */
export function drawOverlay(ctx: CanvasRenderingContext2D, o: OverlayOptions) {
  const i = getInsets(o.platform, o.expanded);
  if (o.style === 'danger' || o.style === 'both') drawDanger(ctx, i, o.labels);
  if (o.style === 'realistic' || o.style === 'both') drawRealistic(ctx, o.platform, i, o.expanded);
  if (o.grid || o.cross) drawGuides(ctx, o.grid, o.cross);
}

function outlined(ctx: CanvasRenderingContext2D, s: string, x: number, y: number, size: number) {
  ctx.font = `800 ${size}px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineWidth = 10;
  ctx.lineJoin = 'round';
  ctx.strokeStyle = 'rgba(0,0,0,0.85)';
  ctx.strokeText(s, x, y);
  ctx.fillStyle = '#fff';
  ctx.fillText(s, x, y);
}

/** Built-in demo frame: a mock vertical video with subtitle, subject and corner elements. */
export function drawDemoScene(ctx: CanvasRenderingContext2D) {
  const g = ctx.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, '#1e1b4b');
  g.addColorStop(0.55, '#4338ca');
  g.addColorStop(1, '#0c4a6e');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  const glow = ctx.createRadialGradient(780, 520, 40, 780, 520, 560);
  glow.addColorStop(0, 'rgba(251,191,36,0.55)');
  glow.addColorStop(1, 'rgba(251,191,36,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = '#14b8a6';
  rr(ctx, 330, 800, 420, 560, 190);
  ctx.fill();
  ctx.fillStyle = '#fcd9a8';
  ctx.beginPath();
  ctx.arc(540, 690, 125, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1f2937';
  ctx.beginPath();
  ctx.arc(495, 680, 11, 0, Math.PI * 2);
  ctx.arc(585, 680, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#1f2937';
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(540, 715, 45, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();

  outlined(ctx, 'HOOK TEXT GOES HERE', W / 2, 340, 64);
  outlined(ctx, 'Keep subtitles in the green box', W / 2, 1290, 52);

  ctx.fillStyle = 'rgba(255,255,255,0.9)';
  rr(ctx, 50, 50, 150, 70, 14);
  ctx.fill();
  text(ctx, 'LOGO', 125, 86, 30, 800, 'center', '#111');
  ctx.fillStyle = '#facc15';
  rr(ctx, 300, 1690, 480, 90, 45);
  ctx.fill();
  text(ctx, 'LINK IN BIO', W / 2, 1736, 38, 800, 'center', '#111');
}
