import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "../styles/royal.css";

const Checkout = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const proceedToSummary = () => {
    const { name, phone, address, city, pincode } = form;

    // ✅ VALIDATION
    if (!name || !phone || !address || !city || !pincode) {
      toast.warning("⚠️ Please fill all delivery details", {
        position: "top-center",
        autoClose: 2500,
      });
      return;
    }

    localStorage.setItem("checkout_address", JSON.stringify(form));

    toast.success("✅ Address saved successfully", {
      position: "top-center",
      autoClose: 2000,
    });

    setTimeout(() => {
      navigate("/order-summary");
    }, 1500);
  };

  return (
    <div className="checkout-container">
      <h2 className="checkout-title">Delivery Address</h2>

      <input
        name="name"
        placeholder="Full Name"
        value={form.name}
        onChange={handleChange}
      />

      <input
        name="phone"
        placeholder="Mobile Number"
        value={form.phone}
        onChange={handleChange}
      />

      <input
        name="city"
        placeholder="City"
        value={form.city}
        onChange={handleChange}
      />

      <input
        name="pincode"
        placeholder="Pincode"
        value={form.pincode}
        onChange={handleChange}
      />

      <textarea
        name="address"
        placeholder="Full Address"
        rows="4"
        value={form.address}
        onChange={handleChange}
      />

      <button onClick={proceedToSummary}>
        Continue to Order Summary
      </button>
    </div>
  );
};

export default Checkout;
