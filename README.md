# 🚀 Edge Router — Netlify Deployment Guide

## 📌 Requirements

To run this project, you need:

- A Netlify account
- A server or API backend (Upstream Server)
  - Example: VPS, custom API, or any HTTP service
- A valid HTTPS address for the server (preferred)
- Node.js (local testing only)

## ⚙️ Deploy on Netlify (Primary Method)

### 1. Import Project

Go to: [https://app.netlify.com](https://app.netlify.com)

Then:

**Add new site → Import existing project**

Select your repository:

`MaherTrader/edge-router`

### 2. Build Settings

- **Build command:** `npm run build`
- **Publish directory:** `public`

### 3. Add Environment Variable

Go to:

**Site settings → Environment variables**

Add this variable:


UPSTREAM_BASE=https://your-server.com:443

text

> **⚠️ Important:**  
> - Must be HTTPS  
> - Must include a port (e.g., `:443` or `:8443`)

### 4. Deploy

**Deploys → Trigger deploy**

## 🌐 How It Works

After deployment:
https://your-site.netlify.app

text

All requests are forwarded to `UPSTREAM_BASE`.

**Example:**

| Netlify                | Backend                              |
|------------------------|--------------------------------------|
| `/api/test`            | `https://your-server.com/api/test`   |
| `/login`               | `https://your-server.com/login`      |

## 🧠 Very Important Note

This project:

- ❌ Is **NOT** a server itself
- ✔️ Is **only** a relay / router
- ✔️ Does **NOT** work without a backend
