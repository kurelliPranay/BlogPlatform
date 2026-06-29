import { Link } from "react-router-dom";

function Navbar() {
  const token = localStorage.getItem("token");

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  return (
    <nav className="bg-slate-900 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link
          to="/"
          className="text-3xl font-bold text-blue-400 hover:text-blue-300 transition"
        >
          Blog Platform
        </Link>

        <div className="flex items-center gap-6">
          <Link className="hover:text-blue-400 transition" to="/">
            Home
          </Link>

          {token ? (
            <>
              <Link className="hover:text-blue-400 transition" to="/create">
                Create
              </Link>

              <Link className="hover:text-blue-400 transition" to="/myposts">
                My Posts
              </Link>

              <Link className="hover:text-blue-400 transition" to="/profile">
                Profile
              </Link>

              <button
                onClick={logout}
                className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link className="hover:text-blue-400 transition" to="/login">
                Login
              </Link>

              <Link
                className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-lg transition"
                to="/register"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;