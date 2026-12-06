/**
 * Site identity lives here.
 * Change the blog name, author, menu... by editing this file.
 */
export const SITE = {
  title: 'MagnusOpus',
  tagline: 'Notes under the starry sky',
  description: 'A tiny blog by Magnus Opus - code, math and everything that glitters after dark.',
  author: 'Magnus Opus',
  handle: '@magnusopus',
  avatar: '/avatar.webp',
  quote: 'The rain remembers what the sky forgot to say.',
  locale: 'en',
  url: 'https://magnumopus161.github.io',
} as const;

export interface NavChild {
  label: string;
  href: string;
  external?: boolean;
}

export interface NavItem {
  label: string;
  href?: string;
  external?: boolean;
  children?: NavChild[];
}

export const NAV: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Posts', href: '/archive' },
  { label: 'About', href: '/about' },
];

export type SocialIcon = 'github' | 'twitter' | 'mail' | 'rss';

export const SOCIALS: { label: string; href: string; icon: SocialIcon }[] = [
  { label: 'GitHub', href: 'https://github.com', icon: 'github' },
  { label: 'Twitter', href: 'https://twitter.com', icon: 'twitter' },
  { label: 'Email', href: 'mailto:hello@example.com', icon: 'mail' },
  { label: 'RSS', href: 'rss.xml', icon: 'rss' },
];

export const ANNOUNCEMENT = {
  title: 'Announcement',
  body: '✦ New blog, fresh start - go read the first post!',
  href: '/posts/hello',
  linkLabel: 'Read now',
  dismissible: true,
} as const;

export interface Track {
  title: string;
  artist: string;
  /** YouTube video ID - played through the YouTube IFrame API. */
  videoId: string;
  /** Canonical watch URL, shown as "listen on YouTube". */
  url: string;
}

/** Playlist played in the sidebar widget via the YouTube IFrame API. */
export const PLAYLIST: Track[] = [
  {
    title: '源流遐古',
    artist: 'Halozy',
    videoId: 'kw4ofdRmryc',
    url: 'https://www.youtube.com/watch?v=kw4ofdRmryc',
  },
  {
    title: 'Against, Perfect Cherry Blossom.',
    artist: 'Alstroemeria Records',
    videoId: 'l-w1hUBYIkM',
    url: 'https://www.youtube.com/watch?v=l-w1hUBYIkM',
  },
  {
    title: 'Yonder Voice - 決別の旅',
    artist: 'Mayumi Sugihara',
    videoId: 'sLz2CsN0NZU',
    url: 'https://www.youtube.com/watch?v=sLz2CsN0NZU',
  },
];

/** Live2D configuration (https://github.com/hacxy/l2d-widget). Model licenses belong to their owners. */
export const LIVE2D = {
  enabled: true,
  models: [
    'live2d/katou/model.json',
    'live2d/mai/model.json',
    'live2d/uiharu/model.json',
  ],
  size: { width: 260, height: 300 },
  welcomeMessage: ['Hi there!', 'Welcome to MagnusOpus~'],
  messages: ['Take a little break', 'Stay hydrated~', 'The moon looks nice tonight...'],
} as const;

export const DEFAULT_HUE = 240;

/**
 * Optional real wallpaper image, e.g. '/wallpaper.jpg' placed in public/.
 * Leave empty to use the built-in SVG night scene.
 */
export const WALLPAPER: { image: string } = {
  image: '/wallpaper.webp',
};
