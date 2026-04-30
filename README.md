# edge-router
Lightweight edge function for request routing and header normalization.

# 🚀 Edge Router

Lightweight edge function for request routing and header normalization.  
Built on Netlify Edge Functions for fast, global request handling.

---

## ✨ Features

- ⚡ Edge execution (low latency)
- 🔁 Request routing to configurable upstream
- 🧹 Header filtering & normalization
- 🌐 Preserves client IP (`x-forwarded-for`)
- 📦 No build step required

---

## 📁 Structure
edge-router/
│
├── src/               # Core routing logic
├── middleware/        # Middleware handlers
├── routes/            # Route definitions
├── utils/             # Helper functions
├── config/            # Configuration files
└── index.js           # Entry point

---

## ⚙️ Installation
git clone https://github.com/MaherTrader/edge-router.git
cd edge-router
npm install
