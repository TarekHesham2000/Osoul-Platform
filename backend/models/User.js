const mongoose = require('mongoose');

// 1. تعريف الـ Schema (تأكد من الاسم هنا)
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, default: 'user' } // أضفنا هذا لدعم صلاحيات الأدمن
}, { timestamps: true });

// 2. تصدير الموديل (يجب أن يتطابق الاسم مع المعرف فوق)
module.exports = mongoose.model('User', userSchema);