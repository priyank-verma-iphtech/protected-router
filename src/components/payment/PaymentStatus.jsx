import React, { useEffect, useState } from "react";
import { loadStripe } from "@stripe/stripe-js";

const stripePromise = loadStripe("pk_test_51SarCxFJby645h1yOkaDj1M2HS7JuRpupaQOYEIb1cXeMMVfLKNQ2P6NFfSGMGcMv8UPUdTgbZHwGOkdBXpB905R00dwmROW8A");

const PaymentStatus = () => {
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    const checkStatus = async () => {
      const stripe = await stripePromise;

      const params = new URLSearchParams(window.location.search);
      const clientSecret = params.get("payment_intent_client_secret");

      if (!clientSecret) {
        setStatus("missing");
        return;
      }

      const { paymentIntent } =
        await stripe.retrievePaymentIntent(clientSecret);

      setStatus(paymentIntent.status);
    };

    checkStatus();
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "80px" }}>
      <h1>Payment Status</h1>

      {status === "loading" && <p>⏳ Checking payment status…</p>}
      {status === "succeeded" && <p>✅ Payment Successful!</p>}
      {status === "processing" && <p>🔄 Processing payment…</p>}
      {status === "requires_payment_method" && (
        <p>❌ Payment failed. Try again.</p>
      )}
      {status === "missing" && <p>⚠️ No client secret found in URL.</p>}
    </div>
  );
};

export default PaymentStatus;
