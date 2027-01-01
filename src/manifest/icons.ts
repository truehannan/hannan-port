import type { IconType } from 'react-icons';
import {
  FaEnvelope,
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaMedium,
  FaXTwitter,
} from 'react-icons/fa6';
import { FaTwitter } from 'react-icons/fa';
import { HiDocumentDownload } from 'react-icons/hi';
import { RiShareBoxFill, RiSupabaseFill } from 'react-icons/ri';
import { SiNetlify } from 'react-icons/si';

/**
 * Manifest icon keys -> react-icons components.
 * Reference these keys from the JSON manifests; add new entries here
 * when you use a new icon key in a manifest.
 */
export const manifestIcons: Record<string, IconType> = {
  github: FaGithub,
  linkedin: FaLinkedin,
  instagram: FaInstagram,
  medium: FaMedium,
  envelope: FaEnvelope,
  download: HiDocumentDownload,
  x: FaXTwitter,
  twitter: FaTwitter,
  external: RiShareBoxFill,
  supabase: RiSupabaseFill,
  netlify: SiNetlify,
};

export function resolveIcon(key: string | undefined): IconType | null {
  if (!key) return null;
  return manifestIcons[key] ?? null;
}
