import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

/* llms.txt is the file an answer engine reads to learn what this site covers,
 * and it is hand-maintained while the pages it describes are generated. It has
 * drifted four times: families missing, articles missing, and a count sentence
 * still claiming thirty-five articles when there were sixty-four. A reader
 * cannot tell a page is absent, so nothing surfaces the gap.
 *
 * This fails the build instead. Same reasoning as insights-meta.mjs refusing a
 * note that belongs to no hub: a check that runs is worth more than a note in a
 * README saying remember to update the list. */

export function assertLlmsCoverage(root) {
  const llmsPath = join(root, 'public', 'llms.txt');
  if (!existsSync(llmsPath)) return;

  const llms = readFileSync(llmsPath, 'utf8');

  const articleDir = join(root, 'src', 'content', 'insights');
  const articles = existsSync(articleDir)
    ? readdirSync(articleDir).filter((f) => f.endsWith('.md')).map((f) => f.slice(0, -3))
    : [];

  const familySource = join(root, 'src', 'data', 'applicationFamilies.js');
  const families = existsSync(familySource)
    ? [...readFileSync(familySource, 'utf8').matchAll(/slug:\s*'([a-z0-9-]+)'/g)].map((m) => m[1])
    : [];

  const missingArticles = articles.filter((s) => !llms.includes(`/insights/${s}.html`));
  const missingFamilies = families.filter((s) => !llms.includes(`/applications/${s}.html`));

  if (missingArticles.length || missingFamilies.length) {
    const lines = ['llms.txt does not list every page it is supposed to cover.'];
    if (missingArticles.length) {
      lines.push(`  articles (${missingArticles.length}): ${missingArticles.join(', ')}`);
    }
    if (missingFamilies.length) {
      lines.push(`  families (${missingFamilies.length}): ${missingFamilies.join(', ')}`);
    }
    lines.push('Add them to public/llms.txt, or remove the page.');
    throw new Error(lines.join('\n'));
  }

  return { articles: articles.length, families: families.length };
}
