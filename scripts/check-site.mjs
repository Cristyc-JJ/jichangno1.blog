import fs from 'node:fs';
import path from 'node:path';

const DOCS_DIR = path.resolve('docs');

function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '.vitepress' || entry.name === 'public' || entry.name === 'data') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (entry.name.endsWith('.md')) out.push(full);
  }
  return out;
}

function countEffectiveCjkChars(md) {
  // Strip frontmatter
  let text = md.replace(/^---[\s\S]*?---\s*/, '');
  // Strip code blocks
  text = text.replace(/```[\s\S]*?```/g, '');
  // Strip inline code
  text = text.replace(/`[^`]*`/g, '');
  // Strip HTML tags & <style> / <script>
  text = text.replace(/<style[\s\S]*?<\/style>/gi, '');
  text = text.replace(/<script[\s\S]*?<\/script>/gi, '');
  text = text.replace(/<[^>]+>/g, '');
  // Strip Markdown headings
  text = text.replace(/^#{1,6}\s+.*$/gm, '');
  // Strip Markdown link URLs keeping anchor text
  text = text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
  // Count CJK characters + digits/punctuation? User asked for "有效中文字符"
  const cjk = text.match(/[\u4e00-\u9fff]/g) || [];
  return cjk.length;
}

const files = walk(DOCS_DIR);
const report = files.map((f) => {
  const rel = path.relative(DOCS_DIR, f).replace(/\\/g, '/');
  const raw = fs.readFileSync(f, 'utf8');
  return { file: rel, cjkChars: countEffectiveCjkChars(raw) };
});

report.sort((a, b) => a.cjkChars - b.cjkChars);
console.log(JSON.stringify(report, null, 2));
