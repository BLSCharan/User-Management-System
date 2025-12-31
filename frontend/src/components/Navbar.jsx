import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-white shadow px-6 py-4 flex justify-between">
      <Link to="/" className="text-xl font-bold text-blue-600">
        UserMS
      </Link>

      <div className="flex items-center gap-4">
        {!user && (
          <>
            <Link to="/login">Login</Link>
            <Link
              to="/signup"
              className="bg-blue-600 text-white px-4 py-1 rounded"
            >
              Signup
            </Link>
          </>
        )}

        {user && (
          <>
            {user.role === "admin" && (
              <Link to="/admin" className="font-medium">
                Admin Dashboard
              </Link>
            )}
            <Link to="/profile">My Profile</Link>
            <button
              onClick={logout}
              className="text-red-500 font-medium"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
