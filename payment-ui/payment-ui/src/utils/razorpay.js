export const openRazorpay = (orderData, customerId) => {
  if (!window.Razorpay) {
    alert("Razorpay SDK not loaded!");
    return;
  }
  console.log('Entered');
  const options = {
    key: "rzp_test_RSphNiTfWyQCbU",
    amount: orderData.amount || 10000,
    currency: orderData.currency || "INR",
    name: "Payment App",
    description: orderData.productName || "Test Transaction",
    order_id: orderData.razorpayOrderID,
    handler: function (response) {
      alert("Payment Successful!");
      console.log("Payment success details:", response);
    },
    prefill: {
      name: customerId,
      email: "test@example.com",
      contact: "96520660937",
    },
    theme: {
      color: "#3399cc",
    },
  };
  console.log("Opening Razorpay with:", options); 
  const rzp = new window.Razorpay(options);
  rzp.open();
};