import siteJson from './site.manifest.json';
import experienceJson from './experience.manifest.json';
import venturesJson from './ventures.manifest.json';
import blogsJson from './blogs.manifest.json';
import type {
  BlogPostManifest,
  DecorationImage,
  ExperienceManifest,
  ResolvedSocial,
  SiteManifest,
  VentureManifest,
  VenturesManifest,
} from './types';
import { resolveIcon } from './icons';

/**
 * Single entry point for all manifest content. Edit the *.manifest.json
 * files next to this module; never hardcode personal data in components.
 */
export const site = siteJson as SiteManifest;
export const experience = experienceJson as ExperienceManifest;
export const venturesManifest = venturesJson as VenturesManifest;
export const blogs = blogsJson as {
  sectionTitle: string;
  description: string;
  posts: BlogPostManifest[];
};

export type { VentureManifest };

/* ---------------------------------------------------------------- */
/* Socials                                                           */
/* ---------------------------------------------------------------- */

export const socialLinks: ResolvedSocial[] = site.socials.map((social) => ({
  name: social.name,
  url: social.url,
  color: social.color,
  icon: social.icon,
}));

export const heroSocialLinks: ResolvedSocial[] = socialLinks.filter(
  (social) =>
    site.socials.find((entry) => entry.name === social.name)?.inHero ?? false,
);

export function githubProfileUrl(): string {
  return site.github.profileUrl ?? `https://github.com/${site.github.username}`;
}

/* ---------------------------------------------------------------- */
/* Ventures                                                          */
/* ---------------------------------------------------------------- */

export const featuredVentures: VentureManifest[] =
  venturesManifest.ventures.filter((venture) => venture.featured);

export const allVentures: VentureManifest[] = venturesManifest.ventures;

/* ---------------------------------------------------------------- */
/* Blogs                                                             */
/* ---------------------------------------------------------------- */

export function findBlogPost(slug: string): BlogPostManifest | undefined {
  return blogs.posts.find(
    (post) => post.type === 'internal' && post.slug === slug,
  );
}

export const externalBlogPosts = blogs.posts.filter(
  (post) => post.type === 'external',
);

/* ---------------------------------------------------------------- */
/* Decorations (daily avatar art)                                    */
/* ---------------------------------------------------------------- */

const decorationImages: DecorationImage[] = site.decorations.map((entry) => ({
  filename: entry.filename,
  name: entry.name,
  description: entry.description,
  day: entry.day,
}));

export const getTodaysDecoration = (): DecorationImage => {
  const today = new Date().getDay();
  return (
    decorationImages.find((entry) => entry.day === today) ?? decorationImages[0]
  );
};

export const getDecorationFilename = (): string => {
  const envImage = import.meta.env.VITE_DECORATION_IMAGE;
  if (typeof envImage === 'string' && envImage.trim() !== '') {
    return envImage;
  }
  return getTodaysDecoration().filename;
};

export const getDecorationByFilename = (filename: string): DecorationImage =>
  decorationImages.find((entry) => entry.filename === filename) ??
  getTodaysDecoration();

export { resolveIcon };
