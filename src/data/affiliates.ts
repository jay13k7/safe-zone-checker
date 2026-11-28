export interface AffiliateTool {
  name: string;
  category: string;
  description: string;
  /** Replace with your affiliate link */
  url: string;
}

export const AFFILIATE_TOOLS: AffiliateTool[] = [
  { name: 'CapCut', category: 'Video editor', description: 'Fast vertical editing with templates and auto-captions.', url: 'https://www.capcut.com' },
  { name: 'Epidemic Sound', category: 'Royalty-free music', description: 'Licensed tracks and sound effects for social video.', url: 'https://www.epidemicsound.com' },
  { name: 'Artlist', category: 'Royalty-free music', description: 'Music and stock footage under one license.', url: 'https://artlist.io' },
  { name: 'OpusClip', category: 'Repurposing', description: 'Turn long videos into short clips automatically.', url: 'https://www.opus.pro' },
];
