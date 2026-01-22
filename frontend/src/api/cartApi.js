import axios from "axios";

const BASE_URL = "http://127.0.0.1:8000/api";

export const addToCart = async (productId, token) => {
  const response = await axios.post(
    `${BASE_URL}/cart/add/`,
    { product_id: productId },
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    }
  );

  return response.data;
};
