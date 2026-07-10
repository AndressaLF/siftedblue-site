/** Shared markdown parsing for sync-from-reia.mjs */

export function extractTitle(markdown) {
  const h1 = markdown.match(/^#\s+(.+)$/m);
  if (h1) return h1[1].trim();
  const fm = markdown.match(/^---[\s\S]*?title:\s*["']?(.+?)["']?\s*$/m);
  if (fm) return fm[1].trim();
  return null;
}

export function stripDisclosure(markdown) {
  return markdown
    .replace(/^>\s*\*\*Affiliate Disclosure[\s\S]*?\n\n/im, '')
    .replace(/\*\*FTC Disclosure:?\*\*[^\n]+\n+/gi, '')
    .replace(/^Affiliate Disclosure:[^\n]+\n+/gim, '');
}

export function extractProblemSection(markdown) {
  const match = markdown.match(/^#{2,3}\s*The problem\s*\n+([\s\S]*?)(?=\n#{2,3}\s|\n---\s*$|$)/im);
  return match ? match[1].trim() : null;
}

export function cleanInlineMarkdown(text) {
  return text
    .replace(/\*\*\[.*?\]\(.*?\)\*\*/g, '')
    .replace(/\[.*?\]\(.*?\)/g, '')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/[#*_>`]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function extractExcerpt(markdown, maxWords = 80) {
  const problem = extractProblemSection(markdown);
  const source = problem ?? stripDisclosure(markdown);
  const body = source
    .replace(/^---[\s\S]*?---\n?/, '')
    .replace(/^#+\s+.+\n+/m, '')
    .replace(/^#{2,3}\s+.+\n/gm, '')
    .trim();

  const clean = cleanInlineMarkdown(body);
  const words = clean.split(/\s+/).filter(Boolean);
  if (words.length <= maxWords) return words.join(' ');
  return words.slice(0, maxWords).join(' ') + '…';
}

export function parseProsCons(markdown) {
  const pros = [];
  const cons = [];
  let verdict = '';

  const prosMatch = markdown.match(/^#{2,3}\s*Pros\s*\n([\s\S]*?)(?=\n#{2,3}\s*Cons\b)/im);
  const consMatch = markdown.match(
    /^#{2,3}\s*Cons\s*\n([\s\S]*?)(?=\n#{2,3}\s*(?:Verdict|Key Takeaway|Bottom Line)\b)/im
  );
  const verdictMatch = markdown.match(
    /^#{2,3}\s*(?:Verdict|Key Takeaway|Bottom Line)\s*\n([\s\S]*?)(?=\n---\s*|\s*$)/im
  );

  const parseList = (block) =>
    (block ?? '')
      .split('\n')
      .map((line) => line.replace(/^[-*]\s*/, '').trim())
      .filter(Boolean);

  if (prosMatch) pros.push(...parseList(prosMatch[1]));
  if (consMatch) cons.push(...parseList(consMatch[1]));
  if (verdictMatch) verdict = cleanInlineMarkdown(verdictMatch[1]);

  return { pros, cons, verdict };
}
