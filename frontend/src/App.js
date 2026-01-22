import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import Login from "./auth/Login";
import OTPVerify from "./auth/OTPVerify";
import Home from "./pages/Home";
import AllJewellery from "./pages/AllJewellery";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import { WishlistProvider } from "./context/WishlistContext";
import PrivateRoute from "./auth/PrivateRoute";
import CategoryPage from "./pages/CategoryPage";
import Checkout from "./pages/Checkout";
import OrderSummary from "./pages/OrderSummary";
import ProductDetails from "./pages/ProductDetails";
import Payment from "./pages/Payment";
import OrderSuccess from "./pages/OrderSuccess";
import MyOrders from "./pages/MyOrders";
import Footer from "./components/Footer";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <WishlistProvider>

          {/* ✅ Always visible */}
          <Navbar />

          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/verify-otp" element={<OTPVerify />} />
            <Route path="/" element={<Home />} />
            <Route path="/all-jewellery" element={<AllJewellery />} />

            <Route
              path="/cart"
              element={
                <PrivateRoute>
                  <Cart />
                </PrivateRoute>
              }
            />

            <Route path="/checkout" element={<Checkout />} />
            <Route path="/order-summary" element={<OrderSummary />} />
            <Route path="/product/:id" element={<ProductDetails />} />

            <Route
              path="/wishlist"
              element={
                <PrivateRoute>
                  <Wishlist />
                </PrivateRoute>
              }
            />

            <Route
              path="/my-orders"
              element={
                <PrivateRoute>
                  <MyOrders />
                </PrivateRoute>
              }
            />

            <Route path="/category/:category" element={<CategoryPage />} />
            <Route path="/payment" element={<Payment />} />
            <Route
              path="/order-success/:orderId"
              element={<OrderSuccess />}
            />
          </Routes>

          {/* ✅ Always visible */}
          <Footer />

        </WishlistProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
