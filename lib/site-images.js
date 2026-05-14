/**
 * Image URLs — Unsplash (license: https://unsplash.com/license) + Flag CDN (public domain flags).
 * Each major section uses a distinct primary `src` where possible.
 * `fallbacks` chain for SafeImage on error.
 */
export const siteImages = {
  hero: {
    src: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=2400&q=85",
    fallbacks: [],
  },
  introFullBleed: {
    src: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=2400&q=85",
    fallbacks: [
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=2400&q=85",
    ],
  },
  labBand: {
    src: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=2400&q=85",
    fallbacks: [
      "https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=2400&q=85",
    ],
  },
  formulation: {
    src: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=2400&q=85",
    fallbacks: [
      "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=2400&q=85",
    ],
  },
  processBg: {
    src: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=2400&q=85",
    fallbacks: [
      "https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?auto=format&fit=crop&w=2400&q=85",
    ],
  },
  capsules: {
    src: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=1800&q=85",
    fallbacks: [
      "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=1800&q=85",
    ],
  },
  pills: {
    src: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=2000&q=85",
    fallbacks: [
      "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=2000&q=85",
    ],
  },
  packagingLine: {
    src: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?auto=format&fit=crop&w=1800&q=85",
    fallbacks: [
      "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=1800&q=85",
    ],
  },
  packagingBranding: {
    src: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1800&q=85",
    fallbacks: [
      "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=1800&q=85",
    ],
  },
  packagingHero: {
    src: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=1800&q=85",
    fallbacks: [
      "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?auto=format&fit=crop&w=1800&q=85",
    ],
  },
  businessTeam: {
    src: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1800&q=85",
    fallbacks: [
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1800&q=85",
    ],
  },
  /** Service card: business support — distinct from offices backdrop */
  corporateSkyline: {
    src: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=85",
    fallbacks: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1800&q=85",
    ],
  },
  /** Offices section ambient backdrop */
  officesBackdrop: {
    src: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=2400&q=85",
    fallbacks: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=2400&q=85",
    ],
  },
  logistics: {
    src: "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=2000&q=85",
    fallbacks: [
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=2000&q=85",
    ],
  },
  warehouse: {
    src: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=2400&q=85",
    fallbacks: [
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=2400&q=85",
    ],
  },
  argentinaFlag: {
    src: "https://flagcdn.com/w1600/ar.png",
    fallbacks: ["https://flagcdn.com/w1280/ar.png", "https://flagcdn.com/w640/ar.png"],
  },
  chinaFlag: {
    src: "https://flagcdn.com/w1600/cn.png",
    fallbacks: ["https://flagcdn.com/w1280/cn.png", "https://flagcdn.com/w640/cn.png"],
  },
  unitedStatesFlag: {
    src: "https://flagcdn.com/w1600/us.png",
    fallbacks: ["https://flagcdn.com/w1280/us.png", "https://flagcdn.com/w640/us.png"],
  },
  sourcingFactory: {
    src: "https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?auto=format&fit=crop&w=1800&q=85",
    fallbacks: [
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1800&q=85",
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1800&q=85",
    ],
  },
  servicesBackdrop: {
    src: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=2400&q=85",
    fallbacks: [
      "https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?auto=format&fit=crop&w=2400&q=85",
    ],
  },
};
