/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://gatewaytoenglish.com',
  generateRobotsTxt: false, // Handled dynamically by app/robots.ts
  exclude: ['/admin', '/dashboard', '/login', '/signup', '/api/*'],
};

