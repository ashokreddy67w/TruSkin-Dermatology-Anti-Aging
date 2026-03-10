# TruSkin Dermatology — Next.js Website

Production-grade Next.js website for **TruSkin Dermatology Lasers & Anti-Aging Clinic**, Madhapur, Hyderabad.

---

## Tech Stack

- **Next.js 14** — App Router
- **TypeScript** — Full type safety
- **Tailwind CSS** — Utility-first styling with custom clinical palette
- **Lucide React** — Icon system
- **Google Fonts** — Cormorant Garamond (display) + DM Sans (body)

---

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Set up environment variables
cp .env.local.example .env.local
# Edit .env.local with real values

# 3. Run development server
npm run dev

# 4. Build for production
npm run build
npm start
```

---

## Project Structure

```
truskin/
├── app/                     # Next.js App Router pages
│   ├── layout.tsx            # Root layout (Navbar + Footer + JSON-LD)
│   ├── page.tsx              # Home page
│   ├── about/page.tsx        # Doctor profile page
│   ├── services/page.tsx     # All services page
│   ├── contact/page.tsx      # Contact & map page
│   ├── sitemap.ts            # Auto-generated sitemap
│   ├── robots.ts             # robots.txt
│   └── not-found.tsx         # 404 page
│
├── components/
│   ├── sections/             # Full-width page sections
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── HeroSection.tsx
│   │   ├── TrustBar.tsx
│   │   ├── DoctorProfile.tsx
│   │   ├── ServicesOverview.tsx
│   │   ├── ServiceCategoryBlock.tsx
│   │   ├── WhyChooseUs.tsx
│   │   ├── TestimonialsSection.tsx
│   │   ├── ClinicInfo.tsx
│   │   └── AppointmentCTA.tsx
│   ├── ui/                   # Reusable UI primitives
│   │   ├── Button.tsx
│   │   ├── Badge.tsx
│   │   ├── StarRating.tsx
│   │   ├── SectionHeader.tsx
│   │   └── ContactCard.tsx
│   └── index.ts              # Barrel exports
│
├── data/                     # Content as typed data (CMS-ready)
│   ├── clinic.ts             # Clinic & doctor info
│   ├── services.ts           # All services by category
│   └── testimonials.ts       # Patient reviews
│
├── lib/
│   ├── utils.ts              # Helper functions + JSON-LD generator
│   └── metadata.ts           # SEO metadata helpers
│
├── styles/
│   └── globals.css           # Global styles, tokens, Tailwind base
│
└── public/
    ├── images/               # Doctor photos, OG image, favicons
    └── fonts/                # Optional self-hosted fonts
```

---

## Customisation Checklist

### Required before launch:

- [ ] Replace `clinic.contact.phone` in `data/clinic.ts`
- [ ] Replace `clinic.contact.whatsapp` in `data/clinic.ts`
- [ ] Replace `clinic.contact.email` in `data/clinic.ts`
- [ ] Replace `clinic.contact.bookingUrl` with real booking URL (Calendly, Practo, etc.)
- [ ] Replace `clinic.address.mapEmbedUrl` with real Google Maps embed URL
- [ ] Replace `clinic.address.googleMapsUrl` with real Google Maps link
- [ ] Add doctor photo at `public/images/dr-harika-ramisetty.jpg` and uncomment `<Image>` in components
- [ ] Replace placeholder testimonials with real verified reviews
- [ ] Add OG image at `public/og-image.jpg` (1200×630px)
- [ ] Update Google verification token in `lib/metadata.ts`
- [ ] Set `NEXT_PUBLIC_SITE_URL` in `.env.local`
- [ ] Update social media URLs in `data/clinic.ts`

### Optional enhancements:

- [ ] Add Google Analytics (`NEXT_PUBLIC_GA_MEASUREMENT_ID`)
- [ ] Connect contact form to email/WhatsApp API
- [ ] Add blog/articles section
- [ ] Add before/after gallery (with patient consent)
- [ ] Integrate booking widget (Calendly, Practo, etc.)
- [ ] Add multilingual support (Telugu)

---

## Brand Palette

| Token          | Value     | Usage                        |
|----------------|-----------|------------------------------|
| `teal-600`     | `#1f7878` | Primary CTAs, icons          |
| `teal-950`     | `#072626` | Hero, dark sections          |
| `teal-300`     | `#7bcdcd` | Accent on dark backgrounds   |
| `sand-50`      | `#fdfcf9` | Page background              |
| `sand-300`     | `#ddd1b3` | Decorative accents           |
| `neutral-900`  | `#18181b` | Body text                    |
| `neutral-500`  | `#71717a` | Muted text                   |

---

## SEO Notes

- JSON-LD `Dermatologist` schema auto-generated in root layout
- Page-level metadata via `lib/metadata.ts`
- `sitemap.xml` auto-generated via `app/sitemap.ts`
- `robots.txt` auto-generated via `app/robots.ts`
- All images should have descriptive `alt` attributes
- `lang="en-IN"` set on `<html>`

---

## Deployment

Recommended: **Vercel** (zero-config Next.js deployment)

```bash
npx vercel --prod
```

Or deploy to any Node.js host supporting Next.js 14.

---

## License

Private use only. Not for redistribution.
