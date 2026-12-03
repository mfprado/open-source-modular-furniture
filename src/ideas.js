// Ideas board: pieces that are not in the configurator yet. A card records the idea as it
// was proposed, nothing more: parts, sizes and assembly are worked out later, when someone
// designs it. Each idea keeps an open GitHub issue where people collaborate on it, and the
// card lists who has joined in. Adding one: see .agents/skills/add-idea/SKILL.md.

const REPO = 'mfprado/open-source-modular-furniture';

export const IDEAS = [
  {
    title: 'Brick stool',
    points: [
      'A stool or bench made of London classic red bricks joined with clamps.',
      'Inspired by glass clamps.',
    ],
    issue: 4,
    // traced from the proposer's render: a long bench of red bricks with pale panels on top, on a dark aluminium frame
    sketch: `<svg viewBox="0 0 200 240" role="img" aria-label="Sketch: long low bench, a block of red bricks with eight pale recessed panels on top, sitting on a dark aluminium frame with four legs and low rails, joined with clamps">
      <g transform="translate(0 20)">
      <g stroke="#5b6168" stroke-width="4" stroke-linecap="round"><line x1="44" y1="108" x2="44" y2="186"/><line x1="194" y1="108" x2="194" y2="186"/><line x1="44" y1="156" x2="194" y2="156"/><line x1="20" y1="170" x2="44" y2="156"/><line x1="170" y1="170" x2="194" y2="156"/></g>
      <polygon points="18,92 172,92 196,78 42,78" fill="#cf6a50" stroke="#7d3524"/>
      <g fill="#e8c9b5"><polygon points="25,89 41,89 54,81 39,81"/><polygon points="44,89 60,89 73,81 58,81"/><polygon points="64,89 79,89 93,81 77,81"/><polygon points="83,89 98,89 112,81 96,81"/><polygon points="102,89 118,89 131,81 116,81"/><polygon points="121,89 137,89 150,81 135,81"/><polygon points="141,89 156,89 170,81 154,81"/><polygon points="160,89 175,89 189,81 173,81"/></g>
      <polygon points="172,92 196,78 196,106 172,120" fill="#96412e" stroke="#7d3524"/>
      <rect x="18" y="92" width="154" height="28" fill="#b5533c" stroke="#7d3524"/>
      <line x1="18" y1="106" x2="172" y2="106" stroke="#7d3524"/>
      <g stroke="#5b6168" stroke-width="4" stroke-linecap="round"><line x1="20" y1="122" x2="170" y2="122"/><line x1="170" y1="122" x2="194" y2="108"/><line x1="20" y1="122" x2="20" y2="200"/><line x1="170" y1="122" x2="170" y2="200"/><line x1="20" y1="170" x2="170" y2="170"/></g>
      <g fill="#8a8f94"><ellipse cx="20" cy="201" rx="5" ry="2"/><ellipse cx="170" cy="201" rx="5" ry="2"/><ellipse cx="44" cy="187" rx="5" ry="2"/><ellipse cx="194" cy="187" rx="5" ry="2"/></g>
      </g>
    </svg>`,
  },
  {
    title: 'Glass-top desk',
    points: [
      'A desk with a glass top.',
      'A wide plywood base with drawers, and slim metal rails at the ends.',
      'Inspired by a studio desk seen on Instagram.',
    ],
    links: [{ name: 'Instagram post (inspiration)', url: 'https://www.instagram.com/p/DgAS4VTlDrC/' }],
    issue: 16,
    // traced from the first photo of the post: glass top, plywood drawer base, slim metal end rails
    sketch: `<svg viewBox="0 0 200 240" role="img" aria-label="Sketch: desk with a glass top, a wide plywood base with three drawers, and slim metal rails at the ends">
      <g stroke="#8a8f94" stroke-width="4" stroke-linecap="round"><line x1="48" y1="82" x2="48" y2="186"/><line x1="194" y1="82" x2="194" y2="172"/></g>
      <polygon points="170,98 194,84 194,172 170,188" fill="#d6c8a6" stroke="#cbbd99"/>
      <rect x="62" y="98" width="108" height="90" fill="#e9dfc7" stroke="#cbbd99"/>
      <g stroke="#cbbd99"><line x1="62" y1="128" x2="170" y2="128"/><line x1="62" y1="158" x2="170" y2="158"/></g>
      <g stroke="#5b6168" stroke-width="3" stroke-linecap="round"><line x1="104" y1="113" x2="128" y2="113"/><line x1="104" y1="143" x2="128" y2="143"/><line x1="104" y1="173" x2="128" y2="173"/></g>
      <g stroke="#8a8f94" stroke-width="4" stroke-linecap="round"><line x1="24" y1="98" x2="24" y2="200"/><line x1="24" y1="98" x2="48" y2="84"/><line x1="170" y1="98" x2="170" y2="200"/></g>
      <g fill="#8a8f94"><ellipse cx="24" cy="201" rx="5" ry="2"/><ellipse cx="48" cy="187" rx="5" ry="2"/><ellipse cx="170" cy="201" rx="5" ry="2"/><ellipse cx="194" cy="173" rx="5" ry="2"/></g>
      <polygon points="14,94 176,94 200,80 38,80" fill="rgba(160,200,215,.45)" stroke="#8a8f94"/>
      <rect x="14" y="94" width="162" height="5" fill="rgba(160,200,215,.45)" stroke="#8a8f94"/>
      <polygon points="176,94 200,80 200,85 176,99" fill="rgba(160,200,215,.45)" stroke="#8a8f94"/>
    </svg>`,
  },
];

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const issueUrl = (n) => `https://github.com/${REPO}/issues/${n}`;

export function ideaCard(idea) {
  const links = idea.links ?? [];
  return `<article class="idea">
    ${idea.sketch ? `<div class="sketch">${idea.sketch}</div>` : idea.image ? `<img class="photo" src="${esc(idea.image)}" alt="" />` : ''}
    <h3>${esc(idea.title)}</h3>
    <ul>${idea.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
    ${links.length ? `<p class="links">${links.map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.name)} ↗</a>`).join('')}</p>` : ''}
    ${idea.issue ? `<div class="people" data-issue="${Number(idea.issue)}"></div>
    <a class="join" href="${issueUrl(idea.issue)}" target="_blank" rel="noopener">Collaborate on issue #${Number(idea.issue)} ↗</a>` : ''}
  </article>`;
}

// Short card for the home page: the title, the first point and the way in.
export function ideaTeaser(idea) {
  return `<article class="idea-teaser">
    ${idea.issue ? `<span class="issue">Issue #${Number(idea.issue)}</span>` : ''}
    <h3>${esc(idea.title)}</h3>
    <p>${esc(idea.points[0])}</p>
    ${idea.issue ? `<a href="${issueUrl(idea.issue)}" target="_blank" rel="noopener">Collaborate ↗</a>` : ''}
  </article>`;
}

// Collaborators are whoever opened or commented on the idea's issue, fetched live so the
// list grows as people join in. Unauthenticated GitHub API calls are limited per visitor,
// so on any failure the card simply shows no list.
export async function loadPeople(el) {
  const n = el.dataset.issue;
  try {
    const get = async (path) => {
      const r = await fetch(`https://api.github.com/repos/${REPO}/issues/${n}${path}`);
      if (!r.ok) throw new Error(r.status);
      return r.json();
    };
    const [issue, comments] = await Promise.all([get(''), get('/comments?per_page=100')]);
    const people = new Map();
    for (const u of [issue.user, ...comments.map((c) => c.user)]) {
      if (u && u.type !== 'Bot' && !people.has(u.login)) people.set(u.login, u);
    }
    if (!people.size) return;
    el.innerHTML = `<h4>Collaborators</h4>` + [...people.values()]
      .map((u) => `<a href="${esc(u.html_url)}" target="_blank" rel="noopener" title="${esc(u.login)}"><img src="${esc(u.avatar_url)}&s=48" alt="" />${esc(u.login)}</a>`)
      .join('');
  } catch { /* offline or rate limited: leave the list out */ }
}
