import { Link, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { motion } from "framer-motion";

function Navbar() {
  const { isAuth, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/all-jewellery?search=${query}`);
    }
  };

  return (
    <motion.nav
      initial={{ y: -50 }}
      animate={{ y: 0 }}
      className="navbar"
    >
      {/* LEFT */}
      <div className="nav-left">
        <Link to="/" className="brand">ROYAL JEWELS</Link>
      </div>

      {/* CENTER SEARCH */}
      <form className="nav-search" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search rings, necklaces, earrings..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </form>

      {/* RIGHT */}
      <div className="nav-right">
        <Link to="/category/rings">Rings</Link>
<Link to="/category/necklaces">Necklaces</Link>
<Link to="/category/earrings">Earrings</Link>
<Link to="/all-jewellery">All Jewellery</Link>
        <Link to="/cart">🛒</Link>
        <Link to="/wishlist">❤️</Link>

        {isAuth ? (
          <button onClick={logout} className="logout-btn">Logout</button>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </div>
    </motion.nav>
  );
}

export default Navbar;
