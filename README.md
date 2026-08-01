# For Her ❤️ - Cinematic Romantic Web Application

"For Her ❤️" is an award-winning, luxury cinematic romantic website built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **GSAP**, and **Lenis** for ultra-smooth scrolling.

---

## 🌟 Key Features

- **💖 Loading Screen**: Animated pulsing heart, heartbeat, progress bar, and smooth fade transition.
- **✨ Hero Section**: Fullscreen interactive particle background, customizable titles, and scroll indicator.
- **⏳ Live Relationship Counter**: Calculates years, months, days, hours, minutes, and seconds in real-time.
- **📖 Interactive Timeline**: Horizontal scrolling timeline on desktop & vertical on mobile with a full detail modal.
- **🖼️ Masonry Photo Gallery**: Pinterest-style photo grid with a lightbox modal, captions, locations, and keyboard navigation.
- **💌 100 Reasons I Love You**: Glassmorphic cards with search filtering and a random reason picker button.
- **✉️ Digital Opening Envelope**: Realistic folding envelope opening into a handwritten letter with Great Vibes signature.
- **🧩 Couples Memory Quiz**: Interactive memory challenge with confetti bursts and score tracking.
- **🪙 Scratch Card Surprise**: HTML5 canvas scratch card with custom secret reward reveal and confetti.
- **🏺 Magical Wish Jar**: Interactive glass jar drawing randomized future promises without repetition.
- **🎵 Floating Music Player**: Non-intrusive bottom-right audio player with track progress, volume control, and manual activation.
- **🔐 Secret Password Vault**: Protected surprise modal with password prompt and hidden polaroids.
- **🎥 Video Message Frame**: Custom romantic video player frame with ambient background glow.
- **🎆 Grand Cinematic Ending**: Night sky with rising lanterns, starry canvas, heart explosion, fade-to-black, and closing credits.
- **🎮 Secret Easter Eggs**:
  - **Konami Code** (`↑ ↑ ↓ ↓ ← → ← → B A`): Unlocks gamer cheat code modal.
  - **Press 'H'**: Triggers a shower of raining hearts.
  - **Click Hero Title 7 Times**: Unlocks hidden secret message.
  - **Double Click Moon**: Triggers starburst confetti.

---

## 🚀 Quick Setup & Local Development

1. **Clone & Install Dependencies**:
   ```bash
   git clone <repository-url>
   cd for-her
   npm install
   ```

2. **Run Development Server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

3. **Production Build & Verification**:
   ```bash
   npm run build
   ```

---

## 🛠️ Easy Customization Guide

All editable content is centralized inside `config/` and `data/` files:

### 1. Site Config & Personalization (`config/site.ts`)
Edit `config/site.ts` to customize names, anniversary date, secret password, and media files:
```typescript
export const siteConfig = {
  yourName: "Your Name",
  herName: "Her Name",
  herNickname: "Sweetheart",
  anniversaryDate: "2023-01-01T00:00:00", // ISO format YYYY-MM-DDTHH:mm:ss
  secretPassword: "love",
  scratchReward: "🎁 1x Midnight Drive + Dessert",
  musicFile: "/music/romantic-bg.mp3",
  videoFile: "/videos/romantic-message.mp4",
  ...
};
```

### 2. Customizing Data Content
- **Timeline Milestones**: Edit `data/timeline.ts` to add your key relationship dates and images.
- **Photo Gallery**: Edit `data/gallery.ts` to update your favorite photos and captions.
- **100 Reasons**: Edit `data/reasons.ts` to personalize all 100 love reasons.
- **Memory Quiz**: Edit `data/quiz.ts` to update your couple memory questions.
- **Wish Jar Promises**: Edit `data/wishes.ts` to add custom wishes.
- **Love Letter**: Edit `data/loveLetter.ts` to write your handwritten letter.

### 3. Replacing Assets
- **Images**: Place your high-resolution photos in `public/images/`.
- **Music**: Place your background audio track in `public/music/` and update `musicFile` in `config/site.ts`.
- **Video**: Place your video message in `public/videos/` and update `videoFile` in `config/site.ts`.

---

## ☁️ Deployment on Vercel

1. Push your code to GitHub / GitLab / Bitbucket.
2. Log in to [Vercel](https://vercel.com).
3. Click **"New Project"** and select your repository.
4. Framework Preset will automatically detect **Next.js**.
5. Click **Deploy**. Your romantic website will be live in under 60 seconds!
