import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const ProductDetails = () => {
  const { id } = useParams(); // 👈 product id from URL
  const [product, setProduct] = useState(null);
  const token = localStorage.getItem("access");

  useEffect(() => {
    axios
      .get(`http://127.0.0.1:8000/api/products/${id}/`)
      .then((res) => setProduct(res.data))
      .catch((err) => console.error(err));
  }, [id]);

  const handleAddToCart = async () => {
    if (!token) {
      alert("Please login first");
      return;
    }

    try {
      await axios.post(
        "http://127.0.0.1:8000/api/cart/add/",
        { product_id: product.id },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      alert("Added to cart 🛒");
    } catch {
      alert("Failed to add to cart");
    }
  };

  if (!product) {
    return <p className="text-center mt-20">Loading...</p>;
  }

  return (
    <div className="min-h-screen bg-[#FAF7F2] px-12 py-16">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">

        {/* LEFT IMAGE */}
        <div className="bg-white p-6 rounded-2xl shadow">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-[420px] object-cover rounded-xl"
          />
        </div>

        {/* RIGHT DETAILS */}
        <div>
          <h1 className="text-4xl font-serif mb-4">
            {product.name}
          </h1>

          <p className="text-gray-600 mb-6 leading-relaxed">
            {product.description}
          </p>

          {/* PRICE */}
          <div className="flex items-center gap-4 mb-6">
            {product.discount_price ? (
              <>
                <span className="text-3xl font-bold text-[#C6A15B]">
                  ₹{product.discount_price}
                </span>
                <span className="line-through text-gray-400 text-xl">
                  ₹{product.price}
                </span>
              </>
            ) : (
              <span className="text-3xl font-bold text-[#C6A15B]">
                ₹{product.price}
              </span>
            )}
          </div>

          {/* ADD TO CART */}
          <button
            onClick={handleAddToCart}
            className="px-12 py-3 bg-black text-white rounded-full text-lg hover:bg-[#C6A15B] transition"
          >
            Add to Cart
          </button>
        </div>

      </div>
    </div>
  );
};

export default ProductDetails;
