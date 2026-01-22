import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

const OrderSuccess = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();   // ✅ ADD THIS
  const [order, setOrder] = useState(null);
  const token = localStorage.getItem("access");

  useEffect(() => {
    axios
      .get(`http://127.0.0.1:8000/api/orders/${orderId}/`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => setOrder(res.data))
      .catch((err) => {
        console.error(err);
        alert("Failed to load order");
      });
  }, [orderId, token]);

  if (!order) return <h2>Loading...</h2>;

  return (
    <div className="order-success">
      <h1>🎉 Order Placed Successfully</h1>

      <p><b>Order ID:</b> {order.id}</p>
      <p><b>Total Paid:</b> ₹{order.total_amount}</p>
      <p><b>Status:</b> {order.status}</p>

      <button
        onClick={() => navigate("/my-orders")}
        className="mt-6 bg-black text-white px-6 py-3 rounded-lg"
      >
        View My Orders
      </button>
    </div>
  );
};

export default OrderSuccess;
