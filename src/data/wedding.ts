export type EventIconName = "sparkles" | "sun" | "heart" | "wine";

export interface WeddingEvent {
  id: string;
  name: string;
  subtitle: string;
  date: string;
  day: string;
  time: string;
  venue: string;
  address: string;
  description: string;
  dressCode: string;
  icon: EventIconName;
  mapsUrl: string;
  featured?: boolean;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  orientation: "portrait" | "landscape";
}

export const wedding = {
  couple: {
    bride: "Amelia",
    groom: "Robert",
    brideFullName: "Amelia Vance",
    groomFullName: "Robert Sterling",
    fullNames: "Amelia & Robert",
    initials: "A & R",
  },

  date: "2027-06-14",
  time: "17:00",
  /**
   * Explicit ISO-8601 timestamp with New York EDT offset (-04:00) so the live
   * countdown stays accurate for every guest regardless of their local timezone.
   */
  ceremonyIso: "2027-06-14T17:00:00-04:00",
  timezone: "America/New_York",
  timezoneLabel: "EDT (New York)",
  formattedDay: "SATURDAY",
  formattedDate: "14 JUNE 2027",
  afterWeddingMessage: "Our forever begins here.",

  venue: {
    name: "The Grand Ballroom",
    address: "123 Celebration Lane, New York, NY 10001",
    shortAddress: "123 Celebration Lane, New York",
    ceremonyTimeLabel: "5:00 PM Onwards",
    description:
      "Set within a historic Manhattan landmark with soaring arched windows, hand-carved limestone, and candlelit crystal chandeliers, The Grand Ballroom offers a timeless backdrop for our vows and evening celebration.",
    image: "/images/wedding/venue-ballroom.jpg",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=123+Celebration+Lane+New+York+NY+10001",
    /**
     * Optional Google Maps embed URL. Set to a valid embed URL if you wish to
     * render an interactive map frame below the venue details.
     */
    embedMapUrl: "",
  },

  invitation: {
    eyebrow: "YOU ARE CORDIALLY INVITED",
    tapPrompt: "Tap to unroll your invitation",
    title: "TOGETHER WITH THEIR FAMILIES",
    message: "JOYFULLY INVITE YOU TO CELEBRATE THEIR WEDDING",
    enterButton: "Enter Wedding Website",
    skipButton: "Skip Intro",
  },

  hero: {
    eyebrow: "TOGETHER WITH OUR FAMILIES",
    tagline: "WE ARE GETTING MARRIED",
    ctaLabel: "View Wedding Details",
    image: "/images/wedding/couple-hero.jpg",
  },

  events: [
    {
      id: "mehendi",
      name: "Mehendi",
      subtitle: "Afternoon of Henna & Music",
      date: "12 June 2027",
      day: "Thursday",
      time: "2:00 PM – 6:00 PM",
      venue: "The Conservatory Courtyard",
      address: "48 Madison Square North, New York, NY 10010",
      description:
        "Join us in the sunlit glass conservatory for intricate henna artistry, acoustic folk melodies, chilled rose sherbet, and warm afternoon tea.",
      dressCode: "Pastel Garden Attire",
      icon: "sparkles",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Madison+Square+Park+New+York+NY+10010",
    },
    {
      id: "haldi",
      name: "Haldi",
      subtitle: "Morning Blessings & Marigolds",
      date: "13 June 2027",
      day: "Friday",
      time: "10:30 AM – 1:30 PM",
      venue: "The Terrace Garden",
      address: "85 Mercer Street, SoHo, New York, NY 10012",
      description:
        "An intimate morning ritual filled with turmeric blessings, fresh marigold garlands, joyful laughter, and a traditional brunch buffet.",
      dressCode: "Ivory, Marigold & Soft Linen",
      icon: "sun",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=85+Mercer+Street+New+York+NY+10012",
    },
    {
      id: "ceremony",
      name: "Wedding Ceremony",
      subtitle: "The Vows & Sacred Union",
      date: "14 June 2027",
      day: "Saturday",
      time: "5:00 PM – 7:00 PM",
      venue: "The Grand Ballroom",
      address: "123 Celebration Lane, New York, NY 10001",
      description:
        "Beneath arched windows and soft ivory florals, we exchange our vows surrounded by family, candlelight, and string quartet harmonies.",
      dressCode: "Black Tie Optional / Formal Ivory & Earth Tones",
      icon: "heart",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=123+Celebration+Lane+New+York+NY+10001",
      featured: true,
    },
    {
      id: "reception",
      name: "Reception",
      subtitle: "Candlelit Dinner & First Dance",
      date: "14 June 2027",
      day: "Saturday",
      time: "7:30 PM – Midnight",
      venue: "The Grand Ballroom — East Wing",
      address: "123 Celebration Lane, New York, NY 10001",
      description:
        "Champagne toasts, a seasonal five-course dinner, heartfelt speeches, and dancing beneath the crystal chandeliers until midnight.",
      dressCode: "Formal Evening Attire",
      icon: "wine",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=123+Celebration+Lane+New+York+NY+10001",
    },
  ] satisfies WeddingEvent[],

  gallery: [
    {
      id: "rings-roses",
      src: "/images/gallery/gallery-1.jpg",
      alt: "Gold wedding bands resting on ivory silk ribbon with white garden roses",
      caption: "Heirloom gold bands & morning garden roses",
      orientation: "portrait",
    },
    {
      id: "floral-arch",
      src: "/images/gallery/gallery-2.jpg",
      alt: "Sunlit outdoor wedding ceremony arch adorned with ivory roses and sage eucalyptus",
      caption: "The botanical ceremony arch",
      orientation: "landscape",
    },
    {
      id: "champagne-tower",
      src: "/images/gallery/gallery-3.jpg",
      alt: "Crystal coupe champagne tower glowing in warm golden evening light",
      caption: "Evening champagne toasts",
      orientation: "portrait",
    },
    {
      id: "candlelit-table",
      src: "/images/gallery/gallery-4.jpg",
      alt: "Candlelit wedding reception table with ivory linen, gold flatware, and white florals",
      caption: "Candlelit reception tablescape",
      orientation: "landscape",
    },
    {
      id: "first-dance",
      src: "/images/gallery/gallery-5.jpg",
      alt: "Bride and groom sharing their first dance beneath warm golden lights",
      caption: "First dance beneath the lights",
      orientation: "portrait",
    },
    {
      id: "bridal-bouquet",
      src: "/images/gallery/gallery-6.jpg",
      alt: "Bridal bouquet of ivory peonies and muted sage olive branches with champagne silk ribbon",
      caption: "Ivory peonies & sage olive branches",
      orientation: "landscape",
    },
  ] satisfies GalleryPhoto[],

  footer: {
    message: "Thank you for being a cherished part of our story.",
    replayLabel: "Replay Invitation",
    backToTopLabel: "Back to Top",
  },

  seo: {
    title: "Amelia & Robert | Wedding Invitation",
    description:
      "Join Amelia and Robert as they celebrate their wedding on 14 June 2027 at The Grand Ballroom, New York. Explore the invitation, wedding events, gallery, and venue.",
    ogImage: "/og-image.jpg",
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://ameliaandrobert.wedding",
  },
} as const;
