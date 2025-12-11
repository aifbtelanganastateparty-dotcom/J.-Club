# J. Club - Premium Clothing Web App

A premium, modern e-commerce web application built with Next.js, TypeScript, and Tailwind CSS.

## Features

- 🛍️ **Product Catalog** - Browse a curated collection of premium clothing
- 🔍 **Category Filtering** - Filter products by category (Formal, Outerwear, Casual, Accessories)
- 📱 **Responsive Design** - Beautiful UI that works on all devices
- 🛒 **Shopping Cart** - Add items to cart with persistent storage
- 🎨 **Premium UI** - Elegant design with smooth animations and transitions
- ⚡ **Next.js 14** - Built with the latest Next.js App Router

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation

1. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

2. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/                 # Next.js app directory
│   ├── cart/           # Shopping cart page
│   ├── products/       # Product listing and detail pages
│   ├── layout.tsx      # Root layout
│   └── page.tsx        # Home page
├── components/         # React components
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── ProductCard.tsx
│   └── AddToCartButton.tsx
├── context/           # React context providers
│   └── CartContext.tsx
├── data/             # Sample product data
│   └── products.ts
└── types/            # TypeScript type definitions
    └── product.ts
```

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **State Management:** React Context API

## Build for Production

```bash
npm run build
npm start
```

## Customization

- Edit product data in `data/products.ts`
- Customize styling in `tailwind.config.ts` and `app/globals.css`
- Modify components in the `components/` directory

## License

MIT

