import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const OrderSummary = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();
  const token = localStorage.getItem("access");

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/cart/view/", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setItems(res.data || []);
      })
      .catch((err) => {
        console.error(err);
        setItems([]);
      })
      .finally(() => setLoading(false));
  }, [token]);

  const totalAmount = items.reduce(
    (sum, item) => sum + item.product_price * item.quantity,
    0
  );

  const createOrder = async () => {
  try {
    const address = JSON.parse(
      localStorage.getItem("checkout_address")
    );

    const res = await axios.post(
      "http://127.0.0.1:8000/api/orders/create/",
      address,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    navigate("/payment", {
      state: {
        orderId: res.data.order_id,
        totalAmount: res.data.total_amount,
      },
    });

  } catch (err) {
    console.error(err.response?.data || err);
    alert("Failed to create order");
  }
};


  if (loading) return <p>Loading...</p>;

  if (items.length === 0) {
    return <p>Your cart is empty</p>;
  }

  return (
    <div className="order-summary">
      <h2>Order Summary</h2>

      {items.map((item) => (
        <div key={item.id}>
          <p>{item.product_name}</p>
          <p>
            ₹{item.product_price} × {item.quantity}
          </p>
        </div>
      ))}

      <h3>Total: ₹{totalAmount}</h3>

      <button onClick={createOrder}>
        Proceed to Payment
      </button>
    </div>
  );
};

export default OrderSummary;
