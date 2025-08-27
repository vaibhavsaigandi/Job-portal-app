// Navbar.js
// import React,{useContext} from "react";
// import { Link,useNavigate } from "react-router-dom";
// import AuthContext from "../context/AuthContext";
// const Navbar = () => {

//   return (
//     <nav className="bg-gray-800 text-white p-4 sticky top-0 z-50">
//       <div className="container mx-auto flex justify-between items-center">
//         <Link to="/" className="text-2xl font-bold">
//           JobBoard
//         </Link>
//         <ul className="flex items-center space-x-4">
//           <li>
//             <Link to="/" className="hover:text-gray-300">
//               Home
//             </Link>
//           </li>
//           <li>
//             <Link to="/jobs" className="hover:text-gray-300">
//               Find Jobs
//             </Link>
//           </li>
//           <li>
//             <Link
//               to="/login"
//               className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
//             >
//               Login
//             </Link>
//           </li>
//           <li>
//             <Link
//               to="/register"
//               className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
//             >
//               Register
//             </Link>
//           </li>
//         </ul>
//       </div>
//     </nav>
//   );
// };
// export default Navbar;

// client/src/components/Navbar.js
import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthContext from "../context/AuthContext";

const Navbar = () => {
  // Consume the context to get user, logout function, and loading state.
  const { user, logout, loading } = useContext(AuthContext);
  const navigate = useNavigate();

  // Create a handler for the logout action.
  const handleLogout = () => {
    logout(); // This function clears the token and user state.
    navigate("/"); // Redirect to the homepage for a clean user experience.
  };

  // Define the links to show for an authenticated user.
  const authLinks = (
    <>
      <li className="mr-4">
        <Link
          to={user?.role === "Employer" ? "/employer-dashboard" : "/dashboard"}
          className="hover:text-gray-300"
        >
          Dashboard
        </Link>
      </li>
      <li>
        {/* A logout button is an action, not a navigation link. */}
        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
        >
          Logout
        </button>
      </li>
    </>
  );

  // Define the links to show for a guest (unauthenticated) user.
  const guestLinks = (
    <>
      <li className="mr-4">
        <Link to="/login" className="hover:text-gray-300">
          Login
        </Link>
      </li>
      <li>
        <Link to="/register" className="hover:text-gray-300">
          Register
        </Link>
      </li>
    </>
  );

  return (
    <nav className="bg-gray-800 text-white p-4 flex justify-between">
      <Link to="/" className="text-lg font-bold">
        JobBoard
      </Link>
      <ul className="flex items-center">
        <li className="mr-4">
          <Link to="/" className="hover:text-gray-300">
            Home
          </Link>
        </li>
        <li className="mr-4">
          <Link to="/jobs" className="hover:text-gray-300">
            Find Jobs
          </Link>
        </li>
        {/* The core conditional rendering logic. */}
        {/* We wait until the initial loading is complete (!loading) before rendering any links. */}
        {/* Then, we check if a user object exists to decide which set of links to show. */}
        {!loading && <>{user ? authLinks : guestLinks}</>}
      </ul>
    </nav>
  );
};

export default Navbar;
