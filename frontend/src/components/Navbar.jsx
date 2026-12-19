import { Link, useNavigate } from "react-router-dom";
import { Sprout, Menu, X } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const signOut = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="navbar">
      <Link to="/" className="brand">
        <Sprout size={27} />
        <span>Cultiv<span>AI</span></span>
      </Link>

      <button className="mobile-menu" onClick={() => setOpen(!open)}>
        {open ? <X /> : <Menu />}
      </button>

      <div className={`nav-links ${open ? "show" : ""}`}>
        <Link to="/" onClick={() => setOpen(false)}>Home</Link>
        <a href="/#features" onClick={() => setOpen(false)}>Features</a>
        <a href="/#about" onClick={() => setOpen(false)}>About</a>

        {user ? (
          <>
            <Link to="/dashboard">Dashboard</Link>
            <button className="nav-button" onClick={signOut}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register" className="nav-cta">Get Started</Link>
          </>
        )}
      </div>
    </nav>
  );
}