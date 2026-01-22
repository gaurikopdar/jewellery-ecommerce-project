import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import ProductCard from "../components/ProductCard";

const CategoryPage = () => {
  const { category } = useParams();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/products/")
      .then((res) => {
        const filtered = res.data.filter(
          (p) =>
            p.category_name?.toLowerCase() === category.toLowerCase()
        );
        setProducts(filtered);
      });
  }, [category]);

  return (
    <div className="bg-[#FAF7F2] min-h-screen px-10 py-12">

      <h1 className="text-4xl font-serif text-center mb-12 capitalize">
        {category} Jewellery
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
        {products.length > 0 ? (
          products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <p className="col-span-full text-center text-gray-500">
            No products available
          </p>
        )}
      </div>
    </div>
  );
};

export default CategoryPage;
