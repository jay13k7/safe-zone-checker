/**
 * Single source of truth for every safe-zone number on the site.
 * All values are pixels on a 1080x1920 (9:16) reference frame.
 * Edit here and the preview, PNG export, tables and FAQs all update.
 */
export const CANVAS_WIDTH = 1080;
export const CANVAS_HEIGHT = 1920;

export type PlatformId = 'tiktok' | 'reels' | 'shorts' | 'universal';

export interface Insets {
  top: number;
  bottom: number;
  right: number;
  left: number;
}

export interface PlatformConfig {
  id: PlatformId;
  name: string;
  insets: Insets;
  /** Bottom inset when the caption is expanded to 3+ lines */
  bottomExpanded: number;
  note: string;
}

export const PLATFORMS: Record<PlatformId, PlatformConfig> = {
  tiktok: {
    id: 'tiktok',
    name: 'TikTok',
    insets: { top: 150, bottom: 420, right: 150, left: 40 },
    bottomExpanded: 540,
    note: 'Right action rail is 150px wide; expanded captions push the bottom zone to 540px.',
  },
  reels: {
    id: 'reels',
    name: 'Instagram Reels',
    insets: { top: 210, bottom: 420, right: 140, left: 40 },
    bottomExpanded: 540,
    note: 'The Reels header sits taller than TikTok, so the top margin is larger.',
  },
  shorts: {
    id: 'shorts',
    name: 'YouTube Shorts',
    insets: { top: 160, bottom: 380, right: 150, left: 40 },
    // Not specified in the brief: 480 is an assumption for long titles/descriptions. Adjust freely.
    bottomExpanded: 480,
    note: 'Channel name, Subscribe button and title wrap at the bottom.',
  },
  universal: {
    id: 'universal',
    name: 'Universal Safe Zone',
    insets: { top: 220, bottom: 540, right: 160, left: 60 },
    bottomExpanded: 540,
    note: 'The strictest margin from each platform combined. Safe on all three.',
  },
};

export const PLATFORM_ORDER: PlatformId[] = ['tiktok', 'reels', 'shorts', 'universal'];

export function getInsets(id: PlatformId, expanded: boolean): Insets {
  const p = PLATFORMS[id];
  return { ...p.insets, bottom: expanded ? p.bottomExpanded : p.insets.bottom };
}

export function getSafeArea(id: PlatformId, expanded: boolean) {
  const i = getInsets(id, expanded);
  return { width: CANVAS_WIDTH - i.left - i.right, height: CANVAS_HEIGHT - i.top - i.bottom };
}
