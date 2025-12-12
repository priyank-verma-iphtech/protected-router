import * as React from 'react';

function BuyButtonComponent() {
  // Paste the stripe-buy-button snippet in your React component
  return (
    <stripe-buy-button
      buy-button-id="'{{BUY_BUTTON_ID}}'"
      publishable-key="pk_test_51SarCxFJby645h1yOkaDj1M2HS7JuRpupaQOYEIb1cXeMMVfLKNQ2P6NFfSGMGcMv8UPUdTgbZHwGOkdBXpB905R00dwmROW8A"
    >
    </stripe-buy-button>
  );
}

export default BuyButtonComponent;