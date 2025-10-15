import React, { useState } from "react";
import axios from "axios";
import "./InitiatePayment.css";
import { openRazorpay } from "../utils/razorpay";

const InitiatePayment = () => {
  const [productName, setProductName] = useState("");
  const [amount, setAmount] = useState("");
  const [customerId, setCustomerId] = useState("");
  const [loading, setLoading] = useState(false);

  const initiatePayment = async () => {
    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:8080/api/payment/initiate",
        {
          productName,
          amount: parseFloat(amount),
          customerId,
        }
      );
      console.log("Backend Response:", response.data);
      const orderData = response.data;

      if (orderData.rzpayOrderID) {
        openRazorpay(orderData, customerId);
      } else {
        console.error("rzpayOrderID missing in response");
      }

    } catch (error) {
      console.error("Error while initiating payment:", error);
      alert("Failed to create Razorpay order. Check console for details.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="payment-page">
      <div className="glass-container">
        <h2>Payment Via Razorpay</h2>

        <input
          type="text"
          placeholder="Product Name"
          value={productName}
          onChange={(e) => setProductName(e.target.value)}
        />
        <input
          type="number"
          placeholder="Amount (INR)"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <input
          type="text"
          placeholder="Customer ID / Name"
          value={customerId}
          onChange={(e) => setCustomerId(e.target.value)}
        />

        <button onClick={initiatePayment} disabled={loading}>
          {loading ? "Processing..." : "Process the Payment"}
        </button>
      </div>
    </div>
  );
};

export default InitiatePayment;