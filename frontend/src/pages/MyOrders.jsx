import { useEffect, useState } from "react";
import axios from "axios";

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const token = localStorage.getItem("access");

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/orders/my-orders/", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setOrders(res.data))
      .catch(() => alert("Failed to load orders"));
  }, [token]);

  if (orders.length === 0) {
    return <h2 className="text-center mt-10">No orders found</h2>;
  }

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-6">My Orders</h2>

      {orders.map((order) => (
        <div key={order.id} className="border p-4 mb-6 rounded-lg bg-white shadow">
          <p><b>Order ID:</b> #{order.id}</p>
          <p><b>Total:</b> ₹{order.total_amount}</p>
          <p><b>Date:</b> {new Date(order.created_at).toLocaleDateString()}</p>

          <hr className="my-3" />

          {order.items.map((item, i) => (
            <div key={i} className="flex gap-4 items-center mb-2">
              <img
                src={`http://127.0.0.1:8000${item.product_image}`}
                className="h-16 w-16 object-cover rounded"
                alt={item.product_name}
              />
              <div>
                <p>{item.product_name}</p>
                <p className="text-sm text-gray-500">
                  Qty: {item.quantity} | ₹{item.price}
                </p>
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

export default MyOrders;
