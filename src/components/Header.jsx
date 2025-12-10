import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Header() {
  const { getCartCount } = useCart();
  
  return (
    <header style={{ background: "white", color: "#1e3c72", padding: "20px 40px", boxShadow: "0 2px 10px rgba(0,0,0,0.1)", borderBottom: "3px solid #1e3c72" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap" }}>
        <h1 style={{ margin: 0, fontSize: "clamp(1.5rem, 4vw, 2rem)", fontWeight: "700", color: "#1e3c72" }}>PlushWorld</h1>
        <nav style={{ display: "flex", gap: "30px", flexWrap: "wrap", alignItems: "center" }}>
          <Link to="/" style={{ color: "#1e3c72", textDecoration: "none", fontSize: "1rem", fontWeight: "600", padding: "8px 0", borderBottom: "2px solid transparent", transition: "all 0.3s ease" }} onMouseEnter={(e) => e.target.style.borderBottom = "2px solid #1e3c72"} onMouseLeave={(e) => e.target.style.borderBottom = "2px solid transparent"}>HOME</Link>
          <Link to="/products" style={{ color: "#1e3c72", textDecoration: "none", fontSize: "1rem", fontWeight: "600", padding: "8px 0", borderBottom: "2px solid transparent", transition: "all 0.3s ease" }} onMouseEnter={(e) => e.target.style.borderBottom = "2px solid #1e3c72"} onMouseLeave={(e) => e.target.style.borderBottom = "2px solid transparent"}>PRODUCTS</Link>
          <Link to="/about" style={{ color: "#1e3c72", textDecoration: "none", fontSize: "1rem", fontWeight: "600", padding: "8px 0", borderBottom: "2px solid transparent", transition: "all 0.3s ease" }} onMouseEnter={(e) => e.target.style.borderBottom = "2px solid #1e3c72"} onMouseLeave={(e) => e.target.style.borderBottom = "2px solid transparent"}>ABOUT</Link>
          <Link to="/cart" style={{ color: "#1e3c72", textDecoration: "none", fontSize: "1rem", fontWeight: "600", padding: "8px 15px", borderBottom: "2px solid transparent", transition: "all 0.3s ease", position: "relative" }} onMouseEnter={(e) => e.target.style.borderBottom = "2px solid #1e3c72"} onMouseLeave={(e) => e.target.style.borderBottom = "2px solid transparent"}>CART {getCartCount() > 0 && <span style={{ background: "#2a5298", color: "white", borderRadius: "50%", padding: "2px 6px", fontSize: "0.8rem", marginLeft: "5px" }}>{getCartCount()}</span>}</Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;
