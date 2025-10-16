export const openRazorpay = orderData => {
  if (!window.Razorpay) {
    alert("Razorpay SDK not loaded!");
    return;
  }

  const options = {
    key: "rzp_test_RSphNiTfWyQCbU",
    amount: orderData.amountInPaise,
    currency: orderData.currency,
    name: "Payment App",
    description: orderData.orderId + " - "+orderData.productName,
    order_id: orderData.razorpayOrderID,
    handler: function (response) {
      alert("Payment Successful! your payment id : "+response.razorpay_payment_id);
      console.log("Payment success details:", response);
    },
    prefill: {
      name: orderData.customerName,
    },
    theme: {
      color: "#3399CC",
    },
  };
  console.log("Opening Razorpay with:", options); 
  const rzp = new window.Razorpay(options);
  rzp.open();
};