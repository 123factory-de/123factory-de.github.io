// Centralized data & deadline utilities for the Home "On Your Radar" section.
// Update platform counts and card entries here in one place.

export const RADAR_STATS = {
  fundingDbRegistered: '95+',
  openInnovationActive: '103+',
};

export const RADAR_GRANT_CATEGORIES = ['All', 'Eureka', 'Bilateral', 'Horizon Europe'];
export const RADAR_OI_CATEGORIES = ['All', 'AI & DeepTech', 'Energy & Climate', 'BioTech'];

/**
 * FundingDB cards.
 * - `deadline`: ISO 'YYYY-MM-DD' string (or `null` if rolling / no fixed deadline).
 *   Cards whose `deadline` is earlier than today's local date are automatically hidden,
 *   and `D-N` / `D-Day` badges are computed dynamically from `deadline`.
 */
export const RADAR_GRANTS = [
  {
    id: 'smart-call-10',
    name: 'SMART Call 10 · Advanced Manufacturing',
    sub: 'EUREKA Cluster · KIAT × SMART Joint R&D',
    category: 'Eureka',
    budget: 'Up to KRW 500M / yr (KIAT)',
    deadline: '2027-01-26',
    link: 'https://fundingdb.123factory.de/programs/smart-call-10/',
  },
  {
    id: 'korea-spain-kssp-4',
    name: 'Korea-Spain Strategic Joint R&D (4th Call)',
    sub: 'KIAT × CDTI · Advanced Materials & DeepTech',
    category: 'Bilateral',
    budget: 'Up to KRW 1B / yr (Max 3 Yrs)',
    deadline: '2027-01-28',
    link: 'https://fundingdb.123factory.de/programs/korea-spain-kssp-2026-2027/',
  },
  {
    id: 'horizon-cl4-2027-01',
    name: 'Horizon Europe 2027 · Industry & Digital',
    sub: 'HORIZON-CL4 · Green & Digital Manufacturing',
    category: 'Horizon Europe',
    budget: '€1M – €10M per Project',
    deadline: '2027-02-02',
    link: 'https://fundingdb.123factory.de/programs/horizon-cl4-2027-01/',
  },
  {
    id: 'eurostars-call-12',
    name: 'Eurostars 3 Call 12',
    sub: 'EUREKA × EU · SME-Led International R&D',
    category: 'Eureka',
    budget: 'Per National Agency Rules (KIAT)',
    deadline: '2027-03-04',
    link: 'https://fundingdb.123factory.de/programs/eurostars-call-12/',
  },
  {
    id: 'celtic-next-spring-2027',
    name: 'CELTIC-NEXT Spring Call 2027',
    sub: 'EUREKA Cluster · Next-Gen Telecom & ICT',
    category: 'Eureka',
    budget: 'Up to KRW 500M / yr (Max 1.5B)',
    deadline: '2027-04-23',
    link: 'https://fundingdb.123factory.de/programs/celtic-next-spring-2027/',
  },
];

/**
 * Open Innovation Hub cards.
 * - `deadline`: ISO 'YYYY-MM-DD' string if the challenge has a closing date, or `null` for rolling/ongoing programs.
 *   When `deadline` is set, D-day is calculated automatically and past-deadline cards are hidden.
 *   When `deadline` is `null`, no D-day is calculated (optional `badge` status text may be shown).
 */
export const RADAR_OPEN_INNOVATION = [
  {
    id: 'corbion',
    corp: 'Corbion',
    program: 'Corbion Open Innovation',
    badge: 'Always Open',
    category: 'BioTech',
    desc: 'Sustainable algae fermentation, biochemicals & circular bio-ingredients.',
    tags: ['BioTech', 'Circular'],
    deadline: null,
    link: 'https://openinnovation.123factory.de/',
  },
  {
    id: 'enel',
    corp: 'Enel Group',
    program: 'Enel Open Innovability®',
    badge: 'Active Call',
    category: 'Energy & Climate',
    desc: 'Deep-tech grid resilience, clean energy storage & decarbonization.',
    tags: ['Energy', 'Storage'],
    deadline: null,
    link: 'https://openinnovation.123factory.de/',
  },
  {
    id: 'google',
    corp: 'Google for Startups',
    program: 'Accelerator Europe',
    badge: 'Cohort 2026',
    category: 'AI & DeepTech',
    desc: 'Equity-free acceleration for seed to Series A ventures solving climate & enterprise with AI.',
    tags: ['AI / ML', 'DeepTech'],
    deadline: null,
    link: 'https://openinnovation.123factory.de/',
  },
  {
    id: 'lufthansa',
    corp: 'Lufthansa Group',
    program: 'Innovation Hub Challenges',
    badge: 'Rolling Pilot',
    category: 'Corporate Pilots',
    desc: 'Multimodal logistics, synthetic aviation fuels & autonomous operations.',
    tags: ['Logistics', 'Aviation'],
    deadline: null,
    link: 'https://openinnovation.123factory.de/',
  },
];

/**
 * Parses an ISO 'YYYY-MM-DD' string into a local-timezone midnight Date.
 */
export function parseDeadlineDate(deadlineStr) {
  if (!deadlineStr || typeof deadlineStr !== 'string') return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(deadlineStr.trim());
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]) - 1;
  const day = Number(match[3]);
  const dt = new Date(year, month, day);
  if (
    Number.isNaN(dt.getTime()) ||
    dt.getFullYear() !== year ||
    dt.getMonth() !== month ||
    dt.getDate() !== day
  ) {
    return null;
  }
  dt.setHours(0, 0, 0, 0);
  return dt;
}

export function getLocalTodayMidnight(now = new Date()) {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  today.setHours(0, 0, 0, 0);
  return today;
}

/**
 * Returns integer days remaining until `deadlineStr` relative to `today` (0 = today, >0 = future, <0 = past),
 * or `null` when no valid deadline is provided.
 */
export function getDaysUntilDeadline(deadlineStr, today = getLocalTodayMidnight()) {
  const target = parseDeadlineDate(deadlineStr);
  if (!target) return null;
  const msPerDay = 1000 * 60 * 60 * 24;
  return Math.round((target.getTime() - today.getTime()) / msPerDay);
}

/**
 * Returns true if the card has no deadline (rolling) or its deadline has not yet passed (`>= today`).
 */
export function isRadarCardActive(item, today = getLocalTodayMidnight()) {
  if (!item || !item.deadline) return true;
  const days = getDaysUntilDeadline(item.deadline, today);
  return days !== null && days >= 0;
}

/**
 * Computes D-day label (`D-N` or `D-Day`) from `deadlineStr`.
 * Returns `null` if `deadlineStr` is absent or already past.
 */
export function formatRadarDday(deadlineStr, today = getLocalTodayMidnight()) {
  const days = getDaysUntilDeadline(deadlineStr, today);
  if (days === null || days < 0) return null;
  return days === 0 ? 'D-Day' : `D-${days}`;
}
