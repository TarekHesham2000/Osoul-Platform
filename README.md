# ══════════════════════════════════════════════════════════════
# OSOUL PLATFORM — Complete Deployment Guide
# منصة أصول - دليل النشر الكامل
# ══════════════════════════════════════════════════════════════

## Tech Stack
- **Frontend**: Next.js 14 (App Router) + Tailwind CSS
- **Backend**: Node.js + Express.js
- **Database**: MongoDB Atlas
- **Cache**: Redis (optional, for price caching)
- **Media**: Cloudinary (article images)
- **PWA**: next-pwa
- **Deployment**: Vercel (frontend) + Railway/Render (backend)

---

## 1. Environment Variables

### Backend (.env)
```
NODE_ENV=production
PORT=5000
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/osoul
JWT_SECRET=your-super-secret-jwt-key-min-32-chars
JWT_EXPIRES_IN=1h
FRONTEND_URL=https://osoul.finance

# Price Data APIs
METAL_API_KEY=your_metalpriceapi_key       # metalpriceapi.com (~$9/mo)
FX_API_KEY=your_exchangerate_key           # exchangerate-api.com (free tier: 1500 req/mo)
COINGECKO_API_KEY=optional_for_pro         # Free tier: 30 req/min

# Media
CLOUDINARY_CLOUD_NAME=your_cloud
CLOUDINARY_API_KEY=your_key
CLOUDINARY_API_SECRET=your_secret
```

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=https://api.osoul.finance
NEXT_PUBLIC_ADSENSE_ID=ca-pub-XXXXXXXXXXXXXXXX
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

---

## 2. Installation

```bash
# Clone
git clone https://github.com/yourorg/osoul-platform.git
cd osoul-platform

# Backend
cd backend
npm install
npm run dev          # Development
npm start            # Production

# Frontend
cd ../frontend
npm install
npm run dev          # Development (localhost:3000)
npm run build        # Production build
npm start
```

---

## 3. Database Setup (MongoDB Atlas)

```javascript
// Create indexes (run in MongoDB Compass or Atlas)
db.prices.createIndex({ symbol: 1 }, { unique: true })
db.prices.createIndex({ lastUpdated: -1 })

db.articles.createIndex({ slug: 1 }, { unique: true })
db.articles.createIndex({ category: 1, createdAt: -1 })
db.articles.createIndex({ isPublished: 1, createdAt: -1 })

// Seed admin user
db.admins.insertOne({
  username: "admin",
  password: "$2b$12$...", // bcrypt hash of your password
  role: "super_admin",
  createdAt: new Date()
})
```

---

## 4. API Endpoints Reference

### Prices
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | /api/prices | No | Get all current prices |
| GET | /api/prices/:symbol | No | Get single asset price |
| PATCH | /api/prices/:symbol | JWT | Manual price override |
| PATCH | /api/prices/mode/toggle | JWT | Toggle auto/manual mode |

### Articles
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | /api/articles | No | List articles (paginated) |
| GET | /api/articles/:slug | No | Single article |
| POST | /api/articles | JWT | Create article |
| PUT | /api/articles/:id | JWT | Update article |
| DELETE | /api/articles/:id | JWT | Delete article |

### Auth
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | /api/auth/login | No | Admin login → JWT |
| POST | /api/auth/refresh | JWT | Refresh token |

---

## 5. AdSense Integration

Three reserved placements (configure in Google AdSense):

```tsx
// 1. Header Leaderboard (728×90 / Responsive)
<div id="adsense-leaderboard-top">
  <ins className="adsbygoogle"
    data-ad-client="ca-pub-XXXX"
    data-ad-slot="YYYYYYYY"
    data-ad-format="auto"
    data-full-width-responsive="true" />
</div>

// 2. In-Article (between paragraph 3 and 4)
// Inject in article renderer after 3rd </p> tag

// 3. Sidebar Sticky (300×600)
<div id="adsense-sidebar" style={{ position: 'sticky', top: '80px' }}>
  <ins ... data-ad-format="vertical" />
</div>
```

---

## 6. SEO Checklist

- [x] Dynamic `sitemap.xml` (Next.js app/sitemap.ts)
- [x] `robots.txt` (blocks /admin, /api)
- [x] JSON-LD: `NewsArticle` schema on article pages
- [x] JSON-LD: `ExchangeRateSpecification` on prices page
- [x] Open Graph meta tags (og:title, og:image, og:description)
- [x] Arabic `hreflang` tags
- [x] Canonical URLs on all pages
- [x] WebP image format (Next.js Image component)
- [x] Core Web Vitals: LCP < 2.5s target

---

## 7. PWA Setup

```bash
# Install next-pwa
npm install next-pwa

# Icons required (generate at realfavicongenerator.net):
public/icons/icon-72.png
public/icons/icon-96.png
public/icons/icon-128.png
public/icons/icon-144.png
public/icons/icon-152.png
public/icons/icon-192.png   ← maskable
public/icons/icon-384.png
public/icons/icon-512.png   ← maskable
```

---

## 8. Deployment

### Frontend → Vercel
```bash
vercel --prod
# Set env vars in Vercel dashboard
```

### Backend → Railway
```bash
railway up
# Set env vars in Railway dashboard
# Enable auto-deploy from GitHub
```

### MongoDB → Atlas
- Cluster: M10 ($57/mo) minimum for production
- Enable Atlas Search for article full-text search
- Configure IP whitelist for Railway/Vercel IPs

---

## 9. Monitoring

```javascript
// Add to cron/priceUpdater.js for uptime tracking
const { Webhook } = require("discord-webhook-node");
const hook = new Webhook(process.env.DISCORD_WEBHOOK);

// Alert on API failure
if (apiError) {
  hook.send(`🚨 Osoul: Price API failed at ${new Date().toISOString()}`);
}
```

---

## 10. Performance Targets

| Metric | Target | Tool |
|--------|--------|------|
| LCP | < 2.5s | PageSpeed Insights |
| FID | < 100ms | Chrome DevTools |
| CLS | < 0.1 | Web Vitals extension |
| TTFB | < 800ms | GTmetrix |
| Lighthouse Score | > 90 | Lighthouse CI |

---

*منصة أصول - جميع الحقوق محفوظة 2026*
