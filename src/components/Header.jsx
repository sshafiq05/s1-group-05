import { NavLink, useNavigate } from "react-router";
import { useCart } from "../hooks/useCart.js";
import { useAuth } from "../hooks/useAuth.js";

function Header() {
  const { count } = useCart();
  const { user, role, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate("/");
  }

  return (
    <header className="header">
      <NavLink to="/" className="logo-link">
        <h1 className="logo">CampusEats</h1>
      </NavLink>

      <nav className="nav">
        <NavLink to="/" end>
          Vendors
        </NavLink>

        {user && role === "user" && (
          <>
            <NavLink to="/orders">My Orders</NavLink>

            <NavLink to="/cart" className="cart">
              Cart <span className="badge">{count}</span>
            </NavLink>
          </>
        )}

        {user && role === "vendor" && (
          <NavLink to="/vendor-orders">Vendor Orders</NavLink>
        )}

        {user && role === "admin" && (
          <NavLink to="/seed">Seed Database</NavLink>
        )}

        {user ? (
          <>
            <span className="user-name">
              Hi, {user.displayName || user.email}
            </span>

            <button type="button" className="link" onClick={handleLogout}>
              Log out
            </button>
          </>
        ) : (
          <NavLink to="/login">Log in</NavLink>
        )}
      </nav>
    </header>
  );
}

export default Header;
