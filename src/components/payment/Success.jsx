import React, { useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setPaymentStatus } from "../../Redux/paymentSlice";

const Success = () => {
  const [searchParams] = useSearchParams();
  const status = searchParams.get("status");
  const dispatch = useDispatch();

  useEffect(() => {
    if (status === "success") {
      dispatch(setPaymentStatus("Payment Successful"));
    }
  }, [status]);

  return (
    <div className="text-center mt-20">
      <h1 className="text-green-600 text-4xl font-bold">Payment Successful 🎉</h1>
      <Link to="/" className="mt-4 inline-block px-4 py-2 bg-blue-500 text-white rounded">
        Go Home
      </Link>
    </div>
  );
};

export default Success;
