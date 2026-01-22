import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const token = localStorage.getItem("access");
  const navigate = useNavigate();

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🔹 LOAD CART
  const loadCart = useCallback(async () => {
    try {
      const res = await axios.get(
        "http://127.0.0.1:8000/api/cart/view/",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setItems(res.data || []);
    } catch (err) {
      console.error(err);
      setItems([]);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }
    loadCart();
  }, [loadCart, navigate, token]);

  // 🔹 UPDATE QUANTITY
  const updateQuantity = async (itemId, action) => {
    try {
      await axios.post(
        "http://127.0.0.1:8000/api/cart/update-quantity/",
        {
          item_id: itemId,
          action: action, // increase | decrease
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      loadCart();
    } catch (err) {
      console.error(err);
      alert("Failed to update quantity");
    }
  };

  // 🔹 REMOVE ITEM
  const removeItem = async (itemId) => {
    try {
      await axios.post(
        "http://127.0.0.1:8000/api/cart/remove/",
        {
          item_id: itemId,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      loadCart();
    } catch (err) {
      console.error(err);
      alert("Failed to remove item");
    }
  };

  if (loading) return <p className="p-6">Loading cart...</p>;

  if (items.length === 0) {
    return (
      <div className="p-6 text-center">
        <h2 className="text-xl font-semibold">
          Your cart is empty 🛒
        </h2>
      </div>
    );
  }

  const total = items.reduce(
    (sum, item) =>
      sum + Number(item.product_price) * Number(item.quantity),
    0
  );

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-6">My Cart</h2>

      {items.map((item) => (
        <div
          key={item.id}
          className="flex gap-6 items-center border p-4 mb-4 rounded-lg bg-white shadow"
        >
          <img
            src={`http://127.0.0.1:8000${item.product_image}`}
            alt={item.product_name}
            className="h-24 w-24 object-cover rounded"
          />

          <div className="flex-1">
            <h4 className="font-semibold text-lg">
              {item.product_name}
            </h4>

            <p className="text-gray-600">
              ₹{item.product_price}
            </p>

            {/* ➕➖ QUANTITY */}
            <div className="flex items-center gap-3 mt-2">
              <button
                onClick={() =>
                  updateQuantity(item.id, "decrease")
                }
                className="px-3 py-1 border rounded"
              >
                −
              </button>

              <span className="font-semibold">
                {item.quantity}
              </span>

              <button
                onClick={() =>
                  updateQuantity(item.id, "increase")
                }
                className="px-3 py-1 border rounded"
              >
                +
              </button>
            </div>

            {/* ❌ REMOVE BUTTON */}
            <button
              onClick={() => removeItem(item.id)}
              className="mt-2 text-sm text-red-600 hover:underline"
            >
              Remove
            </button>
          </div>

          <p className="font-bold text-lg">
            ₹{item.product_price * item.quantity}
          </p>
        </div>
      ))}

      <div className="flex justify-between items-center mt-8 border-t pt-4">
        <h3 className="text-xl font-semibold">Total</h3>
        <h3 className="text-2xl font-bold text-[#C6A15B]">
          ₹{total}
        </h3>
      </div>

      <button
        onClick={() => navigate("/checkout")}
        className="mt-6 w-full bg-black text-white py-3 rounded-lg hover:bg-[#C6A15B]"
      >
        Proceed to Checkout
      </button>
    </div>
  );
};

export default Cart;
