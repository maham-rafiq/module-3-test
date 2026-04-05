import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();

  const linkClass = (path) =>
    location.pathname === path ? "text-warning m-2" : "text-white m-2";

  return (
    <nav className="bg-dark text-white p-3 d-flex justify-content-between align-items-center">
      <div>
        <Link to="/" className={linkClass("/")}>Home</Link>
        <Link to="/courses" className={linkClass("/courses")}>Courses</Link>
        <Link to="/login" className={linkClass("/login")}>Login</Link>
        <Link to="/admin" className={linkClass("/admin")}>Admin</Link>
        <a href="/admin/add" className="btn btn-sm btn-info">Add Admin</a>
      </div>
      <div>
        <span className="badge bg-info">SMIT Portal</span>
      </div>
    </nav>
  );
}

export default Navbar;