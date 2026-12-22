const SITE = 'https://' + (process.env.VERCEL_PROJECT_PRODUCTION_URL || 'juruweb-studio.vercel.app');

// Each language of a page is its own URL (?lang=), so each gets an entry with its alternates.
function localised(path, priority) {
  const languages = { ms: SITE + path, en: SITE + path + '?lang=en', 'zh-Hans': SITE + path + '?lang=zh' };
  return Object.values(languages).map((url) => ({
    url, changeFrequency: 'weekly', priority, alternates: { languages },
  }));
}

export default function sitemap() {
  return [
    { url: SITE, changeFrequency: 'monthly', priority: 1 },
    ...localised('/kad-digital', 0.9),
    ...localised('/kad-digital/rsvp', 0.5),
  ];
}
