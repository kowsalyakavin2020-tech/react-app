import { Link, Outlet } from "react-router-dom";

export default function Services() {
  return (
    <div>
      <h1>Services</h1>
      <Link to="web">Web</Link>
      <Link to="mobile">Mobile</Link>
      <Outlet />
    </div>
  );
}