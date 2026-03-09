/**
 * OSOUL PLATFORM — Node.js / Express Backend
 * server.js — Main entry point
 */

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors"); // تم إضافة الاستدعاء المفقود هنا
const helmet = require("helmet");
const cron = require("node-cron");
const rateLimit = require("express-rate-limit");
const axios = require("axios");
require("dotenv").config();

// 1. تعريف التطبيق
const app = express();

// 2. Security & Middleware
// الترتيب هنا مهم جداً: الـ Middlewares تسبق الـ Routes
app.use(helmet()); 

// إعداد CORS للسماح للفرونت إند بالوصول
app.use(cors({ 
  origin: process.env.FRONTEND_URL || "http://localhost:3000", 
  credentials: true 
}));

app.use(express.json({ limit: "10mb" })); // لفهم بيانات JSON المرسلة من الفرونت إند

// Rate limiting — حماية السيرفر من الهجمات (مثلاً 200 طلب كل 15 دقيقة لكل IP)
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, 
  max: 200,
  message: { error: "Too many requests, please try again later." },
});
app.use("/api/", apiLimiter);

// 3. MongoDB Connection
// تأكد أن المتغير في ملف .env اسمه MONGODB_URI
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("✅ Connected to MongoDB Atlas - Osoul DB"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// 4. Models (يفضل نقلها لمجلد models مستقبلاً)
const priceSchema = new mongoose.Schema({
  assetName: String,
  symbol: { type: String, unique: true },
  currentPrice: Number,
  changePercentage: Number,
  high24h: Number,
  low24h: Number,
  lastUpdated: { type: Date, default: Date.now }
}, { timestamps: true });

const Price = mongoose.models.Price || mongoose.model("Price", priceSchema);

// 5. Routes Registration
// تأكد من وجود هذه الملفات في مجلد routes
const authRoutes = require("./routes/auth");
const priceRoutes = require("./routes/prices");
const articleRoutes = require("./routes/articles");
const adminRoutes = require("./routes/admin");

app.use("/api/auth", require("./routes/auth"));
app.use("/api/prices", require("./routes/prices"));
app.use("/api/articles", require("./routes/articles"));
app.use("/api/admin", require("./routes/admin"));

// Health check رابط للتأكد أن السيرفر حي
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", uptime: process.uptime() });
});

// 6. Cron Job Logic (تحديث الأسعار تلقائياً كل 5 دقائق)
const previousPrices = {};
function calculateChange(symbol, newPrice) {
  const prev = previousPrices[symbol] || newPrice;
  const change = prev === 0 ? 0 : ((newPrice - prev) / prev) * 100;
  previousPrices[symbol] = newPrice;
  return parseFloat(change.toFixed(4));
}

cron.schedule("*/5 * * * *", async () => {
  console.log(`[CRON] Update started: ${new Date().toISOString()}`);
  try {
    if (process.env.METAL_API_KEY) {
      const res = await axios.get(`https://api.metalpriceapi.com/v1/latest?api_key=${process.env.METAL_API_KEY}&base=USD&currencies=XAU`);
      const goldPriceUSD = 1 / res.data.rates.XAU;
      
      await Price.findOneAndUpdate(
        { symbol: "XAU" },
        { 
          assetName: "ذهب (Gold)",
          currentPrice: goldPriceUSD, 
          changePercentage: calculateChange("XAU", goldPriceUSD),
          lastUpdated: new Date() 
        },
        { upsert: true }
      );
      console.log("✅ Gold price updated via Cron Job");
    }
  } catch (err) {
    console.error("[CRON] Error:", err.message);
  }
});

// 7. Global Error Handler (صيد الأخطاء غير المتوقعة)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Something went wrong in Osoul Server!" });
});

// 8. Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Osoul Server running on port ${PORT}`);
});