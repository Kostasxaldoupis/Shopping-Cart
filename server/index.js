import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import Stripe from "stripe";
import products from "./data/products.json" with { type: "json" };

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Shopping Cart API is running 🚀",
    status: "OK",
  });
});

app.get("/api/products", (req, res) => {
  res.json(products);
});

app.post("/api/create-checkout-session", async (req, res) => {
  try {
    const { items } = req.body;

    const lineItems = items.map((cartItem) => {
      const product = products.find((p) => p.id === cartItem.id);

      if (!product) {
        throw new Error(`Product with ID ${cartItem.id} not found.`);
      }

      return {
        price_data: {
          currency: "eur",
          product_data: {
            name: product.name,
          },
          unit_amount: Math.round(product.price * 100),
        },
        quantity: cartItem.quantity,
      };
    });

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      line_items: lineItems,
      // success_url: "http://localhost:5173/success",
      // cancel_url: "http://localhost:5173/cancel",
      success_url: "http://localhost:5173/success",
      cancel_url: "http://localhost:5173/cancel",
    });

    res.json({
      url: session.url,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: error.message,
    });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
