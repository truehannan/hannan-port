/**
 * Types describing every manifest JSON file under src/manifest/.
 * The JSON files are the single place to edit your personal content;
 * components consume these typed views through src/manifest/index.ts.
 */

/* ------------------------------------------------------------------ */
/* Shared                                                              */
/* ------------------------------------------------------------------ */

/**
 * Icon keys resolved to react-icons components in src/manifest/icons.ts.
 * Add a mapping there before referencing a new key in any manifest.
 */
export type IconKey = string;

export interface ResolvedSocial {
  name: string;
  url: string;
  color: string;
  icon: IconKey;
}

/* ------------------------------------------------------------------ */
/* site.manifest.json                                                  */
/* ------------------------------------------------------------------ */

export interface BioSegment {
  /** Plain text for this part of the line. */
  text: string;
  /** Renders the segment with the bio-highlight style. */
  highlight?: boolean;
}

export interface CommunityCard {
  /** Card layout variant: twitter-style or discord-style. */
  variant: 'twitter' | 'discord';
  /** Displayed name (person or server). */
  title: string;
  /** Secondary line (handle, server name under the title, stats). */
  subtitle: string;
  /** Secondary label under the title for discord cards. */
  subtitle2?: string;
  /** Destination opened when the card is clicked. */
  url: string;
  /** Icon shown on the left; overrides `image`. */
  icon?: IconKey;
  /** Image shown on the left when no icon is set. */
  image?: string;
  /** Call-to-action label on the right. */
  cta: string;
  /** Twitter cards render a verified badge next to the title. */
  verified?: boolean;
}

export interface DecorationImage {
  filename: string;
  name: string;
  description: string;
  /** Day of week, 0 = Sunday ... 6 = Saturday. */
  day: number;
}

export interface SocialLinkManifest {
  name: string;
  url: string;
  icon: IconKey;
  color: string;
  /** Also render this link in the hero row of social buttons. */
  inHero?: boolean;
}

export interface NavItemManifest {
  label: string;
  to: string;
  /** Route matcher option for react-router NavLink. */
  end?: boolean;
}

export interface SiteManifest {
  name: string;
  username: string;
  /** Link behind the "@username" handle in the hero. */
  usernameUrl: string;
  email: string;
  location: string;

  /** Canonical production URL, used for SEO tags. */
  url: string;

  github: {
    /** Username powering the contribution calendar and profile links. */
    username: string;
    /** Optional custom profile URL; defaults to github.com/<username>. */
    profileUrl?: string;
    /** Label under the contribution calendar. */
    contributionLabel: string;
  };

  seo: {
    title: string;
    description: string;
    keywords: string;
    /** Absolute URL to the social sharing image. */
    ogImage: string;
    /** Twitter @handle used in twitter:site. */
    twitterSite?: string;
  };

  avatar: string;
  qrCode: string;

  /** Tooltip text next to the name; the small heart is shown when set. */
  heartTooltip?: string;

  /** Optional "currently building" badge in the hero profile block. */
  currentlyBuilding?: {
    text: string;
    url: string;
    logo?: string;
    tooltip: string;
  };

  /** Each inner array renders as one bio line in the hero. */
  bio: BioSegment[][];

  socials: SocialLinkManifest[];

  communityCards: CommunityCard[];

  contact: {
    heading: string;
    description: string;
    buttonLabel: string;
    buttonTooltip: string;
  };

  nav: NavItemManifest[];

  footer: {
    quote: string;
    /** IANA time zone displayed in the footer clock. */
    timeZone: string;
    /** Suffix shown after the time, e.g. "IST". */
    timeZoneLabel: string;
    madeWith: string;
    copyright: string;
  };

  template: {
    /** Star/credit link in the navbar; hidden when empty. */
    repoUrl?: string;
    repoLabel?: string;
  };

  /** Daily avatar decorations keyed by day of week. */
  decorations: DecorationImage[];
}

/* ------------------------------------------------------------------ */
/* experience.manifest.json                                            */
/* ------------------------------------------------------------------ */

export interface ExperienceItemManifest {
  company: string;
  role: string;
  dates: string;
  location?: string;
  /** present | past | future */
  status: 'present' | 'past' | 'future';
  logoUrl?: string;
  /** External links shown next to the company name. */
  links?: string[];
  description?: string[];
}

export interface ExperienceManifest {
  sectionTitle: string;
  items: ExperienceItemManifest[];
}

/* ------------------------------------------------------------------ */
/* ventures.manifest.json                                              */
/* ------------------------------------------------------------------ */

export interface VentureManifest {
  name: string;
  desc: string;
  banner: string;
  tech: string[];
  github: string;
  live?: string;
  stats?: string;
  /** Icon key rendered inside the "Sponsored By" badge. */
  sponsorIcon?: IconKey;
  sponsorLabel?: string;
  demoWarning?: boolean;
  isUnderDevelopment?: boolean;
  isPrivate?: boolean;
  /** Featured ventures are the ones listed on the home page. */
  featured?: boolean;
}

export interface VenturesManifest {
  sectionTitle: string;
  allSectionTitle: string;
  moreLabel: string;
  ventures: VentureManifest[];
}

/* ------------------------------------------------------------------ */
/* blogs.manifest.json                                                 */
/* ------------------------------------------------------------------ */

export interface BlogPostManifest {
  title: string;
  /** Card metadata. */
  date: string;
  readTime: string;
  excerpt: string;
  image: string;
  tags: string[];
  /**
   * internal: rendered by a React component registered in
   * src/pages/blogs/registry.ts and served at /blogs/<slug>.
   * external: card links straight to `url`.
   */
  type: 'internal' | 'external';
  slug?: string;
  url?: string;
}

export interface BlogsManifest {
  sectionTitle: string;
  description: string;
  posts: BlogPostManifest[];
}
