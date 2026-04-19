import { Link } from "react-router-dom";
import"./style.css";

export default function Navbar() {
  return (
    <nav>
      <Link to="/">Home</Link>
      <Link to="/about">About</Link>
      <Link to="/services">Services</Link>
      <Link to="/contact">Contact</Link>
      <Link to="/profile">Profile</Link>
    </nav>
  );
} 