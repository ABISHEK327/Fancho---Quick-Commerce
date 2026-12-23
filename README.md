# Fancho Quick Commerce Demo

A browser-based quick-commerce storefront with product categories, search, sorting, flash deals, wishlist, cart, coupon codes, demo sign-in and a simulated checkout flow.

## Requirements
- Node.js 18 or newer

## Run locally
1. Extract the ZIP file.
2. Open a terminal in the `Fancho-main` folder (the folder containing `package.json`).
3. Run:
   ```bash
   npm start
   ```
4. Open http://localhost:3000 in your browser.

You can also open `index.html` directly, but using the local server is recommended.

## Important demo notes
- Sign-in and OTP are demonstration flows; no real SMS is sent.
- Checkout and delivery tracking are simulations; no payment or real order is created.
- Cart, wishlist and demo account details are stored in the browser's local storage.
- Product data is currently maintained in `app.js`.
