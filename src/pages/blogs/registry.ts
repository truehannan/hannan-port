import { lazy, type ComponentType, type LazyExoticComponent } from 'react';

/**
 * Registry of internally rendered blog posts. The blogs manifest lists
 * every post card; entries with type "internal" resolve their bodies here.
 *
 * To add an internal post:
 *   1. Create src/pages/blogs/YourPost.tsx using the blog components.
 *   2. Add its slug to this map.
 *   3. Add a matching `type: "internal"` entry in blogs.manifest.json.
 */
export const internalBlogPosts: Record<
  string,
  LazyExoticComponent<ComponentType>
> = {
  'how-to-plan-a-project': lazy(() => import('./HowToPlanAProject')),
};
