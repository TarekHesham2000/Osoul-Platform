const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken'); // لازم نتأكد إننا طببنا المكتبة دي
const User = require('../models/User');

// 1. رابط التسجيل (Register) - اللي كان عندك
router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    let user = await User.findOne({ email });
    if (user) return res.status(400).json({ error: 'هذا البريد الإلكتروني مسجل بالفعل' });

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    user = new User({ name, email, password: hashedPassword });
    await user.save();
    
    res.status(201).json({ msg: 'تم إنشاء الحساب بنجاح' });
  } catch (err) {
    res.status(500).json({ error: 'خطأ في السيرفر' });
  }
});

// 2. رابط تسجيل الدخول (Login) - ده الجزء اللي كان ناقصك!
// دالة تسجيل الدخول
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ error: 'بيانات الدخول غير صحيحة' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ error: 'بيانات الدخول غير صحيحة' });

    // لازم تكون مثبت jwt: npm install jsonwebtoken
    const jwt = require('jsonwebtoken');
    const token = jwt.sign({ id: user._id }, 'osoul_secret_key', { expiresIn: '1d' });

    res.json({ token, user: { name: user.name, email: user.email } });
  } catch (err) {
    res.status(500).json({ error: 'خطأ في السيرفر' });
  }
});

module.exports = router;