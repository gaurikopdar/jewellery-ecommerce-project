import { PayPalButtons } from "@paypal/react-paypal-js";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";

const Payment = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const token = localStorage.getItem("access");

  const orderId = state?.orderId;
  const amountINR = Number(state?.totalAmount); // ensure number

  if (!orderId || !amountINR) {
    return <p>Invalid payment request</p>;
  }

  // ✅ INR → USD (PayPal sandbox requirement)
  const INR_TO_USD = 0.012;
  const amountUSD = (amountINR * INR_TO_USD).toFixed(2);

  return (
    <div className="payment-page">
      <h2>Pay Securely</h2>
      <h3>₹{amountINR.toFixed(2)}</h3>

      <PayPalButtons
        createOrder={(data, actions) => {
          return actions.order.create({
            purchase_units: [
              {
                amount: {
                  currency_code: "USD",
                  value: amountUSD,
                },
              },
            ],
          });
        }}

        onApprove={async (data, actions) => {
          await actions.order.capture();

          try {
            await axios.post(
              "http://127.0.0.1:8000/api/payments/verify/",
              {
                order_id: orderId,
                paypal_order_id: data.orderID,
                amount_inr: amountINR.toFixed(2), // 🔥 STRING WITH 2 DECIMALS
                amount_usd: amountUSD,
              },
              {
                headers: {
                  Authorization: `Bearer ${token}`,
                },
              }
            );

            navigate(`/order-success/${orderId}`);

          } catch (err) {
            console.error(err.response?.data || err);
            alert("Payment verification failed");
          }
        }}

        onError={(err) => {
          console.error("PayPal Error:", err);
          alert("Payment failed");
        }}
      />
    </div>
  );
};

export default Payment;
