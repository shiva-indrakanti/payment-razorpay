import React, { useState } from "react";
import axios from "axios";

const InitiatePayment = () => {

    const [productName, setProductName] = useState("");
    const [amount, setAmount] = useState("");
    const [customerId, setCustomerId] = useState("");
    const [loading, setLoading] = useState(false);
    const [responseData, setResponseData] = useState(null);

    const initiatePayment = async () => {
        try {
            setLoading(true);
            setResponseData(null);

            const response = await axios.post("http://localhost:8080/api/payment/initiate", {
                productName,
                amount: parseFloat(amount),
                customerId,
            });
            console.log("Backend Response:", response.data);
            setResponseData(response.data);
        } catch (error) {
            console.error("Error while initiating payment:", error);
            alert("Failed to create Razorpay order. Check console for details.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
            <h2 className="text-2xl font-semibold mb-6">Create Razorpay Order</h2>

            <div className="flex flex-col w-80 gap-3">
                <input
                    type="text"
                    placeholder="Product Name"
                    value={productName}
                    onChange={(e) => setProductName(e.target.value)}
                    className="p-2 border rounded-md"
                />
                <input
                    type="number"
                    placeholder="Amount (INR)"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="p-2 border rounded-md"
                />
                <input
                    type="text"
                    placeholder="Customer ID / Name"
                    value={customerId}
                    onChange={(e) => setCustomerId(e.target.value)}
                    className="p-2 border rounded-md"
                />

                <button
                    onClick={initiatePayment}
                    disabled={loading}
                    className={`mt-2 px-6 py-2 text-white font-medium rounded-md shadow-md ${loading ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
                        }`}
                >
                    {loading ? "Processing..." : "Process the Payment"}
                </button>
            </div>

            {responseData && (
                <div className="mt-6 p-4 bg-white shadow rounded-md w-96 text-left">
                    <h3 className="font-semibold mb-2 text-green-700">Order Created Successfully!</h3>
                    <pre className="text-sm bg-gray-100 p-2 rounded-md overflow-x-auto">
                        {JSON.stringify(responseData, null, 2)}
                    </pre>
                </div>
            )}
        </div>
    );
};

export default InitiatePayment;