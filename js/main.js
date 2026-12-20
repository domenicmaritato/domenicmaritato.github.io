'use strict';

const published = new Set([...featured, ...projects, ...earlier].map(p => p.repo.toLowerCase()));
const el = (tag, cls, content) => { const node = document.createElement(tag); if (cls) node.className = cls; if (content != null) node.textContent = content; return node; };
function urlOk(value) { try { const u = new URL(value); return u.protocol === 'https:' ? u.href : null } catch { return null } }
function link(label, url, cls = '') { const a = el('a', cls, label); a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer'; return a; }
function tags(values) { const box = el('div', 'stack'); (values || []).forEach(t => box.append(el('span', 'tag', t))); return box; }
function makePreview(p) {
  const box = el('div', 'preview');
  const fallback = el('div', 'fallback'); fallback.append(el('span', 'play-icon', '▶'), el('strong', null, p.title + ' demo'), link('Watch on GitHub ↗', p.demoPage || root + p.repo));
  if (p.video) {
    const video = el('video'); video.controls = true; video.playsInline = true; video.preload = 'metadata'; if (p.poster) video.poster = p.poster; video.setAttribute('aria-label', p.title + ' video demo');
    // Prefer the bundled recording. Use the stable public attachment as a fallback.
    let attempts = [p.localVideo, urlOk(p.video)].filter(Boolean); let index = 0;
    video.addEventListener('error', () => { index++; if (index < attempts.length) { video.src = attempts[index]; video.load(); } else { box.classList.add('broken'); } });
    video.src = attempts[0]; box.append(video, fallback);
  } else if (p.image) { const img = el('img'); img.alt = p.title + ' project screenshot'; img.loading = 'lazy'; img.src = p.image; img.addEventListener('error', () => { box.remove(); }); box.append(img); }
  return box;
}
function makeCard(p) {
  const card = el('article', 'card'); if (p.video || p.image) card.append(makePreview(p));
  const body = el('div', 'card-body'); if (p.category) body.append(el('div', 'category', p.category));
  const h = el('h3'); h.append(link(p.title, root + p.repo)); body.append(h, el('p', null, p.description), tags(p.tags));
  const footer = el('div', 'card-footer'); footer.append(link('View repository ↗', root + p.repo));
  if (p.demoPage) footer.append(link('Watch on GitHub ↗', p.demoPage));
  if (p.release) footer.append(link('Project download ↗', p.release));
  if (p.homepage) footer.append(link('Live site ↗', p.homepage));
  body.append(footer); card.append(body); return card;
}
function makeSmall(p) { const card = el('article', 'small-card'); const body = el('div'); const title = el('h3'); title.append(link(p.title, root + p.repo)); body.append(title, el('p', null, p.description), tags(p.tags)); card.append(body, link('View repository ↗', root + p.repo, 'link')); return card; }
function render() { featured.forEach(p => document.querySelector('#featured').append(makeCard(p))); projects.forEach(p => document.querySelector('#projects-grid').append(makeCard(p))); earlier.forEach(p => document.querySelector('#earlier').append(makeSmall(p))); document.querySelector('#year').textContent = new Date().getFullYear(); }
render();
// Automatically add new public, original repositories, without making the curated cards dependent on the API.
// Optional: find a demo attachment under a README demo heading, or an explicitly named screenshot/video.
function findMedia(readme, repo) {
  const base = `https://raw.githubusercontent.com/${USER}/${encodeURIComponent(repo.name)}/${encodeURIComponent(repo.default_branch)}/`;
  const result = {}; const demo = readme.match(/^#{1,6}\s+[^\n]*(?:demo|gameplay|recording)[^\n]*\n([\s\S]*?)(?=^#{1,6}\s|$(?![\s\S]))/im);
  if (demo) { const attachment = demo[1].match(/https:\/\/github\.com\/user-attachments\/assets\/[0-9a-f-]{36}/i); if (attachment) { result.video = attachment[0]; result.demoPage = root + repo.name; } }
  const source = readme.match(/(?:\(|\bsrc=["'])([^\s"'()]+\.(?:mp4|webm))(?:\)|["'])/i);
  const screenshot = readme.match(/!\[[^\]]*(?:screenshot|preview|demo)[^\]]*\]\(([^\s)]+\.(?:png|jpe?g|webp|gif))\)/i);
  function resolve(path) { try { const u = new URL(path, base); return u.protocol === 'https:' && u.hostname === 'raw.githubusercontent.com' ? u.href : null } catch { return null } }
  if (!result.video && source) { const video = resolve(source[1]); if (video) { result.video = video; result.demoPage = root + repo.name; } }
  if (!result.video && screenshot) result.image = resolve(screenshot[1]); return result;
}
function displayName(name) { return name.replace(/[-_]+/g, ' ').replace(/([a-z])([A-Z])/g, '$1 $2').replace(/^./, s => s.toUpperCase()); }
async function discover() {
  const status = document.querySelector('#sync-status');
  try {
    let rows = []; for (let page = 1; ; page++) { const r = await fetch(`https://api.github.com/users/${USER}/repos?per_page=100&page=${page}&sort=updated`, { signal: AbortSignal.timeout(12000) }); if (!r.ok) throw new Error('GitHub API ' + r.status); const data = await r.json(); if (!Array.isArray(data)) throw new Error('Unexpected GitHub response'); rows.push(...data); if (data.length < 100) break; }
    const extra = rows.filter(r => !r.fork && !excluded.has(r.name.toLowerCase()) && !published.has(r.name.toLowerCase()));
    if (!extra.length) return;
    const section = document.querySelector('#new-section'); const grid = document.querySelector('#new-grid'); section.classList.remove('hidden');
    const entries = extra.map(repo => ({ repo: repo.name, title: displayName(repo.name), category: 'Repository', description: repo.description || 'Explore the source and project details on GitHub.', tags: [repo.language].filter(Boolean), homepage: urlOk(repo.homepage), raw: repo }));
    entries.forEach(p => grid.append(makeCard(p)));
    // Extra READMEs are used only to discover explicitly named media, not to copy personal data or long text.
    await Promise.all(entries.map(async (p, i) => { try { const r = await fetch(`https://raw.githubusercontent.com/${USER}/${encodeURIComponent(p.raw.name)}/${encodeURIComponent(p.raw.default_branch)}/README.md`, { signal: AbortSignal.timeout(8000) }); if (!r.ok) return; const media = findMedia(await r.text(), p.raw); if (media.video || media.image) { Object.assign(p, media); grid.children[i].replaceWith(makeCard(p)); } } catch { } }));
  } catch { status.textContent = 'New repositories could not be checked right now. The featured and curated projects remain available.'; }
}
discover();
