import { NavLink, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react"
import munene from './img/munene.avif';
const Navbar = () => {
   const [search, setSearch] = useState("")

  const handleSearch = (e) => {
    setSearch(e.target.value)
    console.log(e.target.value)
  }
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  // Load user from localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  // Logout function
  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/signin");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-3">
      <NavLink className="navbar-brand text-warning fw-bold" to="/">
       <img
    src={munene}
    alt="logo"
    width="250px"
    height="250px"
    className="me-2 rounded-circle"
  />
        Canvas Paints
      </NavLink>
      
      {/* Mobile toggle */}
      <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse" id="navbarNav">
        <ul className="navbar-nav ms-auto">
          <li className="=nav-item">
            <NavLink to='Home' className="nav-link">
              Home
            </NavLink>
          </li>

          {/* Always visible */}
          <li className="nav-item">
            <NavLink to="/" className="nav-link">
              ExploreCanvas
            </NavLink>
          </li>

          <li className="nav-item">
            <NavLink to="/addcanvas" className="nav-link">
              Addcanvas
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/cart" className="nav-link">
              View Cart
            </NavLink>
          </li>
          
          

          {/* Conditional Rendering */}
          {user ? (
            <>
              {/* Username */}
              <li className="nav-item">
                <span className="nav-link text-success fw-bold">
                  👋 {user.username}
                </span>
              </li>

              {/* Logout */}
              <li className="nav-item">
                <button
                  onClick={handleLogout}
                  className="btn btn-sm btn-danger ms-2"
                >
                  Logout
                </button>
              </li>
            </>
          ) : (
            <>
              <li className="nav-item">
                <NavLink to="/signup" className="nav-link">
                  Signup
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink to="/signin" className="nav-link">
                  Signin
                </NavLink>
              </li>
           
            </>
          )}

        </ul>
      </div>
    </nav>
  );
}
export default Navbar;