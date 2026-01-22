import { useEffect, useState } from "react";
import axios from "axios";
import { useLocation } from "react-router-dom";
import ProductCard from "../components/ProductCard";

const AllJewellery = () => {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [activeCategory, setActiveCategory] = useState("all");

  const location = useLocation();

  // fetch all products
  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/products/")
      .then((res) => {
        setProducts(res.data);
        setFiltered(res.data);
      });
  }, []);

  // handle search from navbar
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const search = params.get("search");

    if (search) {
      const result = products.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase())
      );
      setFiltered(result);
    }
  }, [location.search, products]);

  // category filter
  const filterCategory = (category) => {
    setActiveCategory(category);

    if (category === "all") {
      setFiltered(products);
    } else {
      setFiltered(
        products.filter(
          (p) => p.category_name?.toLowerCase() === category
        )
      );
    }
  };

  return (
    <div className="bg-[#FAF7F2] min-h-screen px-10 py-12">

      <h1 className="text-4xl font-serif text-center mb-10">
        All Jewellery
      </h1>

      {/* FILTER BUTTONS */}
      <div className="flex justify-center gap-6 mb-12">
        {["all", "rings", "necklaces", "earrings"].map((cat) => (
          <button
            key={cat}
            onClick={() => filterCategory(cat)}
            className={`px-6 py-2 rounded-full border 
              ${activeCategory === cat
                ? "bg-[#1C1C1C] text-white"
                : "bg-white text-black"
              }`}
          >
            {cat.toUpperCase()}
          </button>
        ))}
      </div>

      {/* PRODUCTS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
        {filtered.length > 0 ? (
          filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <p className="text-center col-span-full text-gray-500">
            No jewellery found
          </p>
        )}
      </div>

    </div>
  );
};

export default AllJewellery;
