import React, { useState } from "react";
import axios from "axios";
import "./InitiatePayment.css";
import { openRazorpay } from "../utils/razorpay";
import { useNavigate } from "react-router-dom";

const InitiatePayment = () => {
  const [productName, setProductName] = useState("");
  const [amount, setAmount] = useState("");
  const [customerId, setCustomerId] = useState("");
  const [loading, setLoading] = useState(false);
  const [currency, setCurrency] = useState("");
  const navigate = useNavigate();

  const initiatePayment = async () => {
    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:8080/api/payment/initiate",
        {
          productName,
          amount: parseFloat(amount),
          customerId,
          currency
        }
      );
      console.log("Backend Response:", response.data);
      const orderData = response.data;

      if (orderData.rzpayOrderID) {
        openRazorpay(orderData, navigate);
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

        <select id="currency" onChange={(e) => setCurrency(e.target.value)}> 
          <option value="" disabled selected hidden>Select Currency</option>
          <option value="INR">INR</option>
          <option value="USD">USD</option>
          <option value="EUR">EUR</option>
        </select>

        <button onClick={initiatePayment} disabled={loading}>
          {loading ? "Processing..." : "Process the Payment"}
        </button>
      </div>
    </div>
  );
};

export default InitiatePayment;