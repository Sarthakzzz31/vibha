export interface WishItem {
  id: string;
  wish: string;
  category: string;
}

export const wishesData: WishItem[] = [
  {
    id: "1",
    wish: "A cozy cabin getaway under starry night skies.",
    category: "Travel",
  },
  {
    id: "2",
    wish: "Cook a 5-course gourmet dinner together from scratch.",
    category: "Adventure",
  },
  {
    id: "3",
    wish: "Watch the sunrise over the ocean, wrapped in a blanket.",
    category: "Romance",
  },
  {
    id: "4",
    wish: "Build a home filled with warmth, endless laughter, and love.",
    category: "Future",
  },
];
