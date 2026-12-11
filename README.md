# 🛍️ Meesho Web Clone - Full Featured E-Commerce Website

100% authentic, responsive Meesho Clone built with exact Meesho brand UI, typography, color palette, mega menu dropdowns, live search autocomplete, comprehensive filtering & sorting, product quick-view modal, pincode validator, slide-in cart drawer, dynamic discount coupon engine, multi-step checkout with address & payment options, order confirmation with confetti celebrations, orders tracking timeline, wishlist, supplier hub, and OTP authentication simulation.

---

## 🎨 Official Meesho Brand Colors & Design Specs
- **Meesho Primary Magenta / Wine**: `#9f2089` (Header, Primary Buttons, Active Tabs)
- **Meesho Dark Magenta**: `#80146d` (Hover States)
- **Meesho Accent Pink**: `#f43397` (Logo Accent Dot, Wishlist, Badges)
- **Meesho Light Pink**: `#fdebf4` / `#fdf2f8` (Hero Banner, Highlights, Backgrounds)
- **Meesho Rating Green**: `#23b475` (Rating Badges)
- **Free Delivery Green**: `#038d63` / `#ecfdf5`
- **Background**: `#f8f8fb` / `#ffffff`
- **Typography**: Plus Jakarta Sans, Inter, Roboto

---

## 🚀 Key Features Included (Ek Bhi Feature Nahi Chhuta)

1. **Header & Mega Navigation**:
   - Iconic `meesho.` vector typography logo.
   - Live Search Bar with autocomplete suggestions as you type.
   - Download App modal with interactive QR Code.
   - "Become a Supplier" registration portal (0% commission promo).
   - User Profile dropdown (Sign In / Sign Out, My Orders, Wishlist).
   - Sliding Cart drawer button with real-time count badge.
   - **Full Desktop Mega-Menu**: Multi-column subcategories for:
     - Women Ethnic (Sarees, Kurtis, Kurta Sets, Lehengas)
     - Women Western (Tops, Dresses, Bottomwear)
     - Men (T-shirts, Shirts, Jeans, Footwear, Ethnic)
     - Kids (Infant, Boys, Girls, Toys)
     - Home & Kitchen (Bedsheets, Cookware, Decor)
     - Beauty & Health (Lipsticks, Skincare, Haircare)
     - Jewellery & Accessories (Kundan sets, Bangles, Earrings)
     - Bags & Footwear
     - Electronics & Gadgets (Smartwatches, Neckbands)

2. **Hero & Promotional Deals**:
   - Hero Banner: "Lowest Prices, Best Quality Shopping" with Free Delivery, COD, and Easy Returns value props.
   - Quick Budget Deals Bar: "Under ₹99", "Under ₹199", "Under ₹299", "Under ₹499" instant filters.
   - Top Category circular avatar grid with hover animations.

3. **Catalog Filtering & Sorting**:
   - Filter by Gender (All, Women, Men, Kids).
   - Filter by Price Ranges (Under ₹199, ₹200-₹499, ₹500-₹999, ₹1000+).
   - Filter by Customer Rating (4.0+ ★, 3.5+ ★, 3.0+ ★).
   - Filter by Colors (swatches with visual checkmark indicator).
   - Filter by Fabric (Cotton, Rayon, Georgette, Silk, Denim, Mesh, etc.).
   - Assured "Meesho Mall" filter toggle.
   - Sort By: Relevance, Price (Low to High), Price (High to Low), Rating (High to Low), New Arrivals.

4. **Product Card & Quick View Modal**:
   - Realistic Indian fashion & e-commerce product photos with hover zoom.
   - Wishlist Heart toggle with persistent state.
   - Product Details Modal:
     - Thumbnail image gallery switcher.
     - Size Selector (S, M, L, XL, XXL, Free Size).
     - Delivery Pincode Checker with estimated delivery dates.
     - Product Specifications table (Fabric, Pattern, Occasion, Sold By).
     - Rating breakdown progress bars & customer reviews with verified badges.
     - "Add to Cart" and "Buy Now" instant action buttons.

5. **Slide-In Cart Drawer & Coupon Engine**:
   - Real-time quantity adjustments (`-` / `+`) and item removal.
   - Promo Code / Coupon Engine:
     - `MEESHO50` (Flat ₹50 Off)
     - `FIRST100` (Flat ₹100 Off)
     - `SAVEMORE` (15% Off)
     - `MEESHODEAL` (Flat ₹30 Off)
   - Live Order Summary: Total Price, MRP Discount, Coupon Savings, Free Delivery, Grand Total.

6. **Full Multi-Step Checkout Flow**:
   - **Step 1**: Delivery Address Form (Full Name, Phone, Flat/House, Area/Colony, Pincode, City, State) with local storage saving.
   - **Step 2**: Payment Method (Cash on Delivery / COD, UPI via GPay/PhonePe/Paytm, Credit/Debit Card).
   - **Step 3**: Order Review & Confirmation.
   - **Order Placed Celebration**: Animated Confetti shower, Unique Order ID, Delivery timeline tracking bar!

7. **My Orders & Tracking Timeline**:
   - Persistent order history with visual timeline (`Placed` ➔ `Packed` ➔ `Shipped` ➔ `Delivered`).
   - Download Invoice simulation.

8. **User Login / OTP Simulation**:
   - Phone number input with 6-digit OTP verification simulation.
   - Header profile updates with logged-in user name.

9. **100% Mobile Responsive App Feel**:
   - Mobile search bar.
   - Bottom Navigation Bar (Home, Categories, Mall, Orders, Account) just like the official Meesho Android & iOS app.

---

## 🏃 How to Run the Website

### Option 1: Directly Open in Any Browser
Simply double-click `index.html` or open it in Chrome, Edge, Brave, or Firefox. Everything works completely standalone!

### Option 2: Run with Node.js Server
Open your terminal in `C:\Vicky\Meesho` and run:

```bash
npm start
```
or
```bash
node server.js
```

Then open your browser at:
👉 **`http://localhost:3000`**

---

## 📁 File Structure
- `index.html` - Master HTML file with semantic structure, header, mega menu, hero, filters, grid, modals, checkout, and footer.
- `styles.css` - Custom styling for exact Meesho UI, colors, custom scrollbars, animations, confetti, badges, and modals.
- `data.js` - Rich dataset of categories, subcategories, products, specifications, coupons, and reviews.
- `app.js` - Complete application logic and state management.
- `server.js` - Zero-dependency Node.js HTTP server.
- `package.json` - Project metadata and npm start script.
