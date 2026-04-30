 🚀 Edge Router — Netlify Deployment Guide
📌 Requirements (پیش‌نیازها)

برای اجرای این پروژه نیاز داری به:

یک حساب Netlify
یک سرور یا API Backend (Upstream Server)
مثال: VPS، API شخصی، یا هر سرویس HTTP
آدرس HTTPS معتبر برای سرور (ترجیحاً)
Node.js (فقط برای لوکال تست)
⚙️ Deploy on Netlify (روش اصلی)
1. Import Project

برو به:

https://app.netlify.com

بعد:

Add new site → Import existing project

ریپوی خودت را انتخاب کن:

MaherTrader/edge-router
2. Build Settings
Build command: npm run build
Publish directory: public
3. Add Environment Variable

برو به:

Site settings → Environment variables

و اینو اضافه کن:

UPSTREAM_BASE=https://your-server.com:443
⚠️ مهم:
باید HTTPS باشد
باید port داشته باشد (مثل :443 یا :8443)
4. Deploy
Deploys → Trigger deploy
🌐 نحوه کار

بعد از Deploy:

https://your-site.netlify.app

تمام request ها به این منتقل می‌شوند:

UPSTREAM_BASE
مثال:
Netlify	Backend
/api/test	https://your-server.com/api/test
/login	https://your-server.com/login
🧠 نکته مهم (خیلی مهم)

این پروژه:

خودش سرور نیست ❌
فقط یک Relay / Router است ✔
بدون backend کار نمی‌کند ✔
