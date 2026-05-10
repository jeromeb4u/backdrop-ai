# BackdropAI - Specification

## 1. Concept & Vision

BackdropAI replaces expensive, tedious green screens with one-click AI precision. Video creators upload footage, the AI removes or swaps backgrounds instantly, and they pick from a library of trending b-roll backdrops for a polished, professional look. The landing page feels like the tool itself: clean, fast, and visual-first.

## 2. Design Language

**Aesthetic:** Minimal, premium tool feel. Light background with dark text. Violet accents signal creativity. Clean lines, generous whitespace, visual demonstrations over text walls.

**Colors:**
- Background: #f9fafb
- Surface: #ffffff
- Border: #e5e7eb
- Primary: #1f2937 (dark gray)
- Secondary: #7c3aed (violet)
- Success: #16a34a
- Text: #111827
- Muted: #6b7280

**Typography:** Inter (Google Fonts), fallback sans-serif

**Spatial System:** Generous padding, card-based layouts, subtle shadows

**Motion:** Subtle entrance animations, hover lifts on cards, smooth transitions (CSS only)

**Visual Assets:** Lucide React icons, inline SVG illustrations, gradient overlays for hero

## 3. Layout & Structure

- **NavBar:** Logo | Features | Gallery | Pricing | Try Free CTA
- **Hero:** Centered headline, sub-headline, CTA button, floating preview mockup
- **Backdrop Preview:** 3-step animated mockup showing upload → AI processing → result
- **Features Grid:** 6 cards in 2-3 column responsive grid
- **How It Works:** 3-step horizontal flow with icons
- **Stats Bar:** 3 key metrics in a horizontal strip
- **Testimonials:** 3 creator cards with stats
- **Pricing:** 3-column pricing cards (Starter/Growth/Pro)
- **CTA:** Centered call-to-action section
- **Footer:** Links + copyright

## 4. Features & Interactions

- Responsive nav with mobile hamburger (CSS-only toggle)
- Hero CTA scrolls or links to pricing
- "Try Free" opens signup / scrolls to pricing
- Pricing cards have hover elevation effect
- CTA button has violet gradient
- Smooth scroll behavior

## 5. Component Inventory

- **Navbar:** Logo text, nav links, CTA button. Sticky, subtle shadow on scroll.
- **Hero:** Large headline, sub-headline, primary CTA, decorative gradient background
- **BackdropPreview:** 3-panel mock showing the workflow
- **FeatureCard:** Icon + title + description, hover shadow lift
- **HowItWorks:** Numbered steps with connecting line
- **StatsBar:** 3 stats with large numbers and labels
- **TestimonialCard:** Avatar placeholder, quote, name, follower count
- **PricingCard:** Tier name, price, feature list, CTA. Highlighted tier (Growth) has violet border
- **Footer:** 4-column links + copyright

## 6. Technical Approach

- **Framework:** Next.js 15 App Router
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 (using `@import "tailwindcss"` and `@theme {}`)
- **Icons:** Lucide React
- **Font:** Inter via Google Fonts (next/font/google)
- **Deployment:** Vercel (auto-detected)
- **No backend required** — static marketing landing page

## 7. Pricing Tiers

| Tier | Price | Features |
|------|-------|---------|
| Starter | $0/mo | 5 edits/mo |
| Growth | $15/mo | 50 edits/mo, b-roll library, custom backgrounds |
| Pro | $35/mo | Unlimited, video support, batch processing, commercial rights |