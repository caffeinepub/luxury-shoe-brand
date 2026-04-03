# Luxury Shoe Brand

## Current State
New project — no existing application files.

## Requested Changes (Diff)

### Add
- Full luxury men's shoe e-commerce storefront
- Homepage with: Hero, Featured Products, Brand Story, Why Choose Us, Testimonials, Footer
- Product detail page with image zoom, size selector, Add to Cart
- Sliding cart drawer with quantity adjustment and order summary
- Multi-step checkout flow: Shipping Info → Order Review → Confirmation
- Admin management panel (add/edit/remove products: name, description, price, images, sizes)
- Scroll-reveal animations, smooth page transitions
- Sticky nav that becomes opaque on scroll
- Role-based access control (admin vs. public user)
- Blob storage for product images

### Modify
- N/A (new project)

### Remove
- N/A (new project)

## Implementation Plan

### Backend (Motoko)
- Product data model: id, name, description, price, imageUrls[], availableSizes[], createdAt
- CRUD operations for products (admin-gated: createProduct, updateProduct, deleteProduct)
- Public reads: getProducts, getProduct(id)
- Cart stored client-side (no backend cart needed)
- Order model: id, items[], shippingInfo, total, status, createdAt
- placeOrder() — stores order on-chain
- getOrders() — admin-only, list all orders
- Authorization: admin role for product/order management

### Frontend (React + TypeScript + Tailwind)
- Color tokens: deep brown (#3D1F00), black (#0A0A0A), cream (#FAF6F0), gold (#C9A84C)
- Typography: Playfair Display (serif headings), Inter (body)
- Pages: Home, ProductDetail, Cart, Checkout (multi-step), OrderConfirmation, Admin
- Components: Navbar (sticky + scroll-opaque), HeroSection, ProductGrid, ProductCard, CartDrawer, CheckoutStepper, AdminPanel
- Scroll-reveal via Intersection Observer
- Image zoom on hover via CSS transform
- Mobile-first responsive grid
- Authorization: admin login gates admin panel
