// Run with Node after the production build. Uses only generated files.
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = ['.vercel/output/static', 'dist'].find(dir => existsSync(join(dir, 'index.html')));
assert(root, 'Run pnpm build first.');
const read = file => readFileSync(join(root, file), 'utf8');
const origin = 'https://www.umai-tech.com';
const urls = [...read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(match => new URL(match[1]));
const routes = new Set(urls.map(url => url.pathname));
assert.equal(routes.size, urls.length, 'Duplicate sitemap entry');
assert(read('robots.txt').includes('Sitemap: ' + origin + '/sitemap.xml'));

const posts = urls.filter(url => url.pathname.startsWith('/blog/'));
const archive = read('blog/index.html');
assert(posts.length > 0);
assert(!archive.includes('/api/views') && !archive.includes('views-count'), 'Archive must not count article visits');
assert(archive.includes('id="topic"') && archive.includes('id="searchInput"'));
const home = read('index.html');
assert(home.includes('All ' + posts.length + ' articles'));
assert(home.includes('うまい') && home.includes('href="/products"'));

// Each public source has a matching star link, including repositories with zero stars.
const projects = read('projects/index.html');
const repos = [...projects.matchAll(/href="(https:\/\/github\.com\/[\w.-]+\/[\w.-]+)"/g)].map(m => m[1]);
assert(repos.length > 0);
for (const repo of repos) assert(projects.includes(`href="${repo}/stargazers"`), repo);
for (const page of [home, projects]) {
  assert(!page.includes('api.github.com'), 'Fetch GitHub counts only at build time');
  const stars = [...page.matchAll(/href="(https:\/\/github\.com\/[^"]+)\/stargazers"/g)];
  assert(stars.length > 0 && stars.every(([, repo]) => repos.includes(repo)));
}

for (const url of urls) {
  const path = url.pathname;
  const page = read(join(path, 'index.html'));
  assert.equal(url.origin, origin);
  assert(page.includes('<link rel="canonical" href="' + url.href + '"'), path);
  const schema = JSON.parse(page.match(/<script type="application\/ld\+json"[^>]*>(.*?)<\/script>/s)[1]);
  assert.equal(schema.url, url.href);
  assert.equal(schema.author.name, 'Marcus Elwin');
  if (path.startsWith('/blog/')) {
    assert.equal(schema['@type'], 'BlogPosting');
    assert(archive.includes('href="' + path + '"'), 'Missing article link ' + path);
    assert(page.includes('class="views-count"'), path);
  }
  for (const [, file] of page.matchAll(/<(?:img|link)\b[^>]*?\b(?:src|href)="(\/(?:images\/[^"?]+|_astro\/[^"?]+\.woff2))"/g)) {
    assert(existsSync(join(root, file)), 'Missing ' + file + ' on ' + path);
  }
  if (['/', '/blog', '/projects', '/about'].includes(path)) {
    for (const [, href] of page.matchAll(/<a\b[^>]*?href="(\/[^"]*)"/g)) {
      assert(routes.has(new URL(href, origin).pathname), 'Unknown link ' + href + ' on ' + path);
    }
    assert(!page.includes('fonts.googleapis.com'), 'Remote font stylesheet on ' + path);
  }
}

const legacy = read('blog/unpopular-opinion-hard-good-ds/index.html');
const images = [...legacy.matchAll(/<img\b[^>]+pic_issue_[^>]+>/g)];
assert.equal(images.length, 7);
assert(images.every(([tag]) => tag.includes('loading="lazy"') && tag.includes('width="1024"') && tag.includes('height="1024"')));
const contact = read('contact/index.html');
assert(contact.includes('id="form-feedback"') && contact.includes('mailto:marcus@umai-tech.com'));
console.log('Verified', routes.size, 'canonical pages and', posts.length, 'article links. Image, archive and contact checks passed.');
