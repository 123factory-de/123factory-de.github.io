// Live loader & fallback defaults for the Startups page "Global Open Innovation Opportunities" section.

export const OI_HUB_BASE_URL = 'https://openinnovation.123factory.de';
export const OI_PROGRAMS_URL = `${OI_HUB_BASE_URL}/programs/`;

export const FALLBACK_OPEN_INNOVATION_PROGRAMS = [
  {
    id: 'corbion',
    corp: 'Corbion',
    status: 'Always Open',
    title: 'Corbion Open Innovation',
    desc: 'Open innovation program focused on sustainable algae fermentation, biochemicals, and circular bio-ingredients.',
    tags: ['Bio-Ingredients', 'Biochemicals', 'Circular Economy'],
    location: 'Netherlands',
    url: `${OI_HUB_BASE_URL}/programs/corbion-open-innovation/`,
  },
  {
    id: 'enel',
    corp: 'Enel Group',
    status: 'Active Call',
    title: 'Enel Open Innovability®',
    desc: 'Seeking deep-tech solutions for grid resilience, clean energy storage, and industrial decarbonization.',
    tags: ['Grid Resilience', 'Energy Systems', 'Decarbonization'],
    location: 'Italy / Pan-Europe',
    url: `${OI_HUB_BASE_URL}/programs/enel-open-innovability/`,
  },
  {
    id: 'google',
    corp: 'Google for Startups',
    status: 'Cohort 2026',
    title: 'Accelerator Europe',
    desc: 'Three-month equity-free acceleration for seed to Series A startups solving climate and enterprise challenges using AI.',
    tags: ['AI & ML', 'DeepTech', 'Enterprise Cloud'],
    location: 'Germany / UK',
    url: `${OI_HUB_BASE_URL}/programs/google-for-startups-accelerator/`,
  },
  {
    id: 'lufthansa',
    corp: 'Lufthansa Group',
    status: 'Rolling Pilot',
    title: 'Innovation Hub Challenges',
    desc: 'Scouting venture-ready technologies in multimodal logistics, synthetic fuels, and autonomous airport operations.',
    tags: ['Aviation', 'Logistics', 'SAF Fuels'],
    location: 'Germany / Switzerland',
    url: `${OI_HUB_BASE_URL}/programs/lufthansa-innovation-hub/`,
  },
];

function isDeadlineExpired(text) {
  if (!text) return false;
  const match = /\b(\d{4}-\d{2}-\d{2})\b/.exec(text);
  if (!match) return false;
  const [y, m, d] = match[1].split('-').map(Number);
  const deadline = new Date(y, m - 1, d);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  deadline.setHours(0, 0, 0, 0);
  return deadline < today;
}

/**
 * Parses Open Innovation Hub `/programs/` HTML and returns up to `limit` currently open programs.
 */
export function parseOpenInnovationHtml(html, limit = 4) {
  if (typeof DOMParser === 'undefined' || !html) return [];

  const doc = new DOMParser().parseFromString(html, 'text/html');
  const cards = Array.from(doc.querySelectorAll('article.oi-card'));
  const openPrograms = [];

  for (const card of cards) {
    const statusEl = card.querySelector('.oi-status');
    const statusText = (statusEl?.textContent || '').trim();
    const isClosed =
      statusEl?.classList.contains('oi-closed') ||
      /\bclosed\b|\bended\b|\bexpired\b/i.test(statusText);

    if (isClosed) continue;

    const fullText = card.textContent || '';
    if (isDeadlineExpired(fullText)) continue;

    const titleEl = card.querySelector('a.oi-card-title');
    const rawHref = titleEl?.getAttribute('href') || card.querySelector('a[href^="/programs/"]')?.getAttribute('href') || '';
    if (!rawHref) continue;

    const url = rawHref.startsWith('http') ? rawHref : `${OI_HUB_BASE_URL}${rawHref}`;
    const title = (titleEl?.textContent || '').trim();
    const corp = (card.querySelector('.oi-company')?.textContent || '').trim() || 'Corporate Partner';
    const desc = (card.querySelector('.oi-card-summary')?.textContent || '').trim();

    const verticalsRaw = card.getAttribute('data-verticals') || '';
    const industryRaw = card.getAttribute('data-industry') || '';
    const tags = [...verticalsRaw.split('||'), ...industryRaw.split('||')]
      .map((t) => t.trim())
      .filter(Boolean)
      .slice(0, 3);

    const location = (card.querySelector('.oi-location')?.textContent || '').trim() || 'Global / Europe';

    openPrograms.push({
      id: rawHref,
      corp,
      status: statusText || 'Active',
      title,
      desc,
      tags,
      location,
      url,
    });

    if (openPrograms.length >= limit) break;
  }

  return openPrograms;
}

/**
 * Fetches currently open programs from Open Innovation Hub.
 * Falls back to `FALLBACK_OPEN_INNOVATION_PROGRAMS` if the request fails or yields no results.
 */
export async function fetchOpenInnovationPrograms(limit = 4, signal) {
  try {
    const res = await fetch(OI_PROGRAMS_URL, { signal });
    if (!res.ok) return FALLBACK_OPEN_INNOVATION_PROGRAMS.slice(0, limit);
    const html = await res.text();
    const parsed = parseOpenInnovationHtml(html, limit);
    return parsed.length > 0 ? parsed : FALLBACK_OPEN_INNOVATION_PROGRAMS.slice(0, limit);
  } catch {
    return FALLBACK_OPEN_INNOVATION_PROGRAMS.slice(0, limit);
  }
}
