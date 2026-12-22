import type { ImageAsset } from "@/types/agrigate-app";

// Bump this when replacing files in public/images so browsers, CDNs, and
// Next/Image fetch the new asset instead of a cached optimized response.
const IMAGE_VERSION = "3";

const asset = (src: string, width: number, height: number, version = IMAGE_VERSION): ImageAsset => ({
  src: `${src}?v=${version}`,
  width,
  height,
});

/** Every static image used by the site, with intrinsic sizes (required by next/image). */
export const images = {
  hero: {
    phone: asset("/images/agrigate-app/hero/iphone-13-pro-front-4.png", 669, 1380),
    handLeft: asset("/images/agrigate-app/hero/hand-left.png", 1500, 857),
    handRight: asset("/images/agrigate-app/hero/hand-right.png", 1955, 1117),
  },
  badges: {
    appStore: asset("/images/agrigate-app/badges/app-sphere.svg", 183, 51),
    googlePlay: asset("/images/agrigate-app/badges/google-play.svg", 183, 51),
    sphere: asset("/images/agrigate-app/badges/sphere1.png", 116, 116),
  },
  vision: {
    people: [
      asset("/images/agrigate-app/vision/person-1.png", 260, 727),
      asset("/images/agrigate-app/vision/person-2.png", 216, 625),
      asset("/images/agrigate-app/vision/person-3.png", 1496, 3064),
      asset("/images/agrigate-app/vision/person-4.png", 271, 782),
    ],
  },
  features: {
    marketplace: asset("/images/agrigate-app/features/marketplace.gif", 400, 890),
    communityhub: asset("/images/agrigate-app/features/community hub.gif", 400, 890),
    prices: asset("/images/agrigate-app/features/prices.gif", 400, 890),
    aloBanner: asset("/images/agrigate-app/features/alo-banner.gif", 1920, 1080),
    handset: asset("/images/agrigate-app/features/handset.png", 400, 890),
  },
  services: {
    consultation: asset("/images/agrigate-app/services/consultation.png", 70, 70),
    banking: asset("/images/agrigate-app/services/banking.png", 70, 70),
    insurance: asset("/images/agrigate-app/services/insurance.png", 70, 70),
    blogs: asset("/images/agrigate-app/services/blogs.png", 70, 70),
    quiz: asset("/images/agrigate-app/services/quiz.png", 70, 70),
    technical: asset("/images/agrigate-app/services/technical.png", 70, 70),
  },
  cta: {
    appScreens: asset("/images/agrigate-app/cta/app-screens.png", 1984, 1413, "4"),
  },
} as const;
