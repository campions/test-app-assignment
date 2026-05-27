# ShopVault — React E-Commerce App

A modern, full-featured e-commerce application built as part of a React intern assessment.

Live Demo: _[Deploy to Vercel and add link here]_

---

## Features

- **Authentication** — Login & Signup with form validation; session persisted in Redux + localStorage
- **Product Listing** — Grid of all products with real-time debounced search, category filtering, and multi-sort
- **Product Details** — Full details page with quantity selector, related products, and add-to-cart / wishlist actions
- **Shopping Cart** — Add, remove, adjust quantities; free shipping threshold; order summary
- **Wishlist** — Save products for later; move to cart in one click; persisted across sessions
- **Checkout** — Multi-section form (shipping + payment); fake order success modal; clears cart on confirm
- **Dark / Light Theme** — Persisted in localStorage; respects system preference on first visit
- **Protected Routes** — Checkout requires authentication; redirects back after login
- **Toast Notifications** — Actionable feedback on every cart/wishlist/auth event
- **Framer Motion** — Page entry animations, card hover effects, animated filter panel, modal transitions
- **Lazy Loading** — All 8 pages code-split with React.lazy + Suspense
- **Skeleton Loaders** — Product card skeletons shown during API fetch
- **Responsive Design** — 1 → 2 → 4 column grid via Tailwind breakpoints; mobile navigation

---

## Tech Stack

| Layer         | Library                          |
| ------------- | -------------------------------- |
| Framework     | React 18 + Vite                  |
| State         | Redux Toolkit + React-Redux      |
| Routing       | React Router v6                  |
| Styling       | TailwindCSS v3 (dark mode: class)|
| HTTP          | Axios                            |
| Animations    | Framer Motion                    |
| Notifications | React Hot Toast                  |
| Icons         | React Icons (Feather)            |
| Language      | TypeScript                       |

---

## Setup Instructions

```bash
# 1. Clone the repo
git clone <your-repo-url>
cd my-app

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev
# → http://localhost:5173

# 4. Build for production
npm run build

# 5. Preview production build
npm run preview
```

---

## Folder Structure

```text
src/
├── api/              # Axios API layer (fakestoreapi.com)
├── app/              # Redux store configuration + localStorage persistence
├── components/
│   ├── common/       # Navbar, Footer
│   ├── product/      # ProductCard, ProductSkeleton
│   └── ui/           # Button, Input (reusable primitives)
├── features/
│   ├── auth/         # authSlice + authSelectors
│   ├── cart/         # cartSlice (persisted)
│   ├── products/     # productSlice + productThunks (createAsyncThunk)
│   └── wishlist/     # wishlistSlice (persisted)
├── hooks/            # useAppDispatch, useAppSelector, useDebounce
├── layouts/          # MainLayout (Navbar + Outlet + Footer + theme state)
├── pages/            # Login, Signup, Home, Products, ProductDetails, Cart, Wishlist, Checkout
├── router/           # AppRouter — lazy routes + ProtectedRoute
├── types/            # Product, CartItem, User, SortOption
├── App.tsx
└── main.tsx
```

---

## Redux Architecture

```text
store
├── auth      { user, isAuthenticated }             ← persisted to localStorage
├── products  { items, status, categories, filters } ← fetched from API
├── cart      { items: CartItem[] }                 ← persisted to localStorage
└── wishlist  { items: Product[] }                  ← persisted to localStorage
```

- `createAsyncThunk` fetches products + categories in a single parallel Promise.all call
- Cart and wishlist are hydrated from localStorage via `preloadedState` at store init
- `store.subscribe()` writes cart/wishlist/auth back to localStorage on every state change
- Filtering/sorting is computed client-side with `useMemo` — no extra API calls
- Typed hooks (`useAppDispatch`, `useAppSelector`) enforce type safety throughout

---

## API

All data from [Fake Store API](https://fakestoreapi.com):

- `GET /products` — all products
- `GET /products/categories` — category list
- `GET /products/:id` — single product

---

## Bonus Features Implemented

- Debounced search (500ms via `useDebounce`)
- Protected checkout route with redirect-back after login
- Lazy loading + code splitting for all 8 pages
- Dark / light theme switcher (localStorage + `prefers-color-scheme`)
- Toast notifications (React Hot Toast)
- Framer Motion animations throughout
- Skeleton loaders during data fetching
- `useMemo` for derived product lists (no selector overhead)

---

## Deployment

Recommended: **Vercel**

```bash
npm install -g vercel
vercel --prod
```

Or connect the GitHub repo to vercel.com for automatic CI/CD on every push.
