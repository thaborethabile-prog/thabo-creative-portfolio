// Serves a resized, compressed copy of a file in /public through Next's image optimiser.
export const optimised = (src: string, width: 640 | 1080 | 1920 = 1080) =>
  `/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=75`;
