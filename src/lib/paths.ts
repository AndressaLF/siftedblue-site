import fs from 'node:fs';
import path from 'node:path';
import type { Category } from './content';

export function getArticlePaths() {
  const manifest = JSON.parse(
    fs.readFileSync(path.join(process.cwd(), 'src/data/content_manifest.json'), 'utf-8')
  );
  return manifest.items.map((item: { category: Category; slug: string }) => ({
    params: { slug: item.slug },
    props: { category: item.category, slug: item.slug },
  }));
}
