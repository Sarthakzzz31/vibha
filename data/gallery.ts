export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  date: string;
  location: string;
  aspectRatio: "tall" | "square" | "wide";
}

export const galleryData: GalleryItem[] = [
  {
    id: "1",
    src: "/images/WhatsApp Image 2026-08-01 at 3.15.54 PM.jpeg",
    alt: "Vibha & Sarthak",
    caption: "The prettiest smile in the entire universe — Vibha ❤️",
    date: "October 2025",
    location: "Our Happy Place",
    aspectRatio: "tall",
  },
  {
    id: "2",
    src: "/images/WhatsApp Image 2026-08-01 at 3.16.19 PM.jpeg",
    alt: "Golden Hour Memories",
    caption: "A sunlit afternoon filled with endless laughter and sweet smiles.",
    date: "November 2025",
    location: "Sunset Spot",
    aspectRatio: "square",
  },
  {
    id: "3",
    src: "/images/WhatsApp Image 2026-08-01 at 3.16.37 PM.jpeg",
    alt: "Cozy Together",
    caption: "Holding you close and wishing time would stand still.",
    date: "December 2025",
    location: "Winter Getaway",
    aspectRatio: "wide",
  },
  {
    id: "4",
    src: "/images/WhatsApp Image 2026-08-01 at 3.16.51 PM.jpeg",
    alt: "Starlit Night",
    caption: "Counting stars while wrapped in your warm hugs.",
    date: "January 2026",
    location: "Under the Night Sky",
    aspectRatio: "tall",
  },
  {
    id: "5",
    src: "/images/WhatsApp Image 2026-08-01 at 3.17.06 PM.jpeg",
    alt: "Unforgettable Moments",
    caption: "Every single day with you is my absolute favorite day.",
    date: "February 2026",
    location: "Our Universe",
    aspectRatio: "square",
  },
  {
    id: "6",
    src: "/images/WhatsApp Image 2026-08-01 at 3.17.23 PM.jpeg",
    alt: "Forever & Always",
    caption: "My heart belonged to you on October 12, 2025, and forever will.",
    date: "Forever",
    location: "Sarthak & Vibha",
    aspectRatio: "wide",
  },
  {
    id: "7",
    src: "/images/WhatsApp Image 2026-08-01 at 3.17.41 PM.jpeg",
    alt: "Pure Happiness",
    caption: "Your laughter is my favorite sound in the world.",
    date: "2026",
    location: "With You",
    aspectRatio: "tall",
  },
  {
    id: "8",
    src: "/images/WhatsApp Image 2026-08-01 at 3.23.06 PM.jpeg",
    alt: "Special Moments",
    caption: "Creating memories that I will treasure for a lifetime.",
    date: "2026",
    location: "Together Forever",
    aspectRatio: "square",
  },
  {
    id: "9",
    src: "/images/WhatsApp Image 2026-08-01 at 3.23.07 PM.jpeg",
    alt: "Sweet Smiles",
    caption: "Looking into your eyes and seeing my whole future.",
    date: "2026",
    location: "Our Journey",
    aspectRatio: "wide",
  },
  {
    id: "10",
    src: "/images/WhatsApp Image 2026-08-01 at 3.23.08 PM.jpeg",
    alt: "Forever Vibha",
    caption: "You are the best thing that ever happened to me.",
    date: "Always",
    location: "In My Heart",
    aspectRatio: "tall",
  },
];
