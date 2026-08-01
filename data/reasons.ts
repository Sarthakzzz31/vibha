export interface ReasonItem {
  id: number;
  title: string;
  description: string;
  category?: "personality" | "memories" | "little-things" | "future";
}

const customReasons = [
  "The way your eyes crinkle with pure joy whenever you laugh out loud.",
  "How you make even a simple grocery trip feel like an exciting adventure.",
  "Your kindness toward everyone you meet.",
  "The warm, safe feeling I get whenever you hold my hand.",
  "Your adorable smile when you first wake up in the morning.",
  "How deeply you care about the people you love.",
  "Your silly jokes that never fail to make me smile.",
  "The gentle tone of your voice when you speak softly to me.",
  "How you remember the smallest details about things I love.",
  "The way you hug me tightly and refuse to let go first.",
  "Your incredible passion and determination for your dreams.",
  "How comfortable we can be in complete silence together.",
  "Your cute happy dance whenever you eat your favorite food.",
  "The way you light up every room you walk into.",
  "How you always know how to comfort me when I'm stressed.",
  "Your unconditional patience with me.",
  "The way your hair smells after a fresh shower.",
  "How you look at me like I'm the only person in the world.",
  "Your beautiful handwriting and thoughtful notes.",
  "How we can talk for hours without ever running out of things to say.",
];

export const reasonsData: ReasonItem[] = Array.from({ length: 100 }, (_, i) => {
  const customDesc = customReasons[i % customReasons.length];
  const categories: ("personality" | "memories" | "little-things" | "future")[] = [
    "personality",
    "memories",
    "little-things",
    "future",
  ];
  return {
    id: i + 1,
    title: `Reason #${i + 1}`,
    description: i < customReasons.length ? customDesc : `${customDesc} (And ${i + 1} more reasons why you are my world!)`,
    category: categories[i % categories.length],
  };
});
