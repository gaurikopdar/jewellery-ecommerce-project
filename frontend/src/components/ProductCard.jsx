import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const token = localStorage.getItem("access");
  const [isWishlisted, setIsWishlisted] = useState(false);

  /* ---------------- CHECK WISHLIST ---------------- */
  useEffect(() => {
    const wishlist =
      JSON.parse(localStorage.getItem("wishlist")) || [];
    setIsWishlisted(
      wishlist.some((item) => item.id === product.id)
    );
  }, [product.id]);

  /* ---------------- TOGGLE WISHLIST ---------------- */
  const toggleWishlist = (e) => {
    e.stopPropagation(); // ⛔ prevent card click

    let wishlist =
      JSON.parse(localStorage.getItem("wishlist")) || [];

    if (isWishlisted) {
      wishlist = wishlist.filter(
        (item) => item.id !== product.id
      );
      toast.info("Removed from wishlist");
    } else {
      wishlist.push(product);
      toast.success("Added to wishlist ❤️");
    }

    localStorage.setItem(
      "wishlist",
      JSON.stringify(wishlist)
    );
    setIsWishlisted(!isWishlisted);
  };

  /* ---------------- ADD TO CART ---------------- */
  const handleAddToCart = async (e) => {
    e.stopPropagation(); // ⛔ prevent card click

    if (!token) {
      toast.warning("Please login to add items");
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

      toast.success("🛒 Added to cart successfully");

    } catch (err) {
      console.error(err);
      toast.error("Failed to add item to cart");
    }
  };

  return (
    <motion.div
      whileHover={{ y: -6 }}
      onClick={() => navigate(`/product/${product.id}`)}
      className="cursor-pointer bg-white rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden"
    >
      {/* IMAGE */}
      <div className="relative">
        <img
          src={product.image}
          alt={product.name}
          className="h-64 w-full object-cover"
        />

        {/* WISHLIST */}
        <button
          onClick={toggleWishlist}
          className="absolute top-3 right-3 bg-white p-2 rounded-full shadow"
        >
          <Heart
            className={`w-5 h-5 transition ${
              isWishlisted
                ? "text-red-500 fill-red-500"
                : "text-gray-500"
            }`}
          />
        </button>

        {/* SALE TAG */}
        {product.discount_price &&
          Number(product.discount_price) <
            Number(product.price) && (
            <span className="absolute top-3 left-3 bg-black text-white text-xs px-3 py-1 rounded-full">
              SALE
            </span>
          )}
      </div>

      {/* DETAILS */}
      <div className="p-4">
        <h3 className="font-semibold text-lg text-gray-900">
          {product.name}
        </h3>

        <p className="text-sm text-gray-500 mt-1 line-clamp-2">
          {product.description}
        </p>

        {/* PRICE */}
        <div className="flex items-center gap-3 mt-3">
          {product.discount_price &&
          Number(product.discount_price) <
            Number(product.price) ? (
            <>
              <span className="text-xl font-bold text-[#C6A15B]">
                ₹{product.discount_price}
              </span>
              <span className="line-through text-gray-400">
                ₹{product.price}
              </span>
            </>
          ) : (
            <span className="text-xl font-bold text-[#C6A15B]">
              ₹{product.price}
            </span>
          )}
        </div>

        {/* ADD TO CART */}
        <button
          onClick={handleAddToCart}
          className="mt-4 w-full bg-black text-white py-2 rounded-lg hover:bg-[#C6A15B] transition"
        >
          Add to Cart
        </button>
      </div>
    </motion.div>
  );
};

export default ProductCard;
