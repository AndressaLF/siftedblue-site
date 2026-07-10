import siteConfig from '../../site.config.json';
import manifestData from '../data/content_manifest.json';

export type Category = 'blueprints' | 'the-verdict' | 'signals' | 'lab-notes';

export interface ManifestItem {
  slug: string;
  category: Category;
  opportunity_id: string | null;
  title: string;
  platform: 'digistore24' | 'clickbank' | 'manual' | null;
  keyword: string | null;
  product_name: string | null;
  affiliate_url: string | null;
  medium_url: string | null;
  epc: number | null;
  opportunity_score: number | null;
  excerpt: string;
  source_md: string;
  published_on_medium: boolean;
  pros?: string[];
  cons?: string[];
  verdict?: string;
}

export interface ContentManifest {
  generated_at: string;
  site: string;
  items: ManifestItem[];
}

export const CATEGORIES: { slug: Category; label: string; description: string }[] = [
  {
    slug: 'blueprints',
    label: 'Blueprints',
    description:
      'Definitive buying guides and Best lists—structured under clear data matrices (price, refund, use case, persona).',
  },
  {
    slug: 'the-verdict',
    label: 'The Verdict',
    description:
      'Exhaustive individual reviews and head-to-head stress tests comparing two or more competitors.',
  },
  {
    slug: 'signals',
    label: 'Signals',
    description:
      'Macro trends, emerging business models, and discoveries before they hit the mainstream.',
  },
  {
    slug: 'lab-notes',
    label: 'Lab Notes',
    description:
      'Transparency on how we test, score, and update our rubric—methodology and behind-the-scenes notes.',
  },
];

export const config = siteConfig;
export const manifest = manifestData as ContentManifest;

export function getCategoryMeta(slug: Category) {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function getItemsByCategory(category: Category): ManifestItem[] {
  return manifest.items.filter((item) => item.category === category);
}

export function getItem(category: Category, slug: string): ManifestItem | undefined {
  return manifest.items.find((item) => item.category === category && item.slug === slug);
}

export function extractExcerpt(markdown: string, maxWords = 150): string {
  const body = markdown
    .replace(/^---[\s\S]*?---\n?/, '')
    .replace(/^#+\s+.+\n/, '')
    .replace(/\*\*FTC Disclosure[\s\S]*?(?=\n\n)/i, '')
    .replace(/\[.*?\]\(.*?\)/g, '')
    .replace(/[#*_>`]/g, '')
    .trim();
  const words = body.split(/\s+/).filter(Boolean);
  if (words.length <= maxWords) return words.join(' ');
  return words.slice(0, maxWords).join(' ') + '…';
}

export function parseProsCons(markdown: string): { pros: string[]; cons: string[]; verdict: string } {
  const pros: string[] = [];
  const cons: string[] = [];
  let verdict = '';

  const prosMatch = markdown.match(/##\s*Pros\s*\n([\s\S]*?)(?=\n##|\n$)/i);
  const consMatch = markdown.match(/##\s*Cons\s*\n([\s\S]*?)(?=\n##|\n$)/i);
  const verdictMatch = markdown.match(/##\s*(?:Verdict|Key Takeaway|Bottom Line)\s*\n([\s\S]*?)(?=\n##|\n$)/i);

  const parseList = (block: string | undefined) =>
    (block ?? '')
      .split('\n')
      .map((line) => line.replace(/^[-*]\s*/, '').trim())
      .filter(Boolean);

  if (prosMatch) pros.push(...parseList(prosMatch[1]));
  if (consMatch) cons.push(...parseList(consMatch[1]));
  if (verdictMatch) verdict = verdictMatch[1].trim().replace(/\n+/g, ' ');

  return { pros, cons, verdict };
}

export function stripFrontmatter(markdown: string): string {
  return markdown.replace(/^---[\s\S]*?---\n?/, '').trim();
}
