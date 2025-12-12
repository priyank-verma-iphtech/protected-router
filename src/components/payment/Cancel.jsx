import React, { useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setPaymentStatus } from "../../Redux/paymentSlice";

const Cancel = () => {
  const [searchParams] = useSearchParams();
  const status = searchParams.get("status");
  const dispatch = useDispatch();

  useEffect(() => {
    if (status === "cancel") {
      dispatch(setPaymentStatus("Payment Cancelled"));
    }
  }, [status]);

  return (
    <div className="text-center mt-20">
      <h1 className="text-red-600 text-4xl font-bold">Payment Cancelled ❌</h1>
      <Link to="/" className="mt-4 inline-block px-4 py-2 bg-gray-600 text-white rounded">
        Try Again
      </Link>
    </div>
  );
};

export default Cancel;
