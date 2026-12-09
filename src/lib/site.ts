/** Canonical origin. Override at build time with VITE_SITE_URL (e.g. a staging domain). */
export const SITE = ((import.meta.env.VITE_SITE_URL as string | undefined) ?? 'https://theiakshi.com').replace(/\/$/, '')
