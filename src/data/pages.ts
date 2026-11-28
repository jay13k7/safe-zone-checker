import { PLATFORMS, getSafeArea, type PlatformId } from '@/config/platforms';

export interface Faq { q: string; a: string }

export interface PageContent {
  path: string;
  platform: PlatformId;
  title: string;
  description: string;
  h1: string;
  intro: string;
  tableIds: PlatformId[];
  faqs: Faq[];
}

const tt = PLATFORMS.tiktok;
const ig = PLATFORMS.reels;
const yt = PLATFORMS.shorts;
const un = PLATFORMS.universal;
const unSafe = getSafeArea('universal', true);

const overlayFaq: Faq = {
  q: 'How do I use the PNG overlay in my editor?',
  a: 'Import the PNG, place it on the track above your footage, and scale it to fill the 1080×1920 frame. Keep titles and subtitles inside the green dashed box, then hide or delete the overlay layer before you export.',
};

const privacyFaq: Faq = {
  q: 'Are my videos uploaded anywhere?',
  a: 'No. Previews use your browser’s local file handling and the PNG is drawn on a canvas on your device. Nothing is sent to a server, and the tool is free to use.',
};

export const PAGES: Record<'home' | 'tiktok' | 'reels' | 'shorts', PageContent> = {
  home: {
    path: '/',
    platform: 'universal',
    title: 'Short-Form Video Safe Zone Checker for TikTok, Reels & Shorts',
    description: 'Preview TikTok, Instagram Reels and YouTube Shorts safe zones on your own video, check a universal cross-platform safe area, and download a 1080×1920 transparent PNG overlay. Free and 100% in your browser.',
    h1: 'Short-Form Video Safe Zone Checker',
    intro: 'See exactly where TikTok, Instagram Reels and YouTube Shorts cover your video. Drop in a clip or use the demo, switch platforms, and export a transparent overlay for your editor.',
    tableIds: ['tiktok', 'reels', 'shorts', 'universal'],
    faqs: [
      { q: 'What is a safe zone in short-form video?', a: 'It is the part of a 1080×1920 vertical frame that stays clear of app interface elements such as the username, caption, action buttons and top navigation. Text and faces inside it stay visible.' },
      { q: 'What is the Universal Safe Zone?', a: `It combines the strictest margin from each platform: ${un.insets.top}px top, ${un.insets.bottom}px bottom, ${un.insets.right}px right and ${un.insets.left}px left. That leaves about ${unSafe.width}×${unSafe.height}px where captions work on TikTok, Reels and Shorts at once.` },
      privacyFaq,
      { q: 'What resolution should I design for?', a: 'Use 1080×1920 pixels (9:16). All margins on this site are measured on that frame, so they scale directly if you edit at a different 9:16 resolution.' },
      overlayFaq,
    ],
  },
  tiktok: {
    path: '/tiktok-safe-zone',
    platform: 'tiktok',
    title: 'TikTok Safe Zone Checker + 1080×1920 Overlay Template (2026)',
    description: 'Check the TikTok safe zone on your own video and download a free 1080×1920 transparent overlay template. See exact pixel margins for the top, bottom and right action rail.',
    h1: 'TikTok Safe Zone Checker',
    intro: 'Keep captions and key visuals clear of the TikTok username, description, music bar and action buttons. Preview the safe area on your clip and download an overlay template.',
    tableIds: ['tiktok', 'universal'],
    faqs: [
      { q: 'What is the TikTok safe zone?', a: `On a 1080×1920 frame, leave about ${tt.insets.top}px at the top, ${tt.insets.bottom}px at the bottom, ${tt.insets.right}px on the right and ${tt.insets.left}px on the left so interface elements do not cover your content.` },
      { q: 'Why is the bottom margin bigger with a long caption?', a: `An expanded description covers more of the frame. With three or more lines, plan for roughly ${tt.bottomExpanded}px at the bottom instead of ${tt.insets.bottom}px.` },
      { q: 'Do the margins change on different phones?', a: 'Slightly. Phones with other screen ratios can crop or letterbox the frame, so these numbers are a reference rather than a guarantee. Leave a small buffer beyond the lines.' },
      { q: 'Can I reuse the same overlay for Reels and Shorts?', a: 'Use the Universal Safe Zone if you post the same video everywhere. It applies the strictest margin from all three platforms.' },
      overlayFaq,
    ],
  },
  reels: {
    path: '/instagram-reels-safe-zone',
    platform: 'reels',
    title: 'Instagram Reels Safe Zone Checker & Safe Area Template',
    description: 'Preview the Instagram Reels safe area on your video and download a free 1080×1920 transparent overlay. Exact pixel margins for the header, caption and right-side buttons.',
    h1: 'Instagram Reels Safe Zone Checker',
    intro: 'Reels puts a taller header above your video and a caption block below it. Check your layout against both and export a safe area template for your editor.',
    tableIds: ['reels', 'universal'],
    faqs: [
      { q: 'What is the Instagram Reels safe zone?', a: `Use about ${ig.insets.top}px at the top, ${ig.insets.bottom}px at the bottom, ${ig.insets.right}px on the right and ${ig.insets.left}px on the left of a 1080×1920 frame.` },
      { q: 'Why is the Reels top margin larger than TikTok’s?', a: `The Reels header takes more vertical space, so this tool uses ${ig.insets.top}px at the top compared with ${tt.insets.top}px for TikTok.` },
      { q: 'How much space does an expanded caption need?', a: `Plan for about ${ig.bottomExpanded}px at the bottom when the caption runs to three or more lines.` },
      { q: 'Can Reels be cropped elsewhere in Instagram?', a: 'Yes. Instagram can show Reels cropped in the profile grid and other surfaces, so keep your main subject near the vertical center as well as inside the safe area.' },
      overlayFaq,
    ],
  },
  shorts: {
    path: '/youtube-shorts-safe-zone',
    platform: 'shorts',
    title: 'YouTube Shorts Safe Zone Checker & Overlay Preview',
    description: 'Preview the YouTube Shorts safe zone on your video and download a free 1080×1920 transparent overlay. Check channel name, title and button areas before you upload.',
    h1: 'YouTube Shorts Safe Zone Checker',
    intro: 'Shorts shows the channel name, Subscribe button and title near the bottom edge. Preview where they land on your video and export an overlay for your editor.',
    tableIds: ['shorts', 'universal'],
    faqs: [
      { q: 'What is the YouTube Shorts safe zone?', a: `Keep important content about ${yt.insets.top}px from the top, ${yt.insets.bottom}px from the bottom, ${yt.insets.right}px from the right and ${yt.insets.left}px from the left on a 1080×1920 frame.` },
      { q: 'What covers the bottom of a Short?', a: 'The channel name, Subscribe button, title and description sit at the bottom, with the app navigation below them.' },
      { q: 'What if my Short has a long title?', a: `Titles can wrap onto more lines. This tool uses ${yt.bottomExpanded}px as a cautious bottom margin for that case. That number is our own estimate, so adjust it in the config if you prefer.` },
      { q: 'Should I use the Universal Safe Zone for cross-posting?', a: `Yes. Its ${un.insets.top}px top and ${un.insets.bottom}px bottom margins are stricter than the Shorts-only values, so captions stay visible everywhere.` },
      privacyFaq,
    ],
  },
};

export const NAV = [
  { href: '/', label: 'Universal' },
  { href: '/tiktok-safe-zone', label: 'TikTok' },
  { href: '/instagram-reels-safe-zone', label: 'Reels' },
  { href: '/youtube-shorts-safe-zone', label: 'Shorts' },
];
