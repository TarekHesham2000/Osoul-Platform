/**
 * OSOUL PLATFORM - Full Financial Asset Architecture
 * Premium Dark Mode FinTech Platform
 * Gold #D4AF37 accent | Deep Slate backgrounds | White text
 *
 * This file: Complete interactive frontend demo
 * See /architecture/ folder for backend, DB schemas, PWA config
 */
"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import PropTypes from 'prop-types';
const API_KEY = "a70718307c660d152ca123c7c3501972"; // Replace with your actual API key
const BASE_URL = "https://api.metalpriceapi.com/v1/latest";
// ─── MOCK DATA ENGINE ──────────────────────────────────────────────────────────
// In production, replaced by live API calls via TanStack Query
const LoginForm = ({ setPage, setUser }) => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); // تصفير الأخطاء قبل البدء
    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      
      const data = await res.json();

      if (res.ok) {
        // 1. تخزين التوكن والبيانات في الـ LocalStorage
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user)); 
        
        // 2. تحديث الـ State فوراً
        setUser(data.user);
        
        // 3. التوجيه لصفحة الـ Dashboard
        setPage("dashboard");

        // نصيحة احترافية: إذا استمر الزر في الاختفاء، استخدم السطر القادم:
        // window.location.reload(); 
      } else {
        setError(data.message || "بيانات الدخول غير صحيحة");
      }
    } catch (err) {
      setError("تعذر الاتصال بالسيرفر، تأكد من تشغيل الـ Backend");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[80vh] px-4">
      <div className="w-full max-w-md bg-[#0f0f0f] border border-gold/20 p-8 rounded-3xl shadow-[0_0_50px_-12px_rgba(212,175,55,0.2)]">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold text-white mb-2">تسجيل <span className="text-gold">الدخول</span></h2>
          <p className="text-gray-400 text-sm">مرحباً بك مجدداً في منصة أصول</p>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/50 text-red-500 p-3 rounded-xl mb-6 text-sm text-center animate-pulse">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="email" className="text-gray-300 text-xs mb-2 block mr-1">البريد الإلكتروني</label>
            <input
            id="email"
              type="email"
              placeholder="example@mail.com"
              required
              className="w-full bg-[#1a1a1a] border border-white/5 p-4 rounded-xl text-white focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all placeholder:text-gray-600"
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>

          <div>
            <label htmlFor="password" className="text-gray-300 text-xs mb-2 block mr-1">كلمة المرور</label>
            <input
              id="password"
              type="password"
              placeholder="••••••••"
              required
              className="w-full bg-[#1a1a1a] border border-white/5 p-4 rounded-xl text-white focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all placeholder:text-gray-600"
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            />
          </div>

          <button
            type="submit"
            className="w-full bg-gold hover:bg-yellow-600 text-black font-black py-4 rounded-xl transition-all transform hover:scale-[1.02] active:scale-95 shadow-lg shadow-gold/10 mt-4"
          >
            دخول الحساب
          </button>
        </form>

        <p className="text-center text-gray-500 text-xs mt-8">
          ليس لديك حساب؟
          <button onClick={() => setPage("register")} className="text-gold hover:underline mr-1 font-bold">إنشاء حساب جديد</button>
        </p>
      </div>
    </div>
  );
};
LoginForm.propTypes = {
  setPage: PropTypes.func.isRequired,
  setUser: PropTypes.func.isRequired,
};
const MOCK_PRICES = [
  {
    id: 1,
    assetName: "ذهب 24 قيراط",
    assetNameEn: "Gold 24K",
    symbol: "XAU",
    currentPrice: 3245.80,
    changePercentage: 0.82,
    low24h: 3198.20,
    high24h: 3261.50,
    unit: "USD/oz",
    icon: "⊛",
    color: "#D4AF37",
  },
  {
    id: 2,
    assetName: "ذهب 21 قيراط",
    assetNameEn: "Gold 21K",
    symbol: "XAU21",
    currentPrice: 2839.95,
    changePercentage: 0.82,
    low24h: 2797.10,
    high24h: 2852.30,
    unit: "USD/oz",
    icon: "⊛",
    color: "#C9A227",
  },
  {
    id: 3,
    assetName: "دولار / جنيه",
    assetNameEn: "USD/EGP",
    symbol: "USDEGP",
    currentPrice: 49.85,
    changePercentage: -0.12,
    low24h: 49.70,
    high24h: 50.10,
    unit: "EGP",
    icon: "◈",
    color: "#4A9EFF",
  },
  {
    id: 4,
    assetName: "يورو / جنيه",
    assetNameEn: "EUR/EGP",
    symbol: "EUREGP",
    currentPrice: 54.32,
    changePercentage: 0.34,
    low24h: 54.10,
    high24h: 54.89,
    unit: "EGP",
    icon: "◈",
    color: "#4A9EFF",
  },
  {
    id: 5,
    assetName: "بيتكوين",
    assetNameEn: "Bitcoin",
    symbol: "BTC",
    currentPrice: 94250.00,
    changePercentage: 2.15,
    low24h: 91800.00,
    high24h: 95100.00,
    unit: "USD",
    icon: "₿",
    color: "#F7931A",
  },
  {
    id: 6,
    assetName: "فضة",
    assetNameEn: "Silver",
    symbol: "XAG",
    currentPrice: 32.48,
    changePercentage: -0.55,
    low24h: 32.10,
    high24h: 33.05,
    unit: "USD/oz",
    icon: "◎",
    color: "#A8A9AD",
  },
];

const MOCK_NEWS = [
  {
    id: 1,
    title: "الذهب يسجل مستويات قياسية جديدة في ظل المخاوف الجيوسياسية المتصاعدة",
    slug: "gold-record-highs-geopolitical-concerns",
    excerpt: "ارتفعت أسعار الذهب إلى مستويات لم تُشهد منذ عقود، مدفوعةً بتزايد التوترات الدولية وضعف الدولار الأمريكي في الأسواق العالمية.",
    category: "Gold",
    categoryAr: "ذهب",
    featuredImage: null,
    readTime: "3 دقائق",
    createdAt: "2026-03-07T09:30:00Z",
    views: 12840,
    hot: true,
  },
  {
    id: 2,
    title: "البنك المركزي المصري يُثبّت أسعار الفائدة للمرة الثالثة على التوالي",
    slug: "cbe-holds-interest-rates-third-time",
    excerpt: "قرر مجلس إدارة البنك المركزي المصري الإبقاء على سعري عائد الإيداع والإقراض لليلة واحدة دون تغيير، في ظل استمرار ضغوط التضخم.",
    category: "Economy",
    categoryAr: "اقتصاد",
    featuredImage: null,
    readTime: "5 دقائق",
    createdAt: "2026-03-07T08:15:00Z",
    views: 9320,
    hot: false,
  },
  {
    id: 3,
    title: "الدولار يتراجع أمام العملات الرئيسية بعد بيانات التوظيف الأمريكية",
    slug: "dollar-falls-after-jobs-data",
    excerpt: "شهد مؤشر الدولار انخفاضاً ملحوظاً في التداولات الآسيوية عقب صدور بيانات سوق العمل الأمريكي التي جاءت دون التوقعات.",
    category: "FX",
    categoryAr: "عملات",
    featuredImage: null,
    readTime: "4 دقائق",
    createdAt: "2026-03-07T07:00:00Z",
    views: 7650,
    hot: false,
  },
  {
    id: 4,
    title: "تحليل: لماذا يُعدّ الذهب الملاذ الأكثر أماناً في 2026؟",
    slug: "gold-safe-haven-2026-analysis",
    excerpt: "مع تصاعد حدة المخاطر الاقتصادية العالمية، يعود الذهب بقوة كأصل استراتيجي بامتياز. نحلل في هذا التقرير الأسباب الجوهرية لهذا التحول.",
    category: "Gold",
    categoryAr: "ذهب",
    featuredImage: null,
    readTime: "8 دقائق",
    createdAt: "2026-03-06T14:00:00Z",
    views: 21300,
    hot: true,
  },
  {
    id: 5,
    title: "صندوق النقد الدولي يرفع توقعات نمو الاقتصاد المصري لـ 5.2%",
    slug: "imf-raises-egypt-growth-forecast",
    excerpt: "رفع صندوق النقد الدولي توقعاته للنمو الاقتصادي في مصر خلال العام الجاري، مشيراً إلى تحسن المؤشرات الاقتصادية الكلية.",
    category: "Economy",
    categoryAr: "اقتصاد",
    featuredImage: null,
    readTime: "6 دقائق",
    createdAt: "2026-03-06T10:30:00Z",
    views: 15400,
    hot: false,
  },
  {
    id: 6,
    title: "اليورو يستعيد توازنه أمام الجنيه المصري في تداولات الخميس",
    slug: "euro-recovers-against-egp",
    excerpt: "عاد زوج اليورو/جنيه إلى مساره الصاعد بعد موجة تصحيح قصيرة، في ظل ترقب المستثمرين لقرارات البنك المركزي الأوروبي القادمة.",
    category: "FX",
    categoryAr: "عملات",
    featuredImage: null,
    readTime: "3 دقائق",
    createdAt: "2026-03-05T16:00:00Z",
    views: 5870,
    hot: false,
  },
];

const CATEGORIES = [
  { id: "all", label: "الكل", en: "All" },
  { id: "Gold", label: "ذهب", en: "Gold" },
  { id: "FX", label: "عملات", en: "FX" },
  { id: "Economy", label: "اقتصاد", en: "Economy" },
];

// ─── UTILITY FUNCTIONS ─────────────────────────────────────────────────────────

const formatPrice = (price, decimals = 2) => {
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(price);
};

const formatDate = (dateStr) => {
  const date = new Date(dateStr);
  return date.toLocaleDateString("ar-EG", {
    year: "numeric", month: "long", day: "numeric",
  });
};

const formatViews = (n) => {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return n.toString();
};

// Simulates real-time price fluctuation (replaces live WebSocket in demo)
const fluctuatePrice = (price) => {
  const change = (Math.random() - 0.5) * 0.4;
  return parseFloat((price + change).toFixed(2));
};

// ─── GLOBAL STYLES ─────────────────────────────────────────────────────────────

const GlobalStyles = () => (
  <style precedence="high" href="osoul-global-styles">
    {`
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700;900&family=IBM+Plex+Sans+Arabic:wght@300;400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --gold: #D4AF37;
      --gold-light: #E8CB6A;
      --gold-dim: #9A7D26;
      --gold-glow: rgba(212, 175, 55, 0.15);
      --bg-void: #070709;
      --bg-deep: #0C0D10;
      --bg-card: #111318;
      --bg-elevated: #181A20;
      --bg-hover: #1E2029;
      --border: rgba(212, 175, 55, 0.12);
      --border-bright: rgba(212, 175, 55, 0.35);
      --text-primary: #F0EDE6;
      --text-secondary: #9B9897;
      --text-muted: #5C5A58;
      --green: #22C55E;
      --red: #EF4444;
      --blue: #4A9EFF;
      --ticker-speed: 35s;
    }

    html { scroll-behavior: smooth; }

    body {
      font-family: 'IBM Plex Sans Arabic', sans-serif;
      background: var(--bg-void);
      color: var(--text-primary);
      direction: rtl;
      overflow-x: hidden;
      min-height: 100vh;
    }

    /* Gold noise texture overlay */
    body::before {
      content: '';
      position: fixed;
      inset: 0;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.025'/%3E%3C/svg%3E");
      pointer-events: none;
      z-index: 0;
      opacity: 0.4;
    }

    ::-webkit-scrollbar { width: 5px; }
    ::-webkit-scrollbar-track { background: var(--bg-deep); }
    ::-webkit-scrollbar-thumb { background: var(--gold-dim); border-radius: 3px; }

    /* Ticker */
    .ticker-wrap {
      overflow: hidden;
      background: linear-gradient(90deg, var(--bg-deep) 0%, #0D0F15 100%);
      border-bottom: 1px solid var(--border);
      position: relative;
    }
    .ticker-wrap::before, .ticker-wrap::after {
      content: '';
      position: absolute;
      top: 0; bottom: 0;
      width: 80px;
      z-index: 2;
      pointer-events: none;
    }
    .ticker-wrap::before { left: 0; background: linear-gradient(90deg, var(--bg-deep), transparent); }
    .ticker-wrap::after { right: 0; background: linear-gradient(-90deg, var(--bg-deep), transparent); }
    .ticker-move {
      display: flex;
      width: max-content;
      animation: ticker var(--ticker-speed) linear infinite;
    }
    .ticker-move:hover { animation-play-state: paused; }
    @keyframes ticker {
      0% { transform: translateX(0); }
      100% { transform: translateX(-50%); }
    }

    /* Cards */
    .price-card {
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: 12px;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      cursor: pointer;
      position: relative;
      overflow: hidden;
    }
    .price-card::before {
      content: '';
      position: absolute;
      inset: 0;
      background: radial-gradient(circle at 50% 0%, var(--gold-glow), transparent 70%);
      opacity: 0;
      transition: opacity 0.4s;
    }
    .price-card:hover {
      border-color: var(--border-bright);
      transform: translateY(-3px);
      box-shadow: 0 8px 32px rgba(212, 175, 55, 0.1), 0 0 0 1px rgba(212, 175, 55, 0.1);
    }
    .price-card:hover::before { opacity: 1; }

    /* News card */
    .news-card {
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: 12px;
      overflow: hidden;
      transition: all 0.3s ease;
      cursor: pointer;
    }
    .news-card:hover {
      border-color: var(--border-bright);
      transform: translateY(-2px);
      box-shadow: 0 4px 20px rgba(212, 175, 55, 0.08);
    }

    /* Category pill */
    .cat-pill {
      padding: 4px 12px;
      border-radius: 100px;
      font-size: 11px;
      font-weight: 500;
      letter-spacing: 0.5px;
      border: 1px solid transparent;
      cursor: pointer;
      transition: all 0.2s;
      white-space: nowrap;
    }

    /* Gold shimmer animation */
    .gold-shimmer {
      background: linear-gradient(90deg, var(--gold) 0%, var(--gold-light) 50%, var(--gold) 100%);
      background-size: 200% 100%;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      animation: shimmer 3s ease-in-out infinite;
    }
    @keyframes shimmer {
      0%, 100% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
    }

    /* Pulse dot */
    .pulse-dot {
      width: 8px; height: 8px;
      border-radius: 50%;
      background: var(--green);
      position: relative;
    }
    .pulse-dot::after {
      content: '';
      position: absolute;
      inset: -3px;
      border-radius: 50%;
      background: var(--green);
      opacity: 0.4;
      animation: pulse 1.5s ease-out infinite;
    }
    @keyframes pulse {
      0% { transform: scale(0.8); opacity: 0.6; }
      100% { transform: scale(2); opacity: 0; }
    }

    /* Price flash animation */
    .flash-green { animation: flashG 0.6s ease; }
    .flash-red { animation: flashR 0.6s ease; }
    @keyframes flashG {
      0%, 100% { background: transparent; }
      50% { background: rgba(34, 197, 94, 0.15); }
    }
    @keyframes flashR {
      0%, 100% { background: transparent; }
      50% { background: rgba(239, 68, 68, 0.15); }
    }

    /* Number font */
    .mono { font-family: 'IBM Plex Mono', monospace; }

    /* Navigation */
    .nav-link {
      color: var(--text-secondary);
      font-size: 14px;
      font-weight: 400;
      padding: 6px 14px;
      border-radius: 6px;
      transition: all 0.2s;
      cursor: pointer;
      white-space: nowrap;
    }
    .nav-link:hover, .nav-link.active {
      color: var(--gold);
      background: var(--gold-glow);
    }

    /* Divider */
    .gold-divider {
      height: 1px;
      background: linear-gradient(90deg, transparent, var(--gold-dim), transparent);
      border: none;
    }

    /* AdSense placeholders */
    .adsense-placeholder {
      background: linear-gradient(135deg, #111318 0%, #0C0D10 100%);
      border: 1px dashed rgba(212, 175, 55, 0.2);
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--text-muted);
      font-size: 11px;
      letter-spacing: 1px;
      text-transform: uppercase;
    }

    /* Chart bar */
    .chart-bar {
      background: linear-gradient(180deg, var(--gold) 0%, var(--gold-dim) 100%);
      border-radius: 2px 2px 0 0;
      transition: height 0.8s cubic-bezier(0.4, 0, 0.2, 1);
    }

    /* Section entrance animation */
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .fade-up { animation: fadeUp 0.6s ease both; }
    .delay-1 { animation-delay: 0.1s; }
    .delay-2 { animation-delay: 0.2s; }
    .delay-3 { animation-delay: 0.3s; }

    /* Scrollbar in horizontal containers */
    .hide-scroll::-webkit-scrollbar { display: none; }
    .hide-scroll { -ms-overflow-style: none; scrollbar-width: none; }

    /* Bottom mobile nav */
    .mobile-nav {
      display: none;
    }
    @media (max-width: 768px) {
      .mobile-nav { display: flex; }
      .desktop-sidebar { display: none; }
    }

    /* Gradient text */
    .gradient-text {
      background: linear-gradient(135deg, var(--gold-light) 0%, var(--gold) 50%, var(--gold-dim) 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
  `}</style>
);

// ─── TICKER COMPONENT ──────────────────────────────────────────────────────────

const PriceTicker = ({ prices }) => {
  const items = [...prices, ...prices]; // duplicate for seamless loop
  return (
    <div className="ticker-wrap" style={{ height: 40, display: "flex", alignItems: "center" }}>
      <div className="ticker-move" style={{ gap: 0 }}>
        {items.map((p, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "0 28px",
              borderRight: "1px solid rgba(212,175,55,0.1)",
              height: 40,
            }}
          >
            <span style={{ color: "#D4AF37", fontSize: 12, fontWeight: 600 }}>{p.symbol}</span>
            <span
              className="mono"
              style={{ fontSize: 12, color: "var(--text-primary)", fontWeight: 500 }}
            >
              {formatPrice(p.currentPrice)}
            </span>
            <span
              style={{
                fontSize: 11,
                color: p.changePercentage >= 0 ? "var(--green)" : "var(--red)",
                fontWeight: 500,
              }}
            >
              {p.changePercentage >= 0 ? "▲" : "▼"} {Math.abs(p.changePercentage).toFixed(2)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

// ─── HEADER ────────────────────────────────────────────────────────────────────

const Header = ({ currentPage, setCurrentPage, user, setUser }) => {
  const [scrolled, setScrolled] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      const parsedUser = JSON.parse(savedUser);
      if (parsedUser.role === "admin") {
        setIsAdmin(true);
      }
    } else {
      setIsAdmin(false);
    }
  }, [user]); // هيتحدث كل ما الـ user يتغير

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // دالة تسجيل الخروج الاحترافية
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null); // دي اللي كانت ناقصة عشان الاسم يختفي فوراً
    setCurrentPage("home");
  };

  return (
    <header style={{
      position: "sticky", top: 0, zIndex: 100,
      background: scrolled ? "rgba(7, 7, 9, 0.95)" : "rgba(7, 7, 9, 0.8)",
      backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(212,175,55,0.1)",
    }}>
      {/* 1. رجعنا شريط الأخبار اللي كان ناقص (News Ticker) */}
      <div style={{
        background: "linear-gradient(90deg, #000, #111)",
        height: "30px", display: "flex", alignItems: "center",
        borderBottom: "1px solid rgba(212,175,55,0.05)", overflow: "hidden"
      }}>
        <div className="flex whitespace-nowrap animate-marquee text-[10px] text-gold/80 gap-8 px-4">
          <span>• الذهب عيار 21 يسجل استقراراً ملحوظاً اليوم</span>
          <span>• توقعات بارتفاع الطلب على السبائك في السوق المصري</span>
          <span>• تحديث لحظي لأسعار العملات مقابل الجنيه</span>
        </div>
      </div>

      <div style={{
        maxWidth: 1400, margin: "0 auto", padding: "0 24px",
        height: 70, display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        {/* اللوجو */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }} onClick={() => setCurrentPage("home")}>
          <div style={{
            width: 35, height: 35, borderRadius: 8, background: "linear-gradient(135deg, #D4AF37, #9A7D26)",
            display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, color: "#000"
          }}>أ</div>
          <span className="gradient-text font-bold text-xl hidden md:block">أصول</span>
        </div>

        {/* القائمة */}
        {/* القائمة */}
        <nav className="flex gap-6 items-center">
          <button onClick={() => setCurrentPage("home")} className={`text-sm ${currentPage === 'home' ? 'text-gold font-bold' : 'text-gray-400'}`}>الرئيسية</button>
          <button onClick={() => setCurrentPage("prices")} className={`text-sm ${currentPage === 'prices' ? 'text-gold font-bold' : 'text-gray-400'}`}>الأسعار</button>
          <button onClick={() => setCurrentPage("news")} className={`text-sm ${currentPage === 'news' ? 'text-gold font-bold' : 'text-gray-400'}`}>الأخبار</button>

{/* 2. استخدم الـ isAdmin الجديدة هنا */}
        {isAdmin && (
          <button
            onClick={() => setCurrentPage("admin")}
            style={{
              background: "rgba(212,175,55,0.1)",
              border: "1px solid #D4AF37",
              color: "#D4AF37",
              padding: "6px 16px",
              borderRadius: "12px",
              fontSize: "13px",
              fontWeight: "600",
              cursor: "pointer",
              marginLeft: "12px",
              display: "flex",
              alignItems: "center",
              gap: "6px"
            }}
          >
            <span>⚙️</span>
            لوحة الإدارة
          </button>
        )}
        </nav>
        {/* أزرار الحساب */}
        <div className="flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-3">
              <div className=" flex-col items-end hidden sm:flex">
                <span className="text-[11px] text-gray-400">مرحباً بك</span>
                <span className="text-xs font-bold text-white">{user.name}</span>
              </div>
              <button
                onClick={() => setCurrentPage("dashboard")}
                className="w-9 h-9 bg-gold rounded-full flex items-center justify-center text-black font-bold"
              >
                {user.name.charAt(0).toUpperCase()}
              </button>
              <button
                onClick={handleLogout}
                className="bg-red-500/10 border border-red-500/50 text-red-500 px-6 py-2 rounded-full hover:bg-red-500 hover:text-white transition-all text-sm font-bold"
              >
                تسجيل خروج
              </button>
            </div>
          ) : (
            <>
              <button onClick={() => setCurrentPage("login")} className="text-white text-sm font-bold">دخول</button>
              <button onClick={() => setCurrentPage("register")} className="bg-gold text-black px-5 py-2 rounded-full text-sm font-black shadow-lg">إبدأ الآن</button>
            </>
          )}
        </div>
      </div>
    </header>
  );
      

};
// ─── PROP TYPES VALIDATION ──────────────────────────────────────────────────


// ─── MINI SPARKLINE ────────────────────────────────────────────────────────────

const Sparkline = ({ color, positive }) => {
  // توليد نقاط عشوائية لكن منطقية بصرياً
  const points = Array.from({ length: 12 }, (_, i) => {
    const base = 30;
    const trend = positive ? i * 1.5 : -i * 1.2;
    const noise = (Math.sin(i * 2.4) * 8) + (Math.cos(i * 1.7) * 5);
    return Math.max(5, Math.min(55, base + trend + noise));
  });

  const w = 80, h = 36;
  const xs = points.map((_, i) => (i / (points.length - 1)) * w);
  const minP = Math.min(...points), maxP = Math.max(...points);
  const ys = points.map((p) => h - ((p - minP) / (maxP - minP + 1)) * (h - 4) - 2);

  // هنا التعديل: التأكد من تطابق أسماء المتغيرات
  const pathD = points.map((_, i) => `${i === 0 ? "M" : "L"} ${xs[i]},${ys[i]}`).join(" ");
  const areaD = `${pathD} L ${w},${h} L 0,${h} Z`;

  return (
    <svg width={w} height={h} style={{ overflow: "visible" }}>
      <defs>
        <linearGradient id={`grad-${color.replace("#", "")}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* رسم المنطقة الملونة تحت الخط */}
      <path suppressHydrationWarning={true} d={areaD} fill={`url(#grad-${color.replace("#", "")})`} />

      {/* رسم الخط الأساسي للجراف */}
      <path
        suppressHydrationWarning={true}
        d={pathD} // اتأكد إنها pathD مش pathData
        fill="none"
        stroke={color} // استخدمنا اللون الممرر للمكون (ذهبي أو غيره)
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
};

// ─── PRICE CARD ────────────────────────────────────────────────────────────────

const PriceCard = ({ asset, compact = false }) => {
  const [flash, setFlash] = useState(null);
  const [price, setPrice] = useState(asset.currentPrice);
  const prevPrice = useRef(asset.currentPrice);

  useEffect(() => {
    const interval = setInterval(() => {
      const newPrice = fluctuatePrice(price);
      const dir = newPrice > prevPrice.current ? "green" : "red";
      setFlash(dir);
      setTimeout(() => setFlash(null), 600);
      prevPrice.current = newPrice;
      setPrice(newPrice);
    }, 3000 + Math.random() * 4000);
    return () => clearInterval(interval);
  }, [price]);

  const isPositive = asset.changePercentage >= 0;

  if (compact) {
    return (
      <div
        className={`price-card ${flash ? `flash-${flash}` : ""}`}
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", // عمود واحد للموبايل، وتلقائياً يزيد للشاشات الكبيرة
          gap: "16px",
          padding: "16px 0"
        }}      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              width: 32, height: 32, borderRadius: 8,
              background: `${asset.color}15`,
              border: `1px solid ${asset.color}30`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 14, color: asset.color,
            }}
          >
            {asset.icon}
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 500 }}>{asset.assetName}</div>
            <div style={{ fontSize: 10, color: "var(--text-muted)" }}>{asset.symbol}</div>
          </div>
        </div>
        <div style={{ textAlign: "left" }}>
          <div className="mono" style={{ fontSize: 15, fontWeight: 600 }}>
            {formatPrice(price)}
          </div>
          <div
            style={{
              fontSize: 11,
              color: isPositive ? "var(--green)" : "var(--red)",
              display: "flex", alignItems: "center", gap: 3, justifyContent: "flex-end",
            }}
          >
            {isPositive ? "▲" : "▼"} {Math.abs(asset.changePercentage).toFixed(2)}%
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`price-card ${flash ? `flash-${flash}` : ""}`}
      style={{ padding: "20px 24px", position: "relative" }}
    >
      {/* Top */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
        <div>
          <div
            style={{
              width: 42, height: 42, borderRadius: 10,
              background: `${asset.color}18`,
              border: `1px solid ${asset.color}35`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 20, color: asset.color, marginBottom: 10,
            }}
          >
            {asset.icon}
          </div>
          <div style={{ fontSize: 15, fontWeight: 600, color: "var(--text-primary)" }}>
            {asset.assetName}
          </div>
          <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 2 }}>
            {asset.assetNameEn} · {asset.unit}
          </div>
        </div>
        <Sparkline color={asset.color} positive={isPositive} />
      </div>

      <hr className="gold-divider" style={{ margin: "0 0 16px" }} />

      {/* Price */}
      <div
        className="mono"
        style={{
          fontSize: 28,
          fontWeight: 600,
          color: "var(--text-primary)",
          letterSpacing: "-0.5px",
          marginBottom: 8,
        }}
      >
        {formatPrice(price)}
      </div>

      {/* Change */}
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
        <span
          style={{
            fontSize: 13,
            fontWeight: 600,
            color: isPositive ? "var(--green)" : "var(--red)",
            background: isPositive ? "rgba(34,197,94,0.1)" : "rgba(239,68,68,0.1)",
            border: `1px solid ${isPositive ? "rgba(34,197,94,0.2)" : "rgba(239,68,68,0.2)"}`,
            borderRadius: 6,
            padding: "2px 8px",
          }}
        >
          {isPositive ? "▲" : "▼"} {Math.abs(asset.changePercentage).toFixed(2)}%
        </span>
        <span style={{ fontSize: 11, color: "var(--text-muted)" }}>آخر 24 ساعة</span>
      </div>

      {/* High/Low */}
      <div style={{ display: "flex", gap: 16 }}>
        <div>
          <div style={{ fontSize: 10, color: "var(--text-muted)", marginBottom: 3 }}>أعلى سعر</div>
          <div className="mono" style={{ fontSize: 12, color: "var(--green)" }}>
            {formatPrice(asset.high24h)}
          </div>
        </div>
        <div style={{ width: 1, background: "var(--border)" }} />
        <div>
          <div style={{ fontSize: 10, color: "var(--text-muted)", marginBottom: 3 }}>أدنى سعر</div>
          <div className="mono" style={{ fontSize: 12, color: "var(--red)" }}>
            {formatPrice(asset.low24h)}
          </div>
        </div>
        <div style={{ marginRight: "auto", textAlign: "right" }}>
          <div style={{ fontSize: 10, color: "var(--text-muted)", marginBottom: 3 }}>آخر تحديث</div>
          <div style={{ fontSize: 10, color: "var(--text-secondary)" }}>منذ 3 د</div>
        </div>
      </div>
    </div>
  );
};

// ─── NEWS CARD ─────────────────────────────────────────────────────────────────

const NewsCard = ({ article, featured = false }) => {
  const catColors = { Gold: "#D4AF37", FX: "#4A9EFF", Economy: "#A855F7" };
  const color = catColors[article.category] || "#D4AF37";

  if (featured) {
    return (
      <div
        className="news-card"
        style={{
          background: "linear-gradient(135deg, #111318 0%, #0D0F14 100%)",
          border: "1px solid var(--border-bright)",
          padding: "28px 32px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Decorative gold accent */}
        <div
          style={{
            position: "absolute",
            top: 0, right: 0,
            width: 180, height: 180,
            background: `radial-gradient(circle, ${color}15, transparent 70%)`,
            pointerEvents: "none",
          }}
        />

        {article.hot && (
          <div
            style={{
              display: "inline-flex", alignItems: "center", gap: 6,
              background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)",
              borderRadius: 100, padding: "3px 12px",
              fontSize: 11, color: "var(--red)", marginBottom: 16,
              animation: "pulse 2s ease-in-out infinite",
            }}
          >
            🔥 عاجل
          </div>
        )}

        <span
          className="cat-pill"
          style={{
            background: `${color}18`,
            borderColor: `${color}40`,
            color: color,
            marginBottom: 14,
            display: "inline-block",
          }}
        >
          {article.categoryAr}
        </span>

        <h2
          style={{
            fontFamily: "Playfair Display, serif",
            fontSize: 22,
            fontWeight: 700,
            lineHeight: 1.5,
            marginBottom: 12,
            color: "var(--text-primary)",
          }}
        >
          {article.title}
        </h2>

        <p style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.8, marginBottom: 20 }}>
          {article.excerpt}
        </p>

        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <span style={{ fontSize: 12, color: "var(--text-muted)" }}>
            📅 {formatDate(article.createdAt)}
          </span>
          <span style={{ fontSize: 12, color: "var(--text-muted)" }}>
            ⏱ {article.readTime}
          </span>
          <span style={{ fontSize: 12, color: "var(--text-muted)" }}>
            👁 {formatViews(article.views)}
          </span>
          <button
            style={{
              marginRight: "auto",
              background: "linear-gradient(135deg, var(--gold), var(--gold-dim))",
              border: "none", borderRadius: 8,
              padding: "8px 20px",
              color: "#070709",
              fontSize: 13, fontWeight: 600,
              cursor: "pointer",
              fontFamily: "'IBM Plex Sans Arabic', sans-serif",
            }}
          >
            اقرأ المزيد ←
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="news-card" style={{ padding: "16px 20px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
        <span
          className="cat-pill"
          style={{
            background: `${color}15`,
            borderColor: `${color}35`,
            color: color,
          }}
        >
          {article.categoryAr}
        </span>
        {article.hot && (
          <span style={{ fontSize: 10, color: "var(--red)" }}>🔥</span>
        )}
      </div>
      <h3
        style={{
          fontFamily: "Playfair Display, serif",
          fontSize: 15,
          fontWeight: 600,
          lineHeight: 1.6,
          marginBottom: 10,
          color: "var(--text-primary)",
        }}
      >
        {article.title}
      </h3>
      <p style={{ fontSize: 12, color: "var(--text-secondary)", lineHeight: 1.7, marginBottom: 14 }}>
        {article.excerpt.slice(0, 100)}...
      </p>
      <div style={{ display: "flex", gap: 12, fontSize: 11, color: "var(--text-muted)" }}>
        <span>{formatDate(article.createdAt)}</span>
        <span>·</span>
        <span>{article.readTime}</span>
        <span style={{ marginRight: "auto" }}>👁 {formatViews(article.views)}</span>
      </div>
    </div>
  );
};

// ─── HOMEPAGE ──────────────────────────────────────────────────────────────────

// ─── ASSET CARD COMPONENT ──────────────────────────────────────────────────────
const AssetCard = ({ asset, compact = false }) => {
  const isPositive = asset.changePercentage >= 0;
  
  return (
    <div className={`bg-slate-900/50 border border-white/5 rounded-2xl p-5 hover:border-gold/30 transition-all group ${compact ? 'flex items-center justify-between' : ''}`}>
      <div className="flex items-center gap-4">
        <div 
          className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shadow-lg"
          style={{ background: `linear-gradient(135deg, ${asset.color}22, ${asset.color}44)`, color: asset.color }}
        >
          {asset.icon}
        </div>
        <div>
          <h3 className="font-bold text-white group-hover:text-gold transition-colors">{asset.assetName}</h3>
          <p className="text-[10px] text-gray-500 uppercase tracking-widest">{asset.symbol} / EGP</p>
        </div>
      </div>

      <div className={compact ? 'text-right' : 'mt-6'}>
        <div className="text-2xl font-black text-white">
          {asset.currentPrice?.toLocaleString()} <span className="text-[10px] text-gray-500">ج.م</span>
        </div>
        <div className={`flex items-center gap-1 text-xs font-bold ${isPositive ? 'text-emerald-400' : 'text-rose-400'}`}>
          {isPositive ? '↑' : '↓'} {Math.abs(asset.changePercentage)}%
          <span className="text-[10px] text-gray-600 font-normal mr-1">24h</span>
        </div>
      </div>
      
      {!compact && (
        <div className="mt-4 pt-4 border-t border-white/5">
           <Sparkline color={asset.color} positive={isPositive} />
        </div>
      )}
    </div>
  );
};

Header.propTypes = {
  currentPage: PropTypes.string.isRequired,
  setCurrentPage: PropTypes.func.isRequired,
  setUser: PropTypes.func.isRequired,
  user: PropTypes.shape({
    name: PropTypes.string,
    role: PropTypes.string, // مهم جداً عشان زرار الإدارة يظهر بدون تحذيرات
    email: PropTypes.string
  })
};

AssetCard.propTypes = {
  asset: PropTypes.shape({
    assetName: PropTypes.string,
    symbol: PropTypes.string,
    currentPrice: PropTypes.number,
    changePercentage: PropTypes.number,
    color: PropTypes.string,
    icon: PropTypes.string,
  }),
  compact: PropTypes.bool
};
const HomePage = ({ prices }) => {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredNews = activeCategory === "all"
    ? MOCK_NEWS
    : MOCK_NEWS.filter((n) => n.category === activeCategory);

  return (
    // 1. جعل الـ Padding مرن: 16px للموبايل و 32px للكمبيوتر
    <div style={{ maxWidth: 1400, margin: "0 auto", padding: "clamp(16px, 4vw, 32px) clamp(12px, 2vw, 24px)" }}>

      {/* Hero Section */}
      <div
        className="fade-up"
        style={{
          textAlign: "center",
          padding: "clamp(32px, 8vw, 48px) 0 clamp(40px, 10vw, 56px)", // تقليل الهوامش العلوية للموبايل
          position: "relative",
        }}
      >
        {/* Background glow - تصغير الوهج في الموبايل */}
        <div
          style={{
            position: "absolute",
            top: "50%", left: "50%",
            transform: "translate(-50%, -50%)",
            width: "min(90%, 600px)", height: 300,
            background: "radial-gradient(ellipse, rgba(212,175,55,0.06), transparent 70%)",
            pointerEvents: "none",
          }}
        />

        {/* Live Status Badge */}
        <div
          style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            background: "rgba(212,175,55,0.08)",
            border: "1px solid rgba(212,175,55,0.2)",
            borderRadius: 100, padding: "6px 18px",
            fontSize: 11, color: "var(--gold)", // تصغير بسيط للخط
            marginBottom: 16,
          }}
        >
          <div className="pulse-dot" style={{ width: 6, height: 6 }} />
          تحديث مباشر كل 5 دقائق
        </div>

        <h1
          style={{
            fontFamily: "Playfair Display, serif",
            fontSize: "clamp(28px, 6vw, 56px)", // جعل العنوان مرن جداً
            fontWeight: 900,
            lineHeight: 1.1,
            marginBottom: 16,
          }}
        >
          <span className="gold-shimmer">منصة أصول</span>
          <br />
          <span style={{ color: "var(--text-secondary)", fontWeight: 400, fontSize: "0.6em", display: "block", marginTop: 8 }}>
            للذهب · العملات · الاقتصاد
          </span>
        </h1>

        <p
          style={{
            fontSize: "clamp(14px, 3vw, 16px)",
            color: "var(--text-secondary)",
            maxWidth: 500,
            margin: "0 auto",
            lineHeight: 1.6,
          }}
        >
          تتبّع أسعار الذهب والعملات الأجنبية لحظياً مع تحليلات خبراء الاقتصاد
        </p>
      </div>

      {/* Price Grid - تعديل الـ Responsive columns */}
      <section className="fade-up delay-1" style={{ marginBottom: 48 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20, flexWrap: "wrap" }}>
          <div style={{ width: 3, height: 20, background: "var(--gold)", borderRadius: 2 }} />
          <h2 style={{ fontSize: 17, fontWeight: 600 }}>الأسعار الآنية</h2>
          {/* إخفاء التوقيت في الموبايل الضيق جداً أو عرضه بشكل بسيط */}
          <div style={{ fontSize: 10, color: "var(--text-muted)", marginRight: "auto" }}>
            آخر تحديث: الآن
          </div>
        </div>

        <div
          style={{
            display: "grid",
            // السر هنا: minmax(100%, 1fr) للموبايل يخليهم تحت بعض
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
            gap: 16,
          }}
        >
          {prices.map((asset, i) => (
            <div key={asset.id} className={`fade-up delay-${(i % 3) + 1}`}>
              <PriceCard asset={asset} />
            </div>
          ))}
        </div>
      </section>

      {/* News Section */}
      <section className="fade-up delay-2">
        <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 24 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 3, height: 20, background: "var(--gold)", borderRadius: 2 }} />
            <h2 style={{ fontSize: 17, fontWeight: 600 }}>آخر الأخبار</h2>
          </div>

          {/* Category Filter - جعلها قابلة للتمرير الأفقي في الموبايل */}
          <div style={{
            display: "flex",
            gap: 8,
            overflowX: "auto",
            paddingBottom: 8,
            scrollbarWidth: "none",
            WebkitOverflowScrolling: "touch"
          }}>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                className="cat-pill"
                style={{
                  background: activeCategory === cat.id ? "var(--gold)" : "rgba(255,255,255,0.03)",
                  color: activeCategory === cat.id ? "#070709" : "var(--text-secondary)",
                  border: "1px solid",
                  borderColor: activeCategory === cat.id ? "var(--gold)" : "var(--border)",
                  whiteSpace: "nowrap", // يمنع كسر السطر في الفلاتر
                  padding: "6px 16px",
                  fontSize: 13,
                  borderRadius: 100
                }}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Featured News - جعلها تتجاوب مع الموبايل */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <NewsCard article={filteredNews[0]} featured />

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
              gap: 16,
            }}
          >
            {filteredNews.slice(1).map((article) => (
              <NewsCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
// ─── PRICES PAGE ───────────────────────────────────────────────────────────────

const PricesPage = ({ prices }) => {
  return (
    <div style={{ maxWidth: 1400, margin: "0 auto", padding: "32px 16px" }}> {/* صغرنا الـ padding الجانبي للموبايل */}
      <div style={{ marginBottom: 32 }}>
        <h1
          style={{
            fontFamily: "Playfair Display, serif",
            fontSize: "clamp(24px, 5vw, 32px)", // خط مرن يصغر مع الشاشة
            fontWeight: 800,
            marginBottom: 8,
          }}
          className="gradient-text"
        >
          جداول الأسعار الحية
        </h1>
        <p style={{ color: "var(--text-secondary)", fontSize: 13 }}>
          أسعار الذهب والعملات محدّثة لحظياً
        </p>
      </div>

      {/* حاوية الجدول الخارجية */}
      <div
        style={{
          background: "var(--bg-card)",
          border: "1px solid var(--border)",
          borderRadius: 16,
          overflowX: "auto", // تمرير أفقي فقط عند الحاجة
          WebkitOverflowScrolling: "touch", // نعومة التمرير على iOS
        }}
      >
        {/* الحاوية الداخلية: السر هنا في الـ minWidth */}
        <div style={{ minWidth: "800px" }}>
          {/* Table header */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "2fr 1.5fr 1fr 1fr 1fr 1fr",
              padding: "16px 24px",
              background: "var(--bg-elevated)",
              borderBottom: "1px solid var(--border)",
              fontSize: 11,
              color: "var(--text-muted)",
              letterSpacing: 1,
              textTransform: "uppercase",
            }}
          >
            <span>الأصل</span>
            <span style={{ textAlign: "center" }}>السعر الحالي</span>
            <span style={{ textAlign: "center" }}>التغير 24س</span>
            <span style={{ textAlign: "center" }}>الأعلى 24س</span>
            <span style={{ textAlign: "center" }}>الأدنى 24س</span>
            <span style={{ textAlign: "center" }}>الرسم البياني</span>
          </div>

          {prices.map((asset, i) => (
            <div key={asset.id}>
              <PriceTableRow asset={asset} />
              {i < prices.length - 1 && <hr className="gold-divider" style={{ margin: 0 }} />}
            </div>
          ))}
        </div>
      </div>

      {/* AdSense - جعلناه مرن العرض */}
      <div
        className="adsense-placeholder"
        style={{
          height: 250,
          marginTop: 32,
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        }}
        id="adsense-sidebar"
      >
        إعلان — Responsive Ad Unit
      </div>
    </div>
  );
};

const PriceTableRow = ({ asset }) => {
  const [price, setPrice] = useState(asset.currentPrice);
  const [flash, setFlash] = useState(null);
  const prevPrice = useRef(asset.currentPrice);
  const isPositive = asset.changePercentage >= 0;

  useEffect(() => {
    const id = setInterval(() => {
      const np = fluctuatePrice(price);
      setFlash(np > prevPrice.current ? "green" : "red");
      setTimeout(() => setFlash(null), 600);
      prevPrice.current = np;
      setPrice(np);
    }, 4000 + Math.random() * 6000);
    return () => clearInterval(id);
  }, [price]);

  return (
    <div
      className={flash ? `flash-${flash}` : ""}
      style={{
        display: "grid",
        gridTemplateColumns: "2fr 1.5fr 1fr 1fr 1fr 1fr",
        padding: "16px 24px",
        alignItems: "center",
        transition: "background 0.2s",
      }}
    >
      {/* Asset */}
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div
          style={{
            width: 36, height: 36, borderRadius: 8,
            background: `${asset.color}15`,
            border: `1px solid ${asset.color}30`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 16, color: asset.color,
          }}
        >
          {asset.icon}
        </div>
        <div>
          <div style={{ fontSize: 14, fontWeight: 500 }}>{asset.assetName}</div>
          <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{asset.symbol}</div>
        </div>
      </div>

      {/* Price */}
      <div
        className="mono"
        style={{ textAlign: "center", fontSize: 16, fontWeight: 600 }}
      >
        {formatPrice(price)}
        <div style={{ fontSize: 10, color: "var(--text-muted)" }}>{asset.unit}</div>
      </div>

      {/* Change */}
      <div
        style={{
          textAlign: "center",
          color: isPositive ? "var(--green)" : "var(--red)",
          fontWeight: 600, fontSize: 13,
        }}
        className="mono"
      >
        {isPositive ? "+" : ""}{asset.changePercentage.toFixed(2)}%
      </div>

      {/* High */}
      <div className="mono" style={{ textAlign: "center", fontSize: 13, color: "var(--green)" }}>
        {formatPrice(asset.high24h)}
      </div>

      {/* Low */}
      <div className="mono" style={{ textAlign: "center", fontSize: 13, color: "var(--red)" }}>
        {formatPrice(asset.low24h)}
      </div>

      {/* Sparkline */}
      <div style={{ display: "flex", justifyContent: "center" }}>
        <Sparkline color={asset.color} positive={isPositive} />
      </div>
    </div>
  );
};

// ─── ADMIN DASHBOARD ───────────────────────────────────────────────────────────

const AdminDashboard = ({ setCurrentPage }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [credentials, setCredentials] = useState({ username: "", password: "" });
  const [autoUpdate, setAutoUpdate] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");
  const [loginError, setLoginError] = useState("");

  const handleLogin = () => {
    if (credentials.username === "admin" && credentials.password === "osoul2026") {
      setIsLoggedIn(true);
      setLoginError("");
    } else {
      setLoginError("بيانات الدخول غير صحيحة. جرّب: admin / osoul2026");
    }
  };

  if (!isLoggedIn) {
    return (
      <div
        style={{
          minHeight: "80vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "32px 24px",
        }}
      >
        <div
          style={{
            background: "var(--bg-card)",
            border: "1px solid var(--border)",
            borderRadius: 20,
            padding: "48px",
            width: "100%",
            maxWidth: 400,
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Glow */}
          <div
            style={{
              position: "absolute", top: 0, left: "50%",
              transform: "translateX(-50%)",
              width: 200, height: 100,
              background: "radial-gradient(ellipse, rgba(212,175,55,0.12), transparent 70%)",
              pointerEvents: "none",
            }}
          />

          <div style={{ textAlign: "center", marginBottom: 32 }}>
            <div
              style={{
                width: 56, height: 56, borderRadius: 14,
                background: "linear-gradient(135deg, #D4AF37, #9A7D26)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 24, color: "#070709", fontWeight: 900,
                margin: "0 auto 16px",
                boxShadow: "0 0 24px rgba(212,175,55,0.3)",
              }}
            >
              🔐
            </div>
            <h2
              style={{
                fontFamily: "Playfair Display, serif",
                fontSize: 22, fontWeight: 700, marginBottom: 6,
              }}
              className="gradient-text"
            >
              نظام إدارة أصول
            </h2>
            {/* التعديل: نغير الزرار ليذهب لصفحة الـ login لأن الأدمن يملك حساباً بالفعل */}
            <button
              onClick={() => setCurrentPage("login")}
              style={{ padding: "8px 24px", background: "var(--gold)", borderRadius: 100, border: "none", color: "#000", fontWeight: 800, cursor: "pointer", marginBottom: 12 }}
            >
              تسجيل الدخول للمسؤول
            </button>
            <p style={{ fontSize: 13, color: "var(--text-secondary)" }}>
              يجب تسجيل الدخول بصلاحيات "أدمن" للوصول إلى أدوات التحكم
            </p>
          </div>
          {[
            { key: "username", label: "اسم المستخدم", type: "text", placeholder: "admin" },
            { key: "password", label: "كلمة المرور", type: "password", placeholder: "••••••••" },
          ].map((field) => (
            <div key={field.key} style={{ marginBottom: 20 }}>
              <label style={{ display: "block", fontSize: 12, color: "var(--text-muted)", marginBottom: 8 }}>
                {field.label}
              </label>
              <input
                type={field.type}
                placeholder={field.placeholder}
                value={credentials[field.key]}
                onChange={(e) => setCredentials((p) => ({ ...p, [field.key]: e.target.value }))}
                onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                style={{
                  width: "100%",
                  background: "var(--bg-elevated)",
                  border: "1px solid var(--border)",
                  borderRadius: 8,
                  padding: "12px 16px",
                  color: "var(--text-primary)",
                  fontSize: 14,
                  outline: "none",
                  fontFamily: "'IBM Plex Sans Arabic', sans-serif",
                  direction: "ltr",
                }}
              />
            </div>
          ))}

          {loginError && (
            <div
              style={{
                background: "rgba(239,68,68,0.08)",
                border: "1px solid rgba(239,68,68,0.2)",
                borderRadius: 8,
                padding: "10px 14px",
                color: "var(--red)",
                fontSize: 12,
                marginBottom: 20,
              }}
            >
              {loginError}
            </div>
          )}

          <button
            onClick={handleLogin}
            style={{
              width: "100%",
              background: "linear-gradient(135deg, var(--gold), var(--gold-dim))",
              border: "none", borderRadius: 10,
              padding: "14px",
              color: "#070709",
              fontSize: 15, fontWeight: 700,
              cursor: "pointer",
              fontFamily: "'IBM Plex Sans Arabic', sans-serif",
              boxShadow: "0 4px 20px rgba(212,175,55,0.25)",
            }}
          >
            دخول إلى النظام
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 1400, margin: "0 auto", padding: "32px 24px" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 32 }}>
        <div>
          <h1
            style={{ fontFamily: "Playfair Display, serif", fontSize: 28, fontWeight: 800 }}
            className="gradient-text"
          >
            لوحة تحكم المسؤول
          </h1>
          <p style={{ color: "var(--text-secondary)", fontSize: 13 }}>
            {/* التعديل: نستخدم اسم اليوزر الحقيقي بدل كلمة admin الثابتة */}
            مرحباً {user?.name || "المدير"} · الصلاحية: <span style={{ color: 'var(--gold)' }}>{user?.role}</span>
          </p>
        </div>

        {/* التعديل: وظيفة الخروج الحقيقية التي تمسح التوكن وتعيد الصفحة للرئيسية */}
        <button
          onClick={() => {
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            setUser(null);
            setCurrentPage("home");
          }}
          style={{
            background: "rgba(239,68,68,0.1)",
            border: "1px solid rgba(239,68,68,0.2)",
            borderRadius: 8, padding: "8px 20px",
            color: "#ef4444", fontSize: 13,
            cursor: "pointer", fontFamily: "'IBM Plex Sans Arabic', sans-serif",
            fontWeight: 'bold'
          }}
        >
          تسجيل الخروج الأمن
        </button>
      </div>
      {/* Stats Row */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
          gap: 16,
          marginBottom: 32,
        }}
      >
        {[
          { label: "إجمالي المقالات", value: "47", icon: "📄", color: "#D4AF37" },
          { label: "المشاهدات اليوم", value: "12.4k", icon: "👁", color: "#4A9EFF" },
          { label: "حالة API", value: "نشطة", icon: "🟢", color: "#22C55E" },
          { label: "آخر تحديث للأسعار", value: "منذ 3 د", icon: "⏱", color: "#A855F7" },
        ].map((stat) => (
          <div
            key={stat.label}
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border)",
              borderRadius: 12,
              padding: "20px 24px",
            }}
          >
            <div style={{ fontSize: 24, marginBottom: 8 }}>{stat.icon}</div>
            <div
              className="mono"
              style={{ fontSize: 22, fontWeight: 700, color: stat.color, marginBottom: 4 }}
            >
              {stat.value}
            </div>
            <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 4, marginBottom: 24, borderBottom: "1px solid var(--border)", paddingBottom: 0 }}>
        {[
          { id: "overview", label: "نظرة عامة" },
          { id: "prices", label: "إدارة الأسعار" },
          { id: "articles", label: "المقالات" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              background: "none",
              border: "none",
              borderBottom: activeTab === tab.id ? "2px solid var(--gold)" : "2px solid transparent",
              padding: "10px 20px",
              color: activeTab === tab.id ? "var(--gold)" : "var(--text-secondary)",
              fontSize: 14, fontWeight: activeTab === tab.id ? 600 : 400,
              cursor: "pointer",
              fontFamily: "'IBM Plex Sans Arabic', sans-serif",
              marginBottom: -1,
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === "overview" && (
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 24 }}>
          {/* Top articles */}
          <div
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border)",
              borderRadius: 14,
              padding: "24px",
            }}
          >
            <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 20 }}>الأكثر مشاهدةً</h3>
            {MOCK_NEWS.sort((a, b) => b.views - a.views).slice(0, 4).map((a, i) => (
              <div
                key={a.id}
                style={{
                  display: "flex", gap: 12, alignItems: "center",
                  padding: "12px 0",
                  borderBottom: i < 3 ? "1px solid var(--border)" : "none",
                }}
              >
                <div
                  className="mono"
                  style={{
                    width: 28, height: 28,
                    background: i === 0 ? "var(--gold)" : "var(--bg-elevated)",
                    color: i === 0 ? "#070709" : "var(--text-muted)",
                    borderRadius: 6,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 12, fontWeight: 700, flexShrink: 0,
                  }}
                >
                  {i + 1}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 500, lineHeight: 1.5 }}>{a.title}</div>
                  <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 3 }}>
                    👁 {formatViews(a.views)}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* API Status */}
          <div>
            <div
              style={{
                background: "var(--bg-card)",
                border: "1px solid var(--border)",
                borderRadius: 14,
                padding: "24px",
                marginBottom: 16,
              }}
            >
              <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 20 }}>تحديث الأسعار</h3>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 20,
                }}
              >
                <div>
                  <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 4 }}>
                    {autoUpdate ? "تلقائي (API)" : "يدوي"}
                  </div>
                  <div style={{ fontSize: 11, color: "var(--text-muted)" }}>
                    {autoUpdate ? "كل 5 دقائق" : "تحكم يدوي"}
                  </div>
                </div>
                {/* Toggle */}
                <div
                  onClick={() => setAutoUpdate((p) => !p)}
                  style={{
                    width: 52, height: 28,
                    background: autoUpdate ? "var(--gold)" : "var(--bg-elevated)",
                    borderRadius: 100,
                    cursor: "pointer",
                    position: "relative",
                    border: "1px solid var(--border)",
                    transition: "background 0.3s",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      top: 3, left: autoUpdate ? 26 : 3,
                      width: 20, height: 20,
                      background: autoUpdate ? "#070709" : "var(--text-muted)",
                      borderRadius: "50%",
                      transition: "left 0.3s",
                    }}
                  />
                </div>
              </div>

              {/* API sources */}
              {[
                { name: "MetalPriceAPI", status: "active", ping: "82ms" },
                { name: "ExchangeRateAPI", status: "active", ping: "104ms" },
                { name: "CoinGecko", status: "active", ping: "156ms" },
              ].map((api) => (
                <div
                  key={api.name}
                  style={{
                    display: "flex", alignItems: "center", gap: 10,
                    padding: "8px 12px",
                    background: "var(--bg-elevated)",
                    borderRadius: 8,
                    marginBottom: 8,
                  }}
                >
                  <div
                    style={{
                      width: 8, height: 8,
                      borderRadius: "50%",
                      background: api.status === "active" ? "var(--green)" : "var(--red)",
                    }}
                  />
                  <span style={{ fontSize: 12, flex: 1 }}>{api.name}</span>
                  <span className="mono" style={{ fontSize: 11, color: "var(--text-muted)" }}>
                    {api.ping}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === "prices" && (
        <div>
          <div
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border)",
              borderRadius: 14,
              padding: "24px",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <h3 style={{ fontSize: 15, fontWeight: 600 }}>الأسعار الحالية — {autoUpdate ? "وضع API" : "وضع يدوي"}</h3>
              <div
                style={{
                  display: "flex", alignItems: "center", gap: 8,
                  background: autoUpdate ? "rgba(34,197,94,0.1)" : "rgba(212,175,55,0.1)",
                  border: `1px solid ${autoUpdate ? "rgba(34,197,94,0.25)" : "rgba(212,175,55,0.25)"}`,
                  borderRadius: 100, padding: "4px 14px",
                  fontSize: 11,
                  color: autoUpdate ? "var(--green)" : "var(--gold)",
                }}
              >
                <div
                  style={{
                    width: 6, height: 6, borderRadius: "50%",
                    background: autoUpdate ? "var(--green)" : "var(--gold)",
                  }}
                />
                {autoUpdate ? "تحديث تلقائي" : "تحكم يدوي"}
              </div>
            </div>

            {MOCK_PRICES.slice(0, 4).map((asset) => (
              <div
                key={asset.id}
                style={{
                  display: "flex", alignItems: "center", gap: 16,
                  padding: "16px 0",
                  borderBottom: "1px solid var(--border)",
                }}
              >
                <div style={{ fontSize: 18, color: asset.color }}>{asset.icon}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>{asset.assetName}</div>
                  <div className="mono" style={{ fontSize: 12, color: "var(--text-muted)" }}>
                    {formatPrice(asset.currentPrice)} {asset.unit}
                  </div>
                </div>
                {!autoUpdate && (
                  <input
                    type="number"
                    defaultValue={asset.currentPrice}
                    style={{
                      width: 120,
                      background: "var(--bg-elevated)",
                      border: "1px solid var(--border-bright)",
                      borderRadius: 6, padding: "8px 12px",
                      color: "var(--gold)", fontSize: 13,
                      fontFamily: "IBM Plex Mono, monospace",
                      direction: "ltr",
                      outline: "none",
                    }}
                  />
                )}
              </div>
            ))}

            {!autoUpdate && (
              <button
                style={{
                  marginTop: 20,
                  background: "linear-gradient(135deg, var(--gold), var(--gold-dim))",
                  border: "none", borderRadius: 8,
                  padding: "12px 28px",
                  color: "#070709", fontSize: 14, fontWeight: 600,
                  cursor: "pointer",
                  fontFamily: "'IBM Plex Sans Arabic', sans-serif",
                }}
              >
                حفظ التحديثات اليدوية
              </button>
            )}
          </div>
        </div>
      )}

      {activeTab === "articles" && (
        <div
          style={{
            background: "var(--bg-card)",
            border: "1px solid var(--border)",
            borderRadius: 14,
            padding: "24px",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <h3 style={{ fontSize: 15, fontWeight: 600 }}>إدارة المقالات</h3>
            <button
              style={{
                background: "linear-gradient(135deg, var(--gold), var(--gold-dim))",
                border: "none", borderRadius: 8, padding: "8px 20px",
                color: "#070709", fontSize: 13, fontWeight: 600,
                cursor: "pointer", fontFamily: "'IBM Plex Sans Arabic', sans-serif",
              }}
            >
              + مقال جديد
            </button>
          </div>

          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <thead>
                <tr style={{ borderBottom: "1px solid var(--border)", color: "var(--text-muted)", fontSize: 11 }}>
                  {["العنوان", "التصنيف", "المشاهدات", "الحالة", "الإجراءات"].map((h) => (
                    <th key={h} style={{ padding: "8px 12px", textAlign: "right", fontWeight: 500 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {MOCK_NEWS.map((a) => (
                  <tr key={a.id} style={{ borderBottom: "1px solid rgba(212,175,55,0.06)" }}>
                    <td style={{ padding: "12px", maxWidth: 280 }}>
                      <div style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                        {a.title}
                      </div>
                    </td>
                    <td style={{ padding: "12px" }}>
                      <span
                        className="cat-pill"
                        style={{
                          background: "var(--gold-glow)",
                          borderColor: "var(--border-bright)",
                          color: "var(--gold)",
                        }}
                      >
                        {a.categoryAr}
                      </span>
                    </td>
                    <td className="mono" style={{ padding: "12px", color: "var(--text-secondary)" }}>
                      {formatViews(a.views)}
                    </td>
                    <td style={{ padding: "12px" }}>
                      <span
                        style={{
                          fontSize: 11,
                          color: "var(--green)",
                          background: "rgba(34,197,94,0.1)",
                          border: "1px solid rgba(34,197,94,0.2)",
                          borderRadius: 100, padding: "2px 10px",
                        }}
                      >
                        منشور
                      </span>
                    </td>
                    <td style={{ padding: "12px" }}>
                      <div style={{ display: "flex", gap: 8 }}>
                        {["تعديل", "حذف"].map((action) => (
                          <button
                            key={action}
                            style={{
                              background: "var(--bg-elevated)",
                              border: "1px solid var(--border)",
                              borderRadius: 6, padding: "4px 12px",
                              color: action === "حذف" ? "var(--red)" : "var(--text-secondary)",
                              fontSize: 11, cursor: "pointer",
                              fontFamily: "'IBM Plex Sans Arabic', sans-serif",
                            }}
                          >
                            {action}
                          </button>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

// ─── FOOTER ────────────────────────────────────────────────────────────────────

const Footer = () => (
  <footer
    style={{
      background: "var(--bg-deep)",
      borderTop: "1px solid var(--border)",
      padding: "48px 24px 80px",
      marginTop: 80,
    }}
  >
    <div style={{ maxWidth: 1400, margin: "0 auto" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 40, marginBottom: 40 }}>
        {/* Brand */}
        <div>
          <div
            style={{
              fontFamily: "Playfair Display, serif",
              fontSize: 24, fontWeight: 800, marginBottom: 12,
            }}
            className="gradient-text"
          >
            أصول
          </div>
          <p style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.8 }}>
            منصة متكاملة لتتبع أسعار الذهب والعملات والأخبار الاقتصادية في الوقت الفعلي
          </p>
        </div>

        {[
          { title: "الأقسام", links: ["أسعار الذهب", "أسعار العملات", "الأخبار الاقتصادية", "التحليلات"] },
          { title: "الشركة", links: ["من نحن", "سياسة الخصوصية", "اتصل بنا", "الإعلانات"] },
          { title: "التقنيات", links: ["Next.js 14", "Node.js API", "MongoDB", "PWA"] },
        ].map((col) => (
          <div key={col.title}>
            <div style={{ fontSize: 12, fontWeight: 600, color: "var(--gold)", marginBottom: 16, letterSpacing: 1 }}>
              {col.title}
            </div>
            {col.links.map((link) => (
              <div
                key={link}
                style={{
                  fontSize: 13, color: "var(--text-secondary)",
                  marginBottom: 10, cursor: "pointer",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => { e.target.style.color = "var(--gold)"; }}
                onMouseLeave={(e) => { e.target.style.color = "var(--text-secondary)"; }}
              >
                {link}
              </div>
            ))}
          </div>
        ))}
      </div>

      <hr className="gold-divider" style={{ marginBottom: 20 }} />

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
        <div style={{ fontSize: 12, color: "var(--text-muted)" }}>
          © 2026 منصة أصول · جميع الحقوق محفوظة
        </div>
        <div style={{ fontSize: 12, color: "var(--text-muted)" }}>
          الأسعار للإشارة فقط · ليست توصيات استثمارية
        </div>
      </div>
    </div>
  </footer>
);

// ─── MOBILE BOTTOM NAV ─────────────────────────────────────────────────────────

const MobileNav = ({ currentPage, setCurrentPage }) => (
  <div
    className="mobile-nav"
    style={{
      position: "fixed",
      bottom: 0, left: 0, right: 0,
      background: "rgba(7,7,9,0.95)",
      backdropFilter: "blur(20px)",
      borderTop: "1px solid var(--border)",
      padding: "8px 0",
      zIndex: 200,
      justifyContent: "space-around",
    }}
  >
    {[
      { id: "home", icon: "⌂", label: "الرئيسية" },
      { id: "prices", icon: "◈", label: "الأسعار" },
      { id: "news", icon: "◉", label: "الأخبار" },
      { id: "admin", icon: "⚙", label: "الإدارة" },
    ].map((item) => (
      <button
        key={item.id}
        onClick={() => setCurrentPage(item.id)}
        style={{
          background: "none", border: "none",
          display: "flex", flexDirection: "column", alignItems: "center", gap: 3,
          padding: "6px 16px",
          color: currentPage === item.id ? "var(--gold)" : "var(--text-muted)",
          cursor: "pointer",
          fontFamily: "'IBM Plex Sans Arabic', sans-serif",
          flex: 1,
        }}
      >
        <span style={{ fontSize: 18 }}>{item.icon}</span>
        <span style={{ fontSize: 10 }}>{item.label}</span>
      </button>
    ))}
  </div>
);



const RegisterForm = ({ setPage }) => {
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: "", text: "" });

    try {
      // نرسل الطلب للسيرفر بتاعنا اللي شغال على بورت 5000
      const response = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage({ type: "success", text: "تم إنشاء حسابك بنجاح! يمكنك الدخول الآن." });
        setTimeout(() => setPage("home"), 2000); // تحويل المستخدم للرئيسية بعد النجاح
      } else {
        setMessage({ type: "error", text: data.msg || "حدث خطأ ما" });
      }
    } catch (err) {
      setMessage({ type: "error", text: "تعذر الاتصال بالسيرفر، تأكد من تشغيله." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: "80px auto", padding: "32px", background: "var(--bg-card)", borderRadius: 20, border: "1px solid var(--border)", textAlign: "center" }}>
      <h2 style={{ fontSize: 24, fontWeight: 800, marginBottom: 8 }} className="gradient-text">انضم لمنصة أصول</h2>
      <p style={{ color: "var(--text-secondary)", fontSize: 13, marginBottom: 24 }}>سجل الآن لتصلك إشعارات أسعار الذهب لحظياً</p>

      {message.text && (
        <div style={{ padding: "12px", borderRadius: 8, marginBottom: 16, fontSize: 13, background: message.type === "success" ? "rgba(46,213,115,0.1)" : "rgba(255,71,87,0.1)", color: message.type === "success" ? "#2ed573" : "#ff4757" }}>
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <input
          type="text" placeholder="الاسم الكامل" required
          style={{ width: "100%", padding: "14px", borderRadius: 10, background: "#0f0f12", border: "1px solid var(--border)", color: "#fff" }}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        />
        <input
          type="email" placeholder="البريد الإلكتروني" required
          style={{ width: "100%", padding: "14px", borderRadius: 10, background: "#0f0f12", border: "1px solid var(--border)", color: "#fff" }}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        />
        <input
          type="password" placeholder="كلمة المرور" required
          style={{ width: "100%", padding: "14px", borderRadius: 10, background: "#0f0f12", border: "1px solid var(--border)", color: "#fff" }}
          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
        />
        <button
          type="submit" disabled={loading}
          style={{ width: "100%", padding: "14px", background: "var(--gold)", color: "#000", border: "none", borderRadius: 10, fontWeight: 700, cursor: "pointer", transition: "0.3s" }}
        >
          {loading ? "جاري الإنشاء..." : "إنشاء حساب مجاني"}
        </button>
      </form>
    </div>
  );
};

const UserDashboard = ({ user, setPage }) => {
  return (
    <div className="min-h-screen bg-[#050505] p-6 lg:p-12 text-white">
      {/* Header Dashboard */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
        <div>
          <h1 className="text-3xl font-black mb-2 tracking-tight">
            أهلاً بك، <span className="text-gold uppercase tracking-widest">{user?.name || "المستثمر"}</span> 👑
          </h1>
          <p className="text-gray-400">إليك نظرة سريعة على محفظتك وأسعار الذهب اليوم</p>
        </div>
        <button
          onClick={() => setCurrentPage("home")} // تأكد أن دالة الرجوع مكتوبة هكذا
          className="bg-red-500/10 border border-red-500/50 text-red-500 px-6 py-2 rounded-full hover:bg-red-500 hover:text-white transition-all text-sm font-bold"
        >
          <span>الرجوع للرئيسية</span>
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-[#111] border border-gold/10 p-6 rounded-3xl shadow-xl">
          <p className="text-gray-500 text-sm mb-1">إجمالي الأصول المقدرة</p>
          <h3 className="text-2xl font-bold text-gold">450,000 EGP</h3>
        </div>
        <div className="bg-[#111] border border-white/5 p-6 rounded-3xl shadow-xl">
          <p className="text-gray-500 text-sm mb-1">حالة السوق الآن</p>
          <h3 className="text-2xl font-bold text-green-500">مستقر +0.2%</h3>
        </div>
        <div className="bg-[#111] border border-white/5 p-6 rounded-3xl shadow-xl">
          <p className="text-gray-500 text-sm mb-1">تنبيهات السعر</p>
          <h3 className="text-2xl font-bold text-white font-mono">2 Active</h3>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-[#0f0f0f] border border-white/5 p-8 rounded-[40px]">
          <h4 className="text-xl font-bold mb-6 flex items-center gap-2">
            <span className="w-2 h-6 bg-gold rounded-full"></span>
            توصيات "أصول" اليومية
          </h4>
          <div className="space-y-4">
            <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
              <p className="text-gold text-sm font-bold mb-1">نصيحة شراء</p>
              <p className="text-gray-300 text-sm italic">"الوقت الحالي مناسب لزيادة حيازتك من ذهب عيار 21 للادخار طويل الأمد."</p>
            </div>
            <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
              <p className="text-gray-400 text-sm font-bold mb-1">نصيحة عملات</p>
              <p className="text-gray-300 text-sm italic">"توقع استقرار في سعر الصرف للأسبوع القادم، لا تتسرع في البيع."</p>
            </div>
          </div>
        </div>

        <div className="bg-[#0f0f0f] border border-gold/20 p-8 rounded-[40px] flex flex-col items-center justify-center text-center">
          <div className="w-20 h-20 bg-gold/10 rounded-full flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(212,175,55,0.2)]">
            <span className="text-gold text-3xl font-bold">G</span>
          </div>
          <h4 className="text-xl font-bold mb-2 text-gold font-mono tracking-tighter uppercase">Premium Assets</h4>
          <p className="text-gray-500 text-sm mb-6 max-w-xs">قريباً: ميزة تتبع محفظتك الذهبية لحظة بلحظة بروابط مباشرة مع تجار الصاغة.</p>
          <button className="bg-white text-black px-8 py-3 rounded-2xl font-black text-sm hover:scale-105 transition-transform uppercase tracking-widest">
            Upgrade Account
          </button>
        </div>
      </div>
    </div>
  );
};

// حل تحذير SonarQube
UserDashboard.propTypes = {
  user: PropTypes.object,
  setPage: PropTypes.func.isRequired,
};
// ─── ROOT APP ──────────────────────────────────────────────────────────────────




export default function OsoulPlatform() {
  const [currentPage, setCurrentPage] = useState("home");
  const [user, setUser] = useState(null);   // هذا السطر هو "البطل" الناقص!
  // نبدأ بـ MOCK_PRICES كقيم افتراضية حتى تنتهي عملية الجلب الأولى
  const [prices, setPrices] = useState(MOCK_PRICES);
  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    // هنا ممكن مستقبلاً تبعت التوكن للباك إند تتأكد إنه سليم (Verify)
    // حالياً هنفترض إنه لو موجود يبقى المستخدم مسجل دخول
    if (savedToken) {
      // يمكنك تخزين بيانات المستخدم الأساسية أيضاً في localStorage عند الدخول
      const savedUser = localStorage.getItem("user");
      if (savedUser) setUser(JSON.parse(savedUser));

      // إذا كان المستخدم مسجل دخول، اجعل الصفحة الافتراضية هي الـ Dashboard
      // setCurrentPage("dashboard"); 
    }
  }, []);
  // --- كود جلب البيانات الحقيقي ---
  const fetchLivePrices = useCallback(async () => {
    try {
      const response = await fetch(`${BASE_URL}?api_key=${API_KEY}&base=USD&currencies=EGP,XAU,XAG`);
      const data = await response.json();

      if (data.success) {
        const egpRate = data.rates.EGP; // سعر الدولار مقابل الجنيه
        const goldOunceUsd = 1 / data.rates.XAU; // سعر الأونصة بالدولار

        setPrices(prevPrices => prevPrices.map(asset => {
          if (asset.symbol === "XAU") {
            const price24k = (goldOunceUsd / 31.1035) * egpRate;
            return { ...asset, currentPrice: price24k, unit: "EGP/Gram" };
          }
          if (asset.symbol === "XAU21") {
            const price24k = (goldOunceUsd / 31.1035) * egpRate;
            return { ...asset, currentPrice: price24k * (21 / 24), unit: "EGP/Gram" };
          }
          if (asset.symbol === "USDEGP") {
            return { ...asset, currentPrice: egpRate, unit: "EGP" };
          }
          return asset;
        }));
      }
    } catch (error) {
      console.error("خطأ في جلب البيانات الحقيقية:", error);
    }
  }, []);

  useEffect(() => {
    fetchLivePrices();
    const interval = setInterval(fetchLivePrices, 300000); // تحديث كل 5 دقائق
    return () => clearInterval(interval);
  }, [fetchLivePrices]);

  const renderPage = () => {
    switch (currentPage) {
      case "home": return <HomePage prices={prices} />;
      case "prices": return <PricesPage prices={prices} />;
      case "login": return <LoginForm setPage={setCurrentPage} setUser={setUser} />;
      case "dashboard": return <UserDashboard user={user} setPage={setCurrentPage} />;
      case "register": return <RegisterForm setPage={setCurrentPage} />; // الصفحة الجديدة
      case "admin":
        return <AdminDashboard setCurrentPage={setCurrentPage} />;
      case "news": return (
        <div style={{ maxWidth: 1400, margin: "0 auto", padding: "32px 24px" }}>
          <h1
            style={{ fontFamily: "Playfair Display, serif", fontSize: 32, fontWeight: 800, marginBottom: 24 }}
            className="gradient-text"
          >
            الأخبار الاقتصادية
          </h1>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 20 }}>
            {MOCK_NEWS.map((article) => <NewsCard key={article.id} article={article} />)}
          </div>
        </div>
      );


      default: return <HomePage prices={prices} />;
    }
  };

  return (
    <>
      <GlobalStyles />
      <div style={{ position: "relative", zIndex: 1, minHeight: "100vh" }}>
        <Header currentPage={currentPage} setCurrentPage={setCurrentPage} user={user} setUser={setUser} />

        <PriceTicker prices={prices} />
        <main>{renderPage()}</main>
        <Footer />
        <MobileNav currentPage={currentPage} setCurrentPage={setCurrentPage} />
      </div>
    </>
  );
}
