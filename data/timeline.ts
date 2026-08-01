export interface TimelineItem {
  id: string;
  date: string;
  title: string;
  description: string;
  image: string;
  location?: string;
}

export const timelineData: TimelineItem[] = [
  {
    id: "1",
    date: "October 12, 2025",
    title: "The Magical Beginning",
    description: "The unforgettable day Sarthak & Vibha first met. Sparks flew instantly and everything changed forever.",
    image: "/images/WhatsApp Image 2026-08-01 at 3.14.12 PM.jpeg",
    location: "Our Special Spot",
  },
  {
    id: "2",
    date: "November 2025",
    title: "Endless Conversations & Sweet Smiles",
    description: "Hours felt like seconds as we talked about everything under the stars, getting lost in each other's laughter.",
    image: "/images/WhatsApp Image 2026-08-01 at 3.14.30 PM.jpeg",
    location: "Cozy Corner",
  },
  {
    id: "3",
    date: "December 2025",
    title: "Our First Winter Together",
    description: "Wrapped in warm blankets, making unforgettable memories, and knowing my heart belongs to Vibha.",
    image: "/images/WhatsApp Image 2026-08-01 at 3.14.50 PM.jpeg",
    location: "Home & Warm Hugs",
  },
  {
    id: "4",
    date: "February 2026",
    title: "Under the Moonlit Sky",
    description: "Holding your hand tightly, feeling the happiest I have ever been in my entire life.",
    image: "/images/WhatsApp Image 2026-08-01 at 3.15.17 PM.jpeg",
    location: "City Lights",
  },
  {
    id: "5",
    date: "Today & Forever",
    title: "Walking Into Forever",
    description: "Side by side, hand in hand, facing every adventure of life together with eternal love.",
    image: "/images/WhatsApp Image 2026-08-01 at 3.15.43 PM.jpeg",
    location: "Sarthak & Vibha's World",
  },
];
