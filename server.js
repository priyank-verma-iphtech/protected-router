import express from "express";
import Stripe from "stripe";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

const stripe = new Stripe("sk_test_51SarCxFJby645h1yDFLVUrPW2skGkn2qLKMBRc2lMMfeJhepySQipk10yX5ehfB2mAXrDJQScLDmEl8GTvB9HWFj00ZKEQLHSJ"); // your SECRET key

app.post("/create-checkout-session", async (req, res) => {
  const { title, price, thumbnail } = req.body;

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: [
      {
        price_data: {
          currency: "usd",
          product_data: {
            name: title,
            images: [thumbnail],
          },
          unit_amount: price * 100,
        },
        quantity: 1,
      },
    ],
    success_url: "http://localhost:5173/status?success=true",
    cancel_url: "http://localhost:5173/status?canceled=true",
  });

  res.json({ url: session.url });
});

app.listen(3000, () => console.log("SERVER RUNNING ON 3000"));
