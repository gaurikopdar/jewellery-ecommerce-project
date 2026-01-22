import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";
import { useNavigate } from "react-router-dom";
import heroVideo from "../assets/videos/jewellery-hero.mp4";

const Home = () => {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/products/")
      .then((res) => setProducts(res.data.slice(0, 6)))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="bg-[#FAF7F2]">

      {/* ================= HERO VIDEO SECTION ================= */}
      <div className="hero-container">

        {/* VIDEO */}
        <video
          className="hero-video"
          src={heroVideo}
          autoPlay
          muted
          loop
          playsInline
        />

        {/* OVERLAY */}
        <div className="hero-overlay"></div>

        {/* CONTENT */}
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <h1>
            Timeless <span>Jewellery</span>
            <br />
            For Every Occasion
          </h1>

          <p>
            Discover handcrafted jewellery inspired by elegance,
            tradition, and modern luxury.
          </p>

          <button onClick={() => navigate("/all-jewellery")}>
            Explore Collection
          </button>
        </motion.div>
      </div>

      {/* ================= BEST SELLERS ================= */}
      <div className="best-sellers max-w-7xl mx-auto px-6 overflow-hidden">
        <h2>Best Sellers</h2>

        <motion.div
          className="slider-wrapper flex"
          animate={{ x: ["0%", "-100%"] }}
          transition={{
            repeat: Infinity,
            duration: 30,
            ease: "linear",
          }}
        >
          {[...products, ...products].map((product, index) => (
            <div key={index} className="slider-item">
              <ProductCard product={product} />
            </div>
          ))}
        </motion.div>
      </div>

    </div>
  );
};

export default Home;
