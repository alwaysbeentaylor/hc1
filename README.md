# Hope Connects - Premium Lead Generation Site

A sophisticated, single-page lead generation website built with Next.js 14, TypeScript, and handcrafted CSS. Features elegant animations, parallax effects, and seamless Telegram integration for lead capture.

## 🚀 Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Handcrafted CSS with CSS Modules (Tailwind/SCSS disabled)
- **Fonts:** Playfair Display (headings) + Inter (body) via `next/font`
- **Animations:** IntersectionObserver API for scroll-triggered reveals
- **Form Submission:** Telegram Bot API integration

## 📁 Project Structure

```
├── app/
│   ├── api/
│   │   └── contact/
│   │       └── route.ts          # Telegram API endpoint
│   ├── components/
│   │   ├── Navigation.tsx         # Fixed navigation bar
│   │   ├── Hero.tsx              # Parallax hero section
│   │   ├── ServiceCards.tsx      # Services grid
│   │   ├── USP.tsx               # Unique selling points
│   │   ├── PortfolioGrid.tsx    # Portfolio showcase
│   │   ├── Testimonials.tsx      # Client testimonials
│   │   ├── ContactForm.tsx       # Lead capture form
│   │   └── Footer.tsx            # Site footer
│   ├── layout.tsx                 # Root layout with fonts & SEO
│   ├── page.tsx                   # Main page composition
│   └── globals.css                # Global styles & CSS variables
├── hooks/
│   └── useReveal.ts              # IntersectionObserver hook
└── package.json
```

## 🎨 Design Features

- **Color Palette:** Charcoal (#1a1a1a), Gold (#d4af37), Off-white (#f8f6f0)
- **Typography:** Large, elegant headings with Playfair Display
- **Animations:** Fade-in on scroll, parallax hero, hover reveals
- **Responsive:** Mobile-first design with breakpoints at 768px and 1024px
- **Interactions:** Smooth scrolling, gold gradient CTAs, portfolio overlays

## 🔧 Setup & Installation

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation Steps

1. **Clone the repository** (or navigate to the project directory)

2. **Install dependencies:**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Set up environment variables:**

   Create a `.env.local` file in the root directory:

   ```env
   TELEGRAM_BOT_TOKEN=your_bot_token_here
   TELEGRAM_CHAT_ID=your_chat_id_here
   ```

   **How to get Telegram credentials:**
   
   - **Bot Token:** 
     1. Open Telegram and search for [@BotFather](https://t.me/botfather)
     2. Send `/newbot` and follow the instructions
     3. Copy the token provided
   
   - **Chat ID:**
     1. Start a conversation with your bot
     2. Send a message to your bot
     3. Visit: `https://api.telegram.org/bot<YOUR_BOT_TOKEN>/getUpdates`
     4. Find the `chat.id` value in the response

4. **Run the development server:**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

5. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Build for Production

```bash
npm run build
npm start
```

## 📝 Features

### Navigation
- Fixed navigation bar with smooth scroll anchors
- Transparent background that becomes opaque on scroll
- Gold accent hover effects

### Hero Section
- Parallax background effect
- Large, impactful typography
- Dual CTA buttons (primary gold gradient + secondary outline)

### Services
- Grid layout with hover animations
- Icon-based visual hierarchy
- Responsive card system

### Unique Selling Points
- Dark section with gold accents
- Numbered items with fade-in delays
- Glassmorphism effects

### Portfolio
- Image grid with hover overlays
- Category badges
- Smooth reveal animations

### Testimonials
- Authentic, detailed client feedback
- Star ratings
- Dark theme with gold highlights

### Contact Form
- Client-side validation
- Service dropdown selection
- Loading states with spinner
- Success/error messaging
- Telegram integration for submissions

## 🎯 SEO & Metadata

- Comprehensive meta tags in `app/layout.tsx`
- Open Graph tags for social sharing
- Twitter Card support
- Semantic HTML structure

## 🔍 Testing Checklist

- [ ] Responsive design (mobile, tablet, desktop)
- [ ] Smooth scroll navigation
- [ ] Fade-in animations on scroll
- [ ] Parallax hero effect
- [ ] Portfolio hover overlays
- [ ] Form validation
- [ ] Form submission to Telegram
- [ ] Loading states
- [ ] Error handling

## 🛠️ Customization

### Colors
Edit CSS custom properties in `app/globals.css`:
```css
:root {
  --color-charcoal: #1a1a1a;
  --color-gold: #d4af37;
  --color-off-white: #f8f6f0;
}
```

### Content
- Update services in `app/components/ServiceCards.tsx`
- Modify testimonials in `app/components/Testimonials.tsx`
- Edit portfolio items in `app/components/PortfolioGrid.tsx`

### Fonts
Fonts are configured in `app/layout.tsx` using `next/font`. To change fonts, update the imports and variable names.

## 🚀 Deployment to Vercel

This project is ready for deployment on Vercel. Follow these steps:

### Automatic Deployment (Recommended)

1. **Connect your GitHub repository to Vercel:**
   - Go to [vercel.com](https://vercel.com) and sign in
   - Click "Add New Project"
   - Import the repository: `alwaysbeentaylor/hc1`
   - Vercel will automatically detect Next.js

2. **Configure Environment Variables:**
   In your Vercel project settings, add these environment variables:
   - `TELEGRAM_BOT_TOKEN` - Your Telegram bot token
   - `TELEGRAM_CHAT_ID` - Your Telegram chat ID

3. **Deploy:**
   - Click "Deploy"
   - Vercel will automatically build and deploy your site
   - Your site will be live at `https://your-project.vercel.app`

### Manual Deployment

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# For production deployment
vercel --prod
```

### Vercel Configuration

The project includes a `vercel.json` file with optimal settings:
- Framework: Next.js (auto-detected)
- Build command: `npm run build`
- Region: Amsterdam (ams1) for optimal performance in Europe

## 📄 License

This project is private and proprietary.

## 🤝 Support

For questions or issues, please contact the development team.

---

Built with ❤️ by Hope Connects


