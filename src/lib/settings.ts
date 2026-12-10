import { getEntry } from 'astro:content';

/**
 * The site-wide settings entry (src/content/settings/site.json).
 *
 * getEntry() returns undefined for a missing entry, so this fails the build
 * with a clear message instead of a TypeError deep inside a page.
 */
export async function getSiteSettings() {
  const settings = await getEntry('settings', 'site');
  if (!settings) {
    throw new Error('Missing site settings: src/content/settings/site.json');
  }
  return settings;
}
