# GOODSTUFF — Curated 1-of-1 Thrift & Preloved

A minimalist, mobile-friendly web catalog for **GOODSTUFF**, designed to showcase curated 1-of-1 thrift and preloved pieces with fast WhatsApp ordering and an integrated **Supabase** admin panel for real-time inventory management.

## Overview

This project replaces manual social-media catalog posts and chat lists with a clean, responsive web storefront. Customers can browse items effortlessly on mobile, while store owners can manage drops, upload product photos, and update stock status without touching any code.

## Key Features

### Public Catalog
- **Minimalist Editorial Layout:** Product-first, responsive design built for both desktop and mobile screens.
- **Product Detail Modal:** Displays image galleries, category, size, measurements (cm), condition, transparent defect notes, pricing, and availability status (`AVAILABLE` / `SOLD`).
- **Quick WhatsApp Checkout:** Direct order button that opens WhatsApp with a pre-formatted message to speed up transactions.

### Admin Panel (`/admin`)
- **Authentication:** Protected login and logout powered by **Supabase Auth**.
- **Inventory Management:** Add new drops with full product details and multi-image uploads directly to **Supabase Storage**.
- **Fast Stock Control:** Toggle item status (`AVAILABLE` ↔ `SOLD`) and remove items directly from the dashboard.

## Tech Stack

- **Frontend:** React, Vite, JavaScript (ES Modules / JSX)
- **Styling & Markup:** CSS, HTML
- **Backend-as-a-Service:** Supabase
  - **PostgreSQL Database:** Stores product listings (`public.drops`)
  - **Storage:** Hosts product images (`thrift-images`)
  - **Auth:** Secures admin access
- **Security:** Row Level Security (RLS) restricts write operations to authenticated admins while allowing public read access to the catalog.

## Application Flow

1. Visitors open the storefront to browse the latest 1-of-1 drops.
2. Selecting an item opens a detail modal with full measurements, condition, and defect notes.
3. Interested buyers click the order button to continue checkout via WhatsApp.
4. Admins sign in at `/admin` to publish new items, upload photos, mark items as `SOLD`, or delete listings.

## Project Structure

```text
goodstuff/
├── index.html                  # HTML entry point & metadata
├── public/
│   └── data/drops.json         # Local fallback catalog data
└── src/
    ├── components/             # UI components (Navbar, CatalogGrid, ProductModal, AdminPage, etc.)
    ├── lib/                    # Supabase client initialization
    └── services/               # Data fetching & image upload logic (dropsService.js)