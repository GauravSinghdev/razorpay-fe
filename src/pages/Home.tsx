import { Link } from "react-router-dom";
import { axiosInstance } from "../lib/axios";
import { useEffect } from "react";

const Home = () => {
  // Ensure Razorpay script is loaded once
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  const handleBuy = async () => {
    try {
      // 1. Call backend to create Razorpay order
      const { data } = await axiosInstance.post(
        "/billing/ini-subscribe",
        {},
        {
          headers: {
            Authorization: "Bearer " + localStorage.getItem("otpJWToken"),
          },
        }
      );

      // 2. Configure Razorpay Checkout
      const options = {
        key: data.razorpayKey,
        amount: data.amount,
        currency: data.currency,
        name: "My SaaS App",
        description: "Subscription Payment",
        order_id: data.orderId,
        handler: async function (response: any) {
          console.log("Payment success ✅", response);

          // (Optional) Verify with backend for instant confirmation
          //   await axiosInstance.post(
          //     "/billing/verify",
          //     {
          //       razorpay_payment_id: response.razorpay_payment_id,
          //       razorpay_order_id: response.razorpay_order_id,
          //       razorpay_signature: response.razorpay_signature,
          //       dbOrderId: data.dbOrderId,
          //     },
          //     {
          //       headers: {
          //         Authorization: "Bearer " + localStorage.getItem("otpJWToken"),
          //       },
          //     }
          //   );
        },
        prefill: {
          name: "Gaurav Singh",
          email: "gaurav@example.com",
          //   contact: "9999999999",
        },
        theme: {
          color: "#3399cc",
        },
        method: {
          upi: true, // Enables UPI
          card: true,
          netbanking: true,
          wallet: true,
          paylater:true
        },
      };

      // 3. Open Razorpay checkout
      // @ts-ignore
      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      console.error("Payment Error:", error);
    }
  };

  return (
    <div className="h-screen flex justify-between max-w-6xl mx-auto border p-10">
      Home Page
      <div>
        <Link to={"/auth"} className="border p-2">
          Login
        </Link>
      </div>
      <div>
        <button
          onClick={handleBuy}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Buy
        </button>
      </div>
    </div>
  );
};

export default Home;
