import { QualityHotspot } from '@/types';

export const QUALITY_HOTSPOTS: QualityHotspot[] = [
  {
    id: 'spot-weave',
    title: 'High-Density Fabric Weave',
    shortDesc: 'Natural breathability & rich texture',
    fullDesc:
      'We curate long-staple cottons, pure Chanderi silks, and natural flax linens with balanced warp-and-weft counts that ensure structural drape, zero transparency, and breathability suited for hot, humid weather.',
    xPercent: 24,
    yPercent: 32,
    iconName: 'Layers',
  },
  {
    id: 'spot-embroidery',
    title: 'Reinforced Needlework & Zari',
    shortDesc: 'Clean reverse finish with zero skin scratch',
    fullDesc:
      'Our festive embroidery and zari work feature tight lock-stitching with smooth inner mulmul facings, ensuring intricate motifs without the rough scratchiness often found in mass-market ethnic wear.',
    xPercent: 62,
    yPercent: 28,
    iconName: 'Sparkles',
  },
  {
    id: 'spot-seams',
    title: 'Double-Locked French Seams',
    shortDesc: 'High tensile strength at all stress points',
    fullDesc:
      'Critical armhole, crotch, and side seams are reinforced with clean overlock stitching to withstand daily wear, active movement, and repeated laundering without fraying.',
    xPercent: 42,
    yPercent: 68,
    iconName: 'Scissors',
  },
  {
    id: 'spot-fasteners',
    title: 'Fine Hardware & Mother-of-Pearl Fasteners',
    shortDesc: 'Durable fastenings with cross-shank stitching',
    fullDesc:
      'Premium metal crest buttons, smooth concealed YKK zippers, and heat-resistant natural buttons anchored with cross-shank thread to prevent loose or missing buttons over time.',
    xPercent: 78,
    yPercent: 55,
    iconName: 'ShieldCheck',
  },
];
