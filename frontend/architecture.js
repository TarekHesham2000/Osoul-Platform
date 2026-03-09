/**
 * OSOUL PLATFORM — Next.js 14 Frontend Architecture
 * ═══════════════════════════════════════════════════
 * File structure and key implementation files
 */

// ════════════════════════════════════════════════════════════════════════════════
// PROJECT STRUCTURE
// ════════════════════════════════════════════════════════════════════════════════
/*
osoul-nextjs/
├── app/
│   ├── layout.tsx              ← Root layout (fonts, metadata, PWA meta)
│   ├── page.tsx                ← Homepage (SSR: prices + top 6 articles)
│   ├── prices/
│   │   └── page.tsx            ← Prices page
│   ├── news/
│   │   ├── page.tsx            ← News listing (ISR: 5min revalidate)
│   │   └── [slug]/
│   │       └── page.tsx        ← Article detail (SSG + JSON-LD)
│   ├── admin/
│   │   └── page.tsx            ← Admin dashboard (Client Component, JWT-gated)
│   ├── sitemap.ts              ← Dynamic sitemap.xml
│   └── robots.ts               ← robots.txt
├── components/
│   ├── ui/                     ← Pure UI components (no data fetching)
│   │   ├── PriceCard.tsx
│   │   ├── NewsCard.tsx
│   │   ├── PriceTicker.tsx
│   │   └── AdSenseSlot.tsx
│   ├── features/               ← Feature components (with hooks/logic)
│   │   ├── PriceGrid.tsx
│   │   ├── NewsInfiniteScroll.tsx
│   │   └── AdminPriceToggle.tsx
│   └── layout/
│       ├── Header.tsx
│       ├── Footer.tsx
│       └── MobileNav.tsx
├── lib/
│   ├── api.ts                  ← API client (TanStack Query fetchers)
│   ├── formatters.ts           ← Price/date formatting utilities
│   └── structured-data.ts     ← JSON-LD schema generators
├── hooks/
│   ├── usePrices.ts            ← TanStack Query hook for live prices
│   └── useInfiniteNews.ts     ← Infinite scroll hook
├── public/
│   ├── manifest.json           ← PWA manifest
│   ├── sw.js                   ← Service Worker
│   └── icons/                  ← PWA icon set
└── next.config.js
*/


// ════════════════════════════════════════════════════════════════════════════════
// FILE: app/layout.tsx — Root Layout
// ════════════════════════════════════════════════════════════════════════════════
/*
import type { Metadata, Viewport } from "next";
import { Cairo, Playfair_Display } from "next/font/google";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://osoul.finance"),
  title: { default: "أصول | أسعار الذهب والعملات", template: "%s | منصة أصول" },
  description: "تتبع أسعار الذهب والعملات الأجنبية في الوقت الفعلي مع آخر التحليلات الاقتصادية",
  keywords: ["أسعار الذهب", "سعر الدولار", "سعر اليورو", "اقتصاد مصر"],
  openGraph: {
    type: "website",
    locale: "ar_EG",
    siteName: "منصة أصول",
  },
  // WHY themeColor? PWA status bar matches our premium dark theme
  themeColor: "#070709",
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#D4AF37",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} ${playfair.variable}`}>
      <head>
        <link rel="apple-touch-icon" href="/icons/icon-192.png" />
      </head>
      <body>{children}</body>
    </html>
  );
}
*/


// ════════════════════════════════════════════════════════════════════════════════
// FILE: app/sitemap.ts — Dynamic SEO Sitemap
// WHY dynamic? New articles are published daily. Static sitemaps get stale.
// Next.js regenerates this at build + on-demand revalidation.
// ════════════════════════════════════════════════════════════════════════════════
/*
import { MetadataRoute } from "next";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://osoul.finance";

  // Fetch all published article slugs from API
  const articles = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/articles?fields=slug,updatedAt`)
    .then((r) => r.json())
    .catch(() => []);

  const staticPages: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: new Date(), changeFrequency: "hourly", priority: 1.0 },
    { url: `${baseUrl}/prices`, lastModified: new Date(), changeFrequency: "always", priority: 0.9 },
    { url: `${baseUrl}/news`, lastModified: new Date(), changeFrequency: "hourly", priority: 0.8 },
  ];

  const articlePages: MetadataRoute.Sitemap = articles.map((article: any) => ({
    url: `${baseUrl}/news/${article.slug}`,
    lastModified: new Date(article.updatedAt),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [...staticPages, ...articlePages];
}
*/


// ════════════════════════════════════════════════════════════════════════════════
// FILE: app/robots.ts
// ════════════════════════════════════════════════════════════════════════════════
/*
import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin/", "/api/"],
      },
    ],
    sitemap: "https://osoul.finance/sitemap.xml",
  };
}
*/


// ════════════════════════════════════════════════════════════════════════════════
// FILE: lib/structured-data.ts — JSON-LD Rich Snippets
// WHY JSON-LD? Google uses it to generate Rich Results in SERPs.
// Financial sites with FinancialQuote schema get price boxes directly in search.
// ════════════════════════════════════════════════════════════════════════════════
/*
export function generateNewsArticleSchema(article: {
  title: string;
  excerpt: string;
  slug: string;
  createdAt: string;
  updatedAt: string;
  featuredImage?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    "headline": article.title,
    "description": article.excerpt,
    "url": `https://osoul.finance/news/${article.slug}`,
    "datePublished": article.createdAt,
    "dateModified": article.updatedAt,
    "publisher": {
      "@type": "Organization",
      "name": "منصة أصول",
      "logo": {
        "@type": "ImageObject",
        "url": "https://osoul.finance/logo.png",
      },
    },
    ...(article.featuredImage && {
      "image": {
        "@type": "ImageObject",
        "url": article.featuredImage,
      },
    }),
  };
}

// WHY FinancialQuote schema? Gets Google "Gold Price" rich snippets in search
export function generateFinancialQuoteSchema(price: {
  assetName: string;
  symbol: string;
  currentPrice: number;
  currency: string;
  changePercentage: number;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "ExchangeRateSpecification",
    "currency": price.currency,
    "currentExchangeRate": {
      "@type": "UnitPriceSpecification",
      "price": price.currentPrice,
      "priceCurrency": "USD",
    },
    "name": price.assetName,
    "ticker": price.symbol,
    "priceChange": {
      "@type": "MonetaryAmount",
      "value": price.changePercentage,
    },
  };
}
*/


// ════════════════════════════════════════════════════════════════════════════════
// FILE: public/manifest.json — PWA Configuration
// ════════════════════════════════════════════════════════════════════════════════
const PWA_MANIFEST = {
  "name": "أصول - الذهب والعملات",
  "short_name": "أصول",
  "description": "أسعار الذهب والعملات الأجنبية في الوقت الفعلي",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#070709",
  "theme_color": "#D4AF37",
  "orientation": "portrait-primary",
  "lang": "ar",
  "dir": "rtl",
  "categories": ["finance", "news"],
  "icons": [
    { "src": "/icons/icon-72.png",   "sizes": "72x72",   "type": "image/png" },
    { "src": "/icons/icon-96.png",   "sizes": "96x96",   "type": "image/png" },
    { "src": "/icons/icon-128.png",  "sizes": "128x128", "type": "image/png" },
    { "src": "/icons/icon-144.png",  "sizes": "144x144", "type": "image/png" },
    { "src": "/icons/icon-152.png",  "sizes": "152x152", "type": "image/png" },
    { "src": "/icons/icon-192.png",  "sizes": "192x192", "type": "image/png", "purpose": "any maskable" },
    { "src": "/icons/icon-384.png",  "sizes": "384x384", "type": "image/png" },
    { "src": "/icons/icon-512.png",  "sizes": "512x512", "type": "image/png", "purpose": "any maskable" }
  ],
  "shortcuts": [
    {
      "name": "أسعار الذهب",
      "url": "/prices",
      "icons": [{ "src": "/icons/gold-shortcut.png", "sizes": "96x96" }]
    },
    {
      "name": "أسعار العملات",
      "url": "/prices#fx",
      "icons": [{ "src": "/icons/fx-shortcut.png", "sizes": "96x96" }]
    }
  ]
};


// ════════════════════════════════════════════════════════════════════════════════
// FILE: public/sw.js — Service Worker (Offline Caching)
// WHY? Users in areas with unstable internet (common in MENA markets)
// can still access the last-known prices when offline.
// ════════════════════════════════════════════════════════════════════════════════
/*
const CACHE_NAME = "osoul-v1";
const PRICE_CACHE = "osoul-prices-v1";
const NEWS_CACHE = "osoul-news-v1";

// Static shell assets (app structure)
const STATIC_ASSETS = ["/", "/prices", "/news", "/offline.html"];

// Install: pre-cache static shell
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_ASSETS))
  );
  self.skipWaiting();
});

// Activate: clean old caches
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((k) => ![CACHE_NAME, PRICE_CACHE, NEWS_CACHE].includes(k))
            .map((k) => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

// Fetch: Network-first for API (fresh data), Cache-first for static
self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);

  // Price API: Network-first with 3s timeout, fallback to cache
  if (url.pathname.startsWith("/api/prices")) {
    event.respondWith(
      Promise.race([
        fetch(event.request).then((res) => {
          const clone = res.clone();
          caches.open(PRICE_CACHE).then((c) => c.put(event.request, clone));
          return res;
        }),
        new Promise((_, reject) => setTimeout(() => reject(new Error("timeout")), 3000)),
      ]).catch(() => caches.match(event.request))
    );
    return;
  }

  // News API: Stale-while-revalidate (show cached, refresh in background)
  if (url.pathname.startsWith("/api/articles")) {
    event.respondWith(
      caches.open(NEWS_CACHE).then((cache) =>
        cache.match(event.request).then((cached) => {
          const fetchPromise = fetch(event.request).then((res) => {
            cache.put(event.request, res.clone());
            return res;
          });
          return cached || fetchPromise;
        })
      )
    );
    return;
  }

  // Static assets: Cache-first
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
*/


// ════════════════════════════════════════════════════════════════════════════════
// FILE: next.config.js
// ════════════════════════════════════════════════════════════════════════════════
/*
const withPWA = require("next-pwa")({
  dest: "public",
  register: true,
  skipWaiting: true,
  disable: process.env.NODE_ENV === "development",
  runtimeCaching: [
    {
      urlPattern: /^https:\/\/api\.osoul\.finance\/prices/,
      handler: "NetworkFirst",
      options: {
        cacheName: "osoul-prices",
        expiration: { maxAgeSeconds: 300 }, // 5 minutes
      },
    },
    {
      urlPattern: /^https:\/\/api\.osoul\.finance\/articles/,
      handler: "StaleWhileRevalidate",
      options: {
        cacheName: "osoul-news",
        expiration: { maxEntries: 50, maxAgeSeconds: 3600 },
      },
    },
  ],
});

module.exports = withPWA({
  images: {
    formats: ["image/webp", "image/avif"], // WHY? WebP = 30% smaller than JPEG = faster LCP score
    domains: ["res.cloudinary.com"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
  },
  experimental: {
    optimizeCss: true,
  },
  // WHY headers? Improves Core Web Vitals security score
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-DNS-Prefetch-Control", value: "on" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
        ],
      },
      {
        source: "/api/:path*",
        headers: [
          { key: "Cache-Control", value: "s-maxage=60, stale-while-revalidate=300" },
        ],
      },
    ];
  },
});
*/

module.exports = { PWA_MANIFEST };
