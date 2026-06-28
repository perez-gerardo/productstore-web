# productstore-web

Frontend for **ProductStore**, a full-stack mini marketplace built as part of the *Desarrollo de Aplicaciones Web Avanzado* course at TECSUP (Week 15).

Live demo: **[productstore.vercel.app](https://productstore.vercel.app)** *(update after deploy)*

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Fonts | Archivo + Inter (Google Fonts) |
| Icons | Lucide React |
| Auth | JWT via HttpOnly cookie (set by API) |

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx           # Root layout — fonts, Navbar, Footer
│   ├── globals.css          # Global styles
│   ├── page.tsx             # Home — hero + category filter + product grid
│   ├── login/page.tsx       # Login form
│   ├── register/page.tsx    # Register form
│   ├── admin/page.tsx       # Admin dashboard — CRUD products (ADMIN only)
│   └── products/
│       └── [id]/page.tsx    # Product detail page
├── components/
│   ├── Navbar.tsx           # Sticky navbar — role-aware links
│   ├── Footer.tsx           # Dark footer
│   └── ui/
│       └── ArrowBadgeButton.tsx  # Signature pill CTA button
├── middleware.ts             # Next.js middleware — route protection by role
└── types/
    └── product.ts           # TypeScript interfaces
```

## ✨ Features

- 🏪 **Product catalog** with real-time data from API
- 🗂️ **Category filter** — chip-based filtering
- 🔐 **Authentication** — Login / Register with JWT (HttpOnly cookie)
- 🛡️ **Route protection** — `/admin` requires ADMIN role (Next.js middleware)
- 🎛️ **Admin dashboard** — Full CRUD for products
- 📱 **Fully responsive** — Mobile-first design
- 🎨 **Premium design** — Dark hero, lime accent, Archivo font

## 🚀 Local Setup

```bash
# 1. Clone the repo
git clone https://github.com/perez-gerardo/productstore-web.git
cd productstore-web

# 2. Install dependencies
npm install

# 3. Configure environment
echo "NEXT_PUBLIC_API_URL=http://localhost:3001/api" > .env.local

# 4. Start dev server (make sure backend is running on :3001)
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## ⚙️ Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `NEXT_PUBLIC_API_URL` | Backend API base URL | `https://productstore-api.onrender.com/api` |

## 🔐 Route Protection Matrix

| Route | Guest | CUSTOMER | ADMIN |
|-------|-------|----------|-------|
| `/` | ✅ | ✅ | ✅ |
| `/products/:id` | ✅ | ✅ | ✅ |
| `/login` | ✅ | ↩ home | ↩ home |
| `/register` | ✅ | ↩ home | ↩ home |
| `/admin` | ❌ → login | ❌ → home | ✅ |

## 🚢 Deployment

Deployed on **Vercel**.

```bash
npx vercel --prod
```

## 👤 Author

**Gerardo Perez Antonio**  
5th Cycle — Diseño y Desarrollo de Software · TECSUP  
[LinkedIn](https://linkedin.com/in/gerardo-perezz) · [GitHub](https://github.com/perez-gerardo)
