import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const VALID_CATEGORIES = new Set(['blueprints', 'the-verdict', 'signals', 'lab-notes']);

function loadSiteConfig() {
  const configPath = path.join(ROOT, 'site.config.json');
  return JSON.parse(fs.readFileSync(configPath, 'utf-8'));
}

function loadEnvOverrides() {
  const envPath = path.join(ROOT, '.env');
  const overrides = {};
  if (!fs.existsSync(envPath)) return overrides;
  for (const line of fs.readFileSync(envPath, 'utf-8').split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const [key, ...rest] = trimmed.split('=');
    overrides[key.trim()] = rest.join('=').trim();
  }
  return overrides;
}

function extractTitle(markdown) {
  const h1 = markdown.match(/^#\s+(.+)$/m);
  if (h1) return h1[1].trim();
  const fm = markdown.match(/^---[\s\S]*?title:\s*["']?(.+?)["']?\s*$/m);
  if (fm) return fm[1].trim();
  return null;
}

function extractExcerpt(markdown, maxWords = 150) {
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

function parseProsCons(markdown) {
  const pros = [];
  const cons = [];
  let verdict = '';

  const prosMatch = markdown.match(/##\s*Pros\s*\n([\s\S]*?)(?=\n##|\n$)/i);
  const consMatch = markdown.match(/##\s*Cons\s*\n([\s\S]*?)(?=\n##|\n$)/i);
  const verdictMatch = markdown.match(/##\s*(?:Verdict|Key Takeaway|Bottom Line)\s*\n([\s\S]*?)(?=\n##|\n$)/i);

  const parseList = (block) =>
    (block ?? '')
      .split('\n')
      .map((line) => line.replace(/^[-*]\s*/, '').trim())
      .filter(Boolean);

  if (prosMatch) pros.push(...parseList(prosMatch[1]));
  if (consMatch) cons.push(...parseList(consMatch[1]));
  if (verdictMatch) verdict = verdictMatch[1].trim().replace(/\n+/g, ' ');

  return { pros, cons, verdict };
}

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function copyFile(src, dest) {
  ensureDir(path.dirname(dest));
  fs.copyFileSync(src, dest);
}

function readExport(exportsDir, opportunityId) {
  if (!opportunityId) return null;
  const exportPath = path.join(exportsDir, `${opportunityId}.json`);
  if (!fs.existsSync(exportPath)) return null;
  try {
    return JSON.parse(fs.readFileSync(exportPath, 'utf-8'));
  } catch {
    return null;
  }
}

function collectExistingManualItems() {
  const items = [];
  for (const category of VALID_CATEGORIES) {
    const dir = path.join(ROOT, 'src', 'content', category);
    if (!fs.existsSync(dir)) continue;
    for (const file of fs.readdirSync(dir)) {
      if (!file.endsWith('.md')) continue;
      const slug = file.replace(/\.md$/, '');
      const metaPath = path.join(dir, `${slug}.meta.json`);
      const mdPath = path.join(dir, file);
      const markdown = fs.readFileSync(mdPath, 'utf-8');
      const fmCategory = markdown.match(/^category:\s*(\S+)/m);
      const itemCategory = fmCategory?.[1] ?? category;
      if (!VALID_CATEGORIES.has(itemCategory)) continue;

      let meta = {};
      if (fs.existsSync(metaPath)) {
        try {
          meta = JSON.parse(fs.readFileSync(metaPath, 'utf-8'));
        } catch {
          console.warn(`[sync] Invalid manual meta: ${metaPath}`);
        }
      }

      const title = extractTitle(markdown) ?? slug;
      const { pros, cons, verdict } = parseProsCons(markdown);
      const mediumUrl = meta.medium_url ?? null;
      items.push({
        slug,
        category: itemCategory,
        opportunity_id: meta.opportunity_id ?? null,
        title,
        platform: meta.platform ?? 'manual',
        keyword: null,
        product_name: null,
        affiliate_url: meta.affiliate_url ?? null,
        medium_url: mediumUrl,
        epc: null,
        opportunity_score: null,
        excerpt: extractExcerpt(markdown),
        source_md: `src/content/${itemCategory}/${slug}.md`,
        published_on_medium: Boolean(mediumUrl),
        pros,
        cons,
        verdict,
      });
    }
  }
  return items;
}

function main() {
  const siteConfig = loadSiteConfig();
  const env = loadEnvOverrides();
  const contentDir = env.REIA_CONTENT_DIR ?? siteConfig.reia?.content_dir;
  const exportsDir = env.REIA_EXPORTS_DIR ?? siteConfig.reia?.exports_dir;
  const defaultCategory = siteConfig.default_category ?? 'the-verdict';

  const syncedSlugs = new Set();
  const items = [];

  if (contentDir && fs.existsSync(contentDir)) {
    const metaFiles = fs.readdirSync(contentDir).filter((f) => f.endsWith('.meta.json'));

    for (const metaFile of metaFiles) {
      const slug = metaFile.replace(/\.meta\.json$/, '');
      const metaPath = path.join(contentDir, metaFile);
      const mdPath = path.join(contentDir, `${slug}.md`);

      if (!fs.existsSync(mdPath)) {
        console.warn(`[sync] Skipping ${slug}: missing .md`);
        continue;
      }

      let meta;
      try {
        meta = JSON.parse(fs.readFileSync(metaPath, 'utf-8'));
      } catch (err) {
        console.warn(`[sync] Skipping ${slug}: invalid meta.json`);
        continue;
      }

      const category = meta.category && VALID_CATEGORIES.has(meta.category) ? meta.category : defaultCategory;
      const destDir = path.join(ROOT, 'src', 'content', category);
      const destMd = path.join(destDir, `${slug}.md`);
      const destMeta = path.join(destDir, `${slug}.meta.json`);

      copyFile(mdPath, destMd);
      copyFile(metaPath, destMeta);
      syncedSlugs.add(`${category}/${slug}`);

      const markdown = fs.readFileSync(mdPath, 'utf-8');
      const exportData = readExport(exportsDir, meta.opportunity_id);
      const { pros, cons, verdict } = parseProsCons(markdown);

      items.push({
        slug,
        category,
        opportunity_id: meta.opportunity_id ?? null,
        title: extractTitle(markdown) ?? exportData?.product_name ?? slug,
        platform: meta.platform ?? null,
        keyword: exportData?.keyword ?? null,
        product_name: exportData?.product_name ?? null,
        affiliate_url: meta.affiliate_url ?? null,
        medium_url: meta.medium_url ?? null,
        epc: exportData?.epc ?? null,
        opportunity_score: exportData?.score ?? exportData?.opportunity_score ?? null,
        excerpt: extractExcerpt(markdown),
        source_md: `src/content/${category}/${slug}.md`,
        published_on_medium: Boolean(meta.medium_url),
        pros,
        cons,
        verdict,
      });
    }

    console.log(`[sync] Processed ${metaFiles.length} RE-IA meta file(s) from ${contentDir}`);
  } else {
    console.log(`[sync] RE-IA content dir not found or not set: ${contentDir ?? '(empty)'}`);
  }

  const manualItems = collectExistingManualItems().filter(
    (item) => !syncedSlugs.has(`${item.category}/${item.slug}`)
  );
  items.push(...manualItems);

  items.sort((a, b) => a.title.localeCompare(b.title));

  const manifest = {
    generated_at: new Date().toISOString(),
    site: siteConfig.site_name ?? 'SiftedBlue',
    items,
  };

  const manifestPath = path.join(ROOT, 'src', 'data', 'content_manifest.json');
  ensureDir(path.dirname(manifestPath));
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n');
  console.log(`[sync] Wrote ${items.length} item(s) to content_manifest.json`);
}

main();
