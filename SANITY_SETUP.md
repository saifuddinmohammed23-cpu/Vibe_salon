# Vibe Unisex Salon - Sanity CMS Setup Guide

## Project Configuration

The project is already configured with your Sanity project:
- **Project ID**: `6mtnhi0x`
- **Dataset**: `production`

## Project Structure

```
├── src/                          # Main Vite React app
│   ├── lib/
│   │   ├── sanity.ts            # Sanity client configuration
│   │   └── sanityApi.ts         # API functions to fetch content
│   ├── types/
│   │   └── sanity.ts            # TypeScript types for Sanity content
│   └── App.tsx                   # Main app with Sanity data fetching
├── sanity-studio/                # Sanity Studio (standalone)
│   ├── package.json
│   ├── sanity.config.ts         # Sanity Studio configuration
│   └── sanity.json              # Sanity CLI config
└── .env                          # Environment variables
```

## Quick Start

### 1. Run the Main Website

```bash
npm run dev
```

The website will fetch content from Sanity when configured. If Sanity content is not available, fallback data is used.

### 2. Run Sanity Studio (Separate)

To manage content in Sanity, run the studio separately:

```bash
cd sanity-studio
npm install
npm run dev
```

This will open Sanity Studio at `http://localhost:3333` where you can:
- Add/edit site settings
- Manage service categories and services
- Upload gallery images
- Add testimonials
- And more...

## Sanity Schemas

The following content types are configured:

| Schema | Description |
|--------|-------------|
| **siteSettings** | Global site configuration (title, address, phone, rating, etc.) |
| **serviceCategory** | Service categories (Hair, Beauty, Nails, Bridal, Skin Care) |
| **service** | Individual services with pricing, descriptions, icons |
| **pricingPackage** | Service bundles/packages |
| **staff** | Team member profiles |
| **galleryItem** | Gallery images with categories |
| **testimonial** | Customer reviews with ratings |
| **offer** | Special promotions and discounts |
| **whyChooseUsItem** | Feature cards for "Why Choose Us" section |

## Content to Add in Sanity Studio

### 1. Site Settings (First Priority)
Create ONE document with all site settings:
- Title: "Vibe Unisex Salon"
- Description, Address, Phone, Email, WhatsApp
- Rating: 4.9, Happy Clients: 2800, Experience: 8
- Upload hero and about images
- Add social media links

### 2. Service Categories
Create 5 categories:
- Hair (icon: Scissors)
- Beauty (icon: Flower2)
- Nails (icon: HandMetal)
- Bridal (icon: Crown)
- Skin Care (icon: Heart)

### 3. Services
Under each category, add services with:
- Name, Description
- Icon (use Lucide icon names)
- Starting price
- Duration

### 4. Gallery Items
Upload images for:
- Hair transformations
- Hair coloring
- Bridal makeup
- Salon interiors
- Happy clients

### 5. Testimonials
Add customer reviews with ratings (1-5 stars)

### 6. Why Choose Us Items
Add 8 feature cards with icons

## Icon Reference

The following Lucide icons are supported:
- Scissors, Sparkles, Palette, Droplets, Crown
- Flower2, HandMetal, Heart, Users, Award
- Shield, HeartHandshake, TrendingUp, Headphones, Leaf

## Deploy Sanity Studio

To deploy Sanity Studio to a public URL:

```bash
cd sanity-studio
npm run deploy
```

This will deploy to: `https://vibe-salon-studio.sanity.studio`

## CORS Configuration

Make sure to add your domains to Sanity's CORS settings:
1. Go to https://www.sanity.io/manage/project/6mtnhi0x
2. Settings → API → CORS origins
3. Add:
   - `http://localhost:5173` (Vite dev server)
   - Your production domain

## Troubleshooting

### Content Not Loading?
1. Check that `VITE_SANITY_PROJECT_ID=6mtnhi0x` is in `.env`
2. Verify content exists in Sanity Studio
3. Check browser console for CORS errors
4. Ensure you've added CORS origins in Sanity dashboard

### Studio Build Fails?
The website will continue to work with fallback data even if Sanity is not configured. The fallback data is defined in `src/App.tsx`.

## API Reference

All API functions are in `src/lib/sanityApi.ts`:

```typescript
import {
  getSiteSettings,
  getServices,
  getServiceCategories,
  getGalleryItems,
  getTestimonials,
  getStaffMembers,
  getActiveOffers,
  getWhyChooseUsItems,
  getAllContent,  // Fetches everything at once
} from './lib/sanityApi';
```
