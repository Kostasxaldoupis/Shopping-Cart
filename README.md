# Shopping Cart

A simple shopping cart built with React, TypeScript, Express, and Stripe Checkout.

## Features

- Browse products
- Add and remove items from the cart
- View cart total
- Stripe Checkout integration
- Success and cancel pages
- Uses Stripe Test Mode (no real payments)

## Technologies

- React
- TypeScript
- Bootstrap
- Express.js
- Stripe API
- Node.js

## Installation

### Frontend

```bash
npm install
npm run dev
```

### Backend

```bash
cd server
npm install
npm start
```

Create a `.env` file inside the `server` folder:

```env
STRIPE_SECRET_KEY=your_stripe_secret_key
PORT=3000
```

## Stripe Test Mode

This project uses Stripe's sandbox environment for testing.

Use one of Stripe's test card numbers, for example:

```
4242 4242 4242 4242
```

Any future expiry date and any 3-digit CVC will work.

## Disclaimer

This project is for educational purposes only. No real payments are processed.