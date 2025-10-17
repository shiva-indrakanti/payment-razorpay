import React from "react";
import { useLocation } from "react-router-dom";
import "./PostPayment.css";

const PaymentSuccess = () => {
  const location = useLocation();
  const paymentID = location.state?.paymentID;

  if (!paymentID) return <h2>No payment data found!</h2>;

  return (
    <div className="payment-success-page">
      <div className="glass-card">
        <h2>🎉 Payment Successful!</h2>
        <p><strong>Payment ID:</strong> {paymentID}</p>
      </div>
    </div>
  );
};

export default PaymentSuccess;
