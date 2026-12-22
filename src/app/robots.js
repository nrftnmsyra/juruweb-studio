const SITE = 'https://' + (process.env.VERCEL_PROJECT_PRODUCTION_URL || 'juruweb-studio.vercel.app');

export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin', '/api', '/login', '/track', '/brand-ci', '/kad-digital/redirect-whatsapp-1'],
    },
    sitemap: SITE + '/sitemap.xml',
  };
}
