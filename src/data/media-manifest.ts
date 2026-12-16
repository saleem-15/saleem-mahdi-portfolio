export type MediaKind = 'video' | 'screenshot';
export type ProjectId = 'instagram' | 'nuntium';

export interface MediaAsset {
  id: string;
  path: string;
  thumbPath?: string;
  kind: MediaKind;
  project: ProjectId;
  fileSizeKb: number;
  width: number;
  height: number;
  defaultAlt: string;
}

export const INSTAGRAM_DEMOS: readonly MediaAsset[] = [
  {
    id: 'home-feed-demo',
    path: '/media/instagram/home-feed-demo.mp4',
    kind: 'video',
    project: 'instagram',
    fileSizeKb: 581,
    width: 480,
    height: 800,
    defaultAlt:
      'Flutter Instagram client launching offline with Isar local persistence and instant home feed hydration',
  },
  {
    id: 'reels-demo',
    path: '/media/instagram/reels-demo.mp4',
    kind: 'video',
    project: 'instagram',
    fileSizeKb: 730,
    width: 480,
    height: 800,
    defaultAlt:
      'Reels vertical video feed demonstrating pre-initialized decoders and zero-latency swipe playback',
  },
  {
    id: 'stories-demo',
    path: '/media/instagram/stories-demo.mp4',
    kind: 'video',
    project: 'instagram',
    fileSizeKb: 648,
    width: 480,
    height: 800,
    defaultAlt:
      'Stories viewer with auto-advance progress bars, tap navigation, and hold-to-pause behavior',
  },
  {
    id: 'quick-peek-demo',
    path: '/media/instagram/quick-peek-demo.mp4',
    kind: 'video',
    project: 'instagram',
    fileSizeKb: 156,
    width: 480,
    height: 800,
    defaultAlt:
      'Explorer grid long-press Quick Peek modal preview with blurred backdrop and instant dismissal',
  },
  {
    id: 'offline-mode-demo',
    path: '/media/instagram/offline-mode-demo.mp4',
    kind: 'video',
    project: 'instagram',
    fileSizeKb: 75,
    width: 480,
    height: 800,
    defaultAlt:
      'Home feed double-tap to like interaction with animated heart overlay and optimistic counter update',
  },
] as const;

export const INSTAGRAM_SCREENSHOTS: readonly MediaAsset[] = [
  {
    id: 'home',
    path: '/media/instagram/home.jpg',
    thumbPath: '/media/instagram/thumbs/home.jpg',
    kind: 'screenshot',
    project: 'instagram',
    fileSizeKb: 875,
    width: 1080,
    height: 2400,
    defaultAlt: 'Home feed screen showing stories tray and paginated posts list',
  },
  {
    id: 'post-on-home-feed',
    path: '/media/instagram/post-on-home-feed.jpg',
    thumbPath: '/media/instagram/thumbs/post-on-home-feed.jpg',
    kind: 'screenshot',
    project: 'instagram',
    fileSizeKb: 704,
    width: 1080,
    height: 2400,
    defaultAlt: 'Single media post card on the home feed with engagement actions and caption',
  },
  {
    id: 'reel',
    path: '/media/instagram/reel.jpg',
    thumbPath: '/media/instagram/thumbs/reel.jpg',
    kind: 'screenshot',
    project: 'instagram',
    fileSizeKb: 749,
    width: 1080,
    height: 2400,
    defaultAlt: 'Full-screen vertical Reel player with author metadata and action rail',
  },
  {
    id: 'story',
    path: '/media/instagram/story.jpg',
    thumbPath: '/media/instagram/thumbs/story.jpg',
    kind: 'screenshot',
    project: 'instagram',
    fileSizeKb: 846,
    width: 1080,
    height: 2400,
    defaultAlt: 'Story viewer screen with segmented progress indicator and reply bar',
  },
  {
    id: 'explorer',
    path: '/media/instagram/explorer.jpg',
    thumbPath: '/media/instagram/thumbs/explorer.jpg',
    kind: 'screenshot',
    project: 'instagram',
    fileSizeKb: 784,
    width: 1080,
    height: 2400,
    defaultAlt: 'Explore discovery staggered media grid and search bar',
  },
  {
    id: 'comments',
    path: '/media/instagram/comments.jpg',
    kind: 'screenshot',
    project: 'instagram',
    fileSizeKb: 337,
    width: 1080,
    height: 2400,
    defaultAlt: 'Post comments sheet with threaded replies and input composer',
  },
  {
    id: 'profile',
    path: '/media/instagram/profile.jpg',
    thumbPath: '/media/instagram/thumbs/profile.jpg',
    kind: 'screenshot',
    project: 'instagram',
    fileSizeKb: 278,
    width: 1080,
    height: 2400,
    defaultAlt: 'User profile screen with bio header, follower counts, and post grid',
  },
  {
    id: 'followers',
    path: '/media/instagram/followers.jpg',
    kind: 'screenshot',
    project: 'instagram',
    fileSizeKb: 364,
    width: 1080,
    height: 2400,
    defaultAlt: 'Followers and following list screen with follow state controls',
  },
  {
    id: 'edit-profile',
    path: '/media/instagram/edit-profile.jpg',
    kind: 'screenshot',
    project: 'instagram',
    fileSizeKb: 149,
    width: 1080,
    height: 2400,
    defaultAlt: 'Edit profile form screen for updating avatar, name, username, and bio',
  },
  {
    id: 'quick-peek',
    path: '/media/instagram/quick-peek.jpg',
    kind: 'screenshot',
    project: 'instagram',
    fileSizeKb: 82,
    width: 576,
    height: 1280,
    defaultAlt: 'Long-press Quick Peek overlay previewing a post above a blurred explore grid',
  },
] as const;

export const INSTAGRAM_MEDIA: readonly MediaAsset[] = [
  ...INSTAGRAM_DEMOS,
  ...INSTAGRAM_SCREENSHOTS,
];

export const NUNTIUM_DEMOS: readonly MediaAsset[] = [
  {
    id: 'articles-infinite-scrolling-demo',
    path: '/media/nuntium/articles-infinite-scrolling-demo.mp4',
    kind: 'video',
    project: 'nuntium',
    fileSizeKb: 1325,
    width: 480,
    height: 800,
    defaultAlt:
      'Nuntium news feed infinite scrolling powered by BLoC droppable() pagination concurrency',
  },
  {
    id: 'bookmark-article-demo',
    path: '/media/nuntium/bookmark-article-demo.mp4',
    kind: 'video',
    project: 'nuntium',
    fileSizeKb: 314,
    width: 480,
    height: 800,
    defaultAlt:
      'Optimistic bookmark toggling persisted in Hive with instant cross-screen reactive sync',
  },
  {
    id: 'change-language-demo',
    path: '/media/nuntium/change-language-demo.mp4',
    kind: 'video',
    project: 'nuntium',
    fileSizeKb: 73,
    width: 480,
    height: 800,
    defaultAlt:
      'Runtime English LTR and Arabic RTL localization switching with easy_localization',
  },
  {
    id: 'google-sign-in-demo',
    path: '/media/nuntium/google-sign-in-demo.mp4',
    kind: 'video',
    project: 'nuntium',
    fileSizeKb: 171,
    width: 480,
    height: 800,
    defaultAlt:
      'Firebase Google Sign-In flow creating a scoped GetIt user session',
  },
] as const;

export const NUNTIUM_MEDIA: readonly MediaAsset[] = [...NUNTIUM_DEMOS];

/** First-frame posters extracted from the Nuntium demos, shown before playback. */
export const NUNTIUM_POSTERS: readonly MediaAsset[] = [
  {
    id: 'nuntium-articles-poster',
    path: '/media/nuntium/posters/articles-infinite-scrolling-demo.jpg',
    kind: 'screenshot',
    project: 'nuntium',
    fileSizeKb: 44,
    width: 480,
    height: 800,
    defaultAlt: 'Nuntium news feed with article cards',
  },
  {
    id: 'nuntium-bookmark-poster',
    path: '/media/nuntium/posters/bookmark-article-demo.jpg',
    kind: 'screenshot',
    project: 'nuntium',
    fileSizeKb: 28,
    width: 480,
    height: 800,
    defaultAlt: 'Nuntium article with bookmark action',
  },
  {
    id: 'nuntium-language-poster',
    path: '/media/nuntium/posters/change-language-demo.jpg',
    kind: 'screenshot',
    project: 'nuntium',
    fileSizeKb: 11,
    width: 480,
    height: 800,
    defaultAlt: 'Nuntium language settings screen',
  },
  {
    id: 'nuntium-signin-poster',
    path: '/media/nuntium/posters/google-sign-in-demo.jpg',
    kind: 'screenshot',
    project: 'nuntium',
    fileSizeKb: 23,
    width: 480,
    height: 800,
    defaultAlt: 'Nuntium sign-in screen',
  },
];

/** Lightweight (540px) phone shots shown directly in the hero. */
export const HERO_MEDIA: readonly MediaAsset[] = [
  {
    id: 'hero-home',
    path: '/media/hero/home.jpg',
    kind: 'screenshot',
    project: 'instagram',
    fileSizeKb: 83,
    width: 540,
    height: 1200,
    defaultAlt: 'Home feed of the Instagram-style social app',
  },
  {
    id: 'hero-reel',
    path: '/media/hero/reel.jpg',
    kind: 'screenshot',
    project: 'instagram',
    fileSizeKb: 54,
    width: 540,
    height: 1200,
    defaultAlt: 'Reels player in the Instagram-style social app',
  },
  {
    id: 'hero-story',
    path: '/media/hero/story.jpg',
    kind: 'screenshot',
    project: 'instagram',
    fileSizeKb: 73,
    width: 540,
    height: 1200,
    defaultAlt: 'Story viewer in the Instagram-style social app',
  },
];

export const ALL_MEDIA: readonly MediaAsset[] = [
  ...INSTAGRAM_MEDIA,
  ...NUNTIUM_MEDIA,
];

export const MEDIA_BY_ID: Readonly<Record<string, MediaAsset>> = [
  ...ALL_MEDIA,
  ...NUNTIUM_POSTERS,
  ...HERO_MEDIA,
].reduce<Record<string, MediaAsset>>((acc, asset) => {
  acc[asset.id] = asset;
  return acc;
}, {});
