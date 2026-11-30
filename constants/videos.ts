import type { VideoType } from "@/types";

/**
 * Background videos (public/videos). Each has a desktop and a phone encode with no sound,
 * and a keyframe every few frames so it can follow the scroll smoothly.
 * See README "Photos and video" for the source and the ffmpeg settings.
 */
export const VIDEOS = {
  heroHome: {
    label: "A doctor in a white coat reviewing a patient record on a tablet",
    desktop: { mp4: "/videos/hero-home.mp4", poster: "/images/photos/hero-home-poster.jpg" },
    mobile: {
      mp4: "/videos/hero-home-mobile.mp4",
      poster: "/images/photos/hero-home-poster-mobile.jpg",
    },
  },
} satisfies Record<string, VideoType>;
