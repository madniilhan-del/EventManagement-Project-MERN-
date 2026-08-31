import React, { useContext, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  FaTicketAlt,
  FaSearch,
  FaBars,
  FaTimes,
  FaUser,
} from "react-icons/fa";

import { AuthContext } from "../Context/AuthContext";

const Navbar = () => {
  const { user, logOut } = useContext(AuthContext);
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");

  const handleLogout = () => {
    logOut();
    setMenuOpen(false);
    navigate("/login");
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const handleSearch = (e) => {
    e.preventDefault();

    if (!search.trim()) return;

    console.log("Searching:", search);
  };

  return (
    <nav className="fixed top-0 left-0 z-50 w-full bg-black/95 backdrop-blur-md border-b border-gray-800 shadow-xl">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="h-[72px] flex items-center justify-between">

          {/* ================= LOGO ================= */}

          <Link
            to="/"
            onClick={closeMenu}
            className="flex items-center gap-3 group"
          >
            <div
              className="
                w-10 h-10
                flex items-center justify-center
                rounded-xl
                bg-blue-600
                text-white
                shadow-lg shadow-blue-600/30
                group-hover:bg-blue-500
                group-hover:scale-105
                transition-all duration-300
              "
            >
              <FaTicketAlt />
            </div>

            <span className="text-xl font-bold text-white">
              Event<span className="text-blue-500">Hub</span>
            </span>
          </Link>


          {/* ================= DESKTOP NAV ================= */}

          <div className="hidden md:flex items-center gap-8">

             
                <NavLink
              to="/"
              className={({ isActive }) =>
                `relative py-2 text-sm font-medium transition-all duration-300
                after:absolute after:left-0 after:-bottom-1
                after:h-[2px] after:bg-blue-500
                after:transition-all after:duration-300
                ${
                  isActive
                    ? "text-blue-400 after:w-full"
                    : "text-gray-400 hover:text-white after:w-0 hover:after:w-full"
                }`
              }
            >
              Home
            </NavLink>

            <NavLink
              to="/events"
              className={({ isActive }) =>
                `relative py-2 text-sm font-medium transition-all duration-300
                after:absolute after:left-0 after:-bottom-1
                after:h-[2px] after:bg-blue-500
                after:transition-all after:duration-300
                ${
                  isActive
                    ? "text-blue-400 after:w-full"
                    : "text-gray-400 hover:text-white after:w-0 hover:after:w-full"
                }`
              }
            >
              Events
            </NavLink>

    

            {user && (
              <NavLink
                to={user.role === "admin" ? "/adminDash" : "/dashboard"}
                className={({ isActive }) =>
                  `relative py-2 text-sm font-medium transition-all duration-300
                  after:absolute after:left-0 after:-bottom-1
                  after:h-[2px] after:bg-blue-500
                  ${
                    isActive
                      ? "text-blue-400 after:w-full"
                      : "text-gray-400 hover:text-white after:w-0 hover:after:w-full"
                  }`
                }
              >
                Dashboard
              </NavLink>
            )}

          </div>


          {/* ================= RIGHT SIDE ================= */}

          <div className="flex items-center gap-3">

            {/* Search */}

            <form
              onSubmit={handleSearch}
              className="hidden lg:block relative"
            >

              <FaSearch
                className="
                  absolute left-3 top-1/2
                  -translate-y-1/2
                  text-gray-500 text-sm
                "
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search events..."
                className="
                  w-56
                  bg-gray-900
                  border border-gray-700
                  text-white
                  placeholder-gray-500
                  text-sm
                  rounded-xl
                  pl-9 pr-4 py-2.5
                  outline-none
                  transition-all duration-300
                  focus:border-blue-500
                  focus:ring-2 focus:ring-blue-500/20
                  focus:w-64
                "
              />

            </form>


            {/* User */}

            {user && (
              <div
                className="
                  hidden sm:flex
                  items-center gap-2
                  px-3 py-2
                  rounded-xl
                  bg-gray-900
                  border border-gray-800
                "
              >

                <div
                  className="
                    w-8 h-8
                    rounded-full
                    bg-blue-600/20
                    flex items-center justify-center
                  "
                >
                  <FaUser className="text-blue-400 text-sm" />
                </div>

                <span className="text-sm text-gray-300 max-w-[120px] truncate">
                  {user.name || user.email}
                </span>

              </div>
            )}


            {/* Login / Signup / Logout */}

            <div className="hidden sm:flex items-center gap-3">

              {!user ? (
                <>
                  <Link
                    to="/login"
                    className="
                      px-4 py-2
                      text-sm font-medium
                      text-gray-300
                      hover:text-white
                      transition
                    "
                  >
                    Login
                  </Link>

                  <Link
                    to="/register"
                    className="
                      px-5 py-2.5
                      bg-blue-600
                      hover:bg-blue-500
                      text-white
                      text-sm font-semibold
                      rounded-xl
                      shadow-lg shadow-blue-600/20
                      hover:shadow-blue-600/40
                      hover:-translate-y-0.5
                      transition-all duration-300
                    "
                  >
                    Get Started
                  </Link>
                </>
              ) : (
                <button
                  onClick={handleLogout}
                  className="
                    px-4 py-2.5
                    bg-red-500/10
                    border border-red-500/30
                    text-red-400
                    text-sm font-medium
                    rounded-xl
                    hover:bg-red-500
                    hover:text-white
                    transition-all duration-300
                  "
                >
                  Logout
                </button>
              )}

            </div>


            {/* Mobile Button */}

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="
                md:hidden
                w-10 h-10
                flex items-center justify-center
                rounded-xl
                text-gray-300
                hover:text-white
                hover:bg-gray-800
                transition
              "
            >
              {menuOpen ? (
                <FaTimes className="text-xl" />
              ) : (
                <FaBars className="text-xl" />
              )}
            </button>

          </div>

        </div>


        {/* ================= MOBILE MENU ================= */}

        {menuOpen && (
          <div
            className="
              md:hidden
              border-t border-gray-800
              py-5
              animate-[fadeIn_0.2s_ease-in-out]
            "
          >

            {/* Mobile Search */}

            <form
              onSubmit={handleSearch}
              className="relative mb-4"
            >

              <FaSearch
                className="
                  absolute left-3 top-1/2
                  -translate-y-1/2
                  text-gray-500
                "
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search events..."
                className="
                  w-full
                  bg-gray-900
                  border border-gray-700
                  text-white
                  placeholder-gray-500
                  rounded-xl
                  pl-10 pr-4 py-3
                  outline-none
                  focus:border-blue-500
                "
              />

            </form>


            {/* Mobile Links */}

            <div className="flex flex-col gap-2">

              <NavLink
                to="/"
                onClick={closeMenu}
                className={({ isActive }) =>
                  `px-4 py-3 rounded-xl transition ${
                    isActive
                      ? "bg-blue-600 text-white"
                      : "text-gray-300 hover:bg-gray-900 hover:text-white"
                  }`
                }
              >
                Events
              </NavLink>


              {user && (
                <NavLink
                  to={user.role === "admin" ? "/admin" : "/dashboard"}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-xl transition ${
                      isActive
                        ? "bg-blue-600 text-white"
                        : "text-gray-300 hover:bg-gray-900 hover:text-white"
                    }`
                  }
                >
                  Dashboard
                </NavLink>
              )}


              {!user ? (
                <>
                  <Link
                    to="/login"
                    onClick={closeMenu}
                    className="
                      px-4 py-3
                      text-gray-300
                      hover:text-white
                      hover:bg-gray-900
                      rounded-xl
                      transition
                    "
                  >
                    Login
                  </Link>

                  <Link
                    to="/register"
                    onClick={closeMenu}
                    className="
                      text-center
                      px-4 py-3
                      bg-blue-600
                      hover:bg-blue-500
                      text-white
                      rounded-xl
                      font-semibold
                      transition
                    "
                  >
                    Get Started
                  </Link>
                </>
              ) : (
                <button
                  onClick={handleLogout}
                  className="
                    text-left
                    px-4 py-3
                    text-red-400
                    bg-red-500/10
                    hover:bg-red-500
                    hover:text-white
                    rounded-xl
                    transition
                  "
                >
                  Logout
                </button>
              )}

            </div>

          </div>
        )}

      </div>
    </nav>
  );
};

export default Navbar;






// const Navbar = () => {
//   const { user, logout } = useContext(AuthContext);
//   const navigate = useNavigate();

//   const [menuOpen, setMenuOpen] = useState(false);
//   const [search, setSearch] = useState("");

//   const handleLogout = () => {
//     logout();
//     setMenuOpen(false);
//     navigate("/login");
//   };

//   const closeMenu = () => {
//     setMenuOpen(false);
//   };

//   const handleSearch = (e) => {
//     e.preventDefault();

//     if (!search.trim()) return;

//     console.log("Searching for:", search);

//     // Later you can navigate to:
//     // navigate(`/events?search=${search}`);
//   };

//   return (
//     <nav className="bg-white fixed w-full z-50 top-0 left-0 border-b border-gray-200 shadow-sm">

//       <div className="max-w-7xl flex flex-wrap items-center justify-between mx-auto px-4 py-3">

//         {/* ================= LOGO ================= */}
//         <Link
//           to="/"
//           onClick={closeMenu}
//           className="flex items-center gap-2"
//         >
//           <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-blue-600 text-white">
//             <FaTicketAlt className="text-lg" />
//           </div>

//           <span className="text-xl font-bold text-gray-900">
//             Event<span className="text-blue-600">Hub</span>
//           </span>
//         </Link>


//         {/* ================= RIGHT SIDE ================= */}
//         <div className="flex items-center gap-2 md:order-2">

//           {/* Desktop Search */}
//           <form
//             onSubmit={handleSearch}
//             className="relative hidden md:block"
//           >
//             <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />

//             <input
//               type="text"
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               placeholder="Search events..."
//               className="w-56 lg:w-64 pl-9 pr-4 py-2.5
//                          bg-gray-100 border border-gray-200
//                          text-gray-900 text-sm rounded-lg
//                          outline-none
//                          focus:bg-white
//                          focus:border-blue-500
//                          focus:ring-2 focus:ring-blue-100
//                          transition"
//             />
//           </form>


//           {/* User Icon - Desktop */}
//           {user && (
//             <div className="hidden sm:flex items-center gap-2 px-3 py-2">
//               <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
//                 <FaUser className="text-blue-600 text-sm" />
//               </div>

//               <span className="text-sm font-medium text-gray-700">
//                 {user.name || user.email}
//               </span>
//             </div>
//           )}


//           {/* Mobile Menu Button */}
//           <button
//             type="button"
//             onClick={() => setMenuOpen(!menuOpen)}
//             className="inline-flex items-center justify-center
//                        w-10 h-10 p-2
//                        text-gray-600 rounded-lg
//                        md:hidden
//                        hover:bg-gray-100
//                        focus:outline-none
//                        focus:ring-2 focus:ring-blue-200"
//           >
//             <span className="sr-only">Open main menu</span>

//             {menuOpen ? (
//               <FaTimes className="text-xl" />
//             ) : (
//               <FaBars className="text-xl" />
//             )}
//           </button>

//         </div>


//         {/* ================= DESKTOP MENU ================= */}
//         <div className="hidden md:flex items-center md:order-1 ml-8">

//           <ul className="flex items-center gap-7 font-medium">

//             <li>
//               <NavLink
//                 to="/"
//                 className={({ isActive }) =>
//                   `transition ${
//                     isActive
//                       ? "text-blue-600 font-semibold"
//                       : "text-gray-600 hover:text-blue-600"
//                   }`
//                 }
//               >
//                 Events
//               </NavLink>
//             </li>


//             {user && (
//               <li>
//                 <NavLink
//                   to={user.role === "admin" ? "/admin" : "/dashboard"}
//                   className={({ isActive }) =>
//                     `transition ${
//                       isActive
//                         ? "text-blue-600 font-semibold"
//                         : "text-gray-600 hover:text-blue-600"
//                     }`
//                   }
//                 >
//                   Dashboard
//                 </NavLink>
//               </li>
//             )}


//             {!user ? (
//               <>
//                 <li>
//                   <NavLink
//                     to="/login"
//                     className={({ isActive }) =>
//                       `transition ${
//                         isActive
//                           ? "text-blue-600 font-semibold"
//                           : "text-gray-600 hover:text-blue-600"
//                       }`
//                     }
//                   >
//                     Login
//                   </NavLink>
//                 </li>

//                 <li>
//                   <Link
//                     to="/register"
//                     className="bg-blue-600 text-white
//                                px-5 py-2.5 rounded-lg
//                                hover:bg-blue-700
//                                transition
//                                shadow-sm"
//                   >
//                     Sign Up
//                   </Link>
//                 </li>
//               </>
//             ) : (
//               <li>
//                 <button
//                   onClick={handleLogout}
//                   className="bg-red-500 text-white
//                              px-5 py-2.5 rounded-lg
//                              hover:bg-red-600
//                              transition
//                              shadow-sm"
//                 >
//                   Logout
//                 </button>
//               </li>
//             )}

//           </ul>

//         </div>


//         {/* ================= MOBILE MENU ================= */}
//         {menuOpen && (
//           <div className="w-full md:hidden order-3 border-t border-gray-200 mt-3 pt-4">

//             {/* Mobile Search */}
//             <form
//               onSubmit={handleSearch}
//               className="relative mb-4"
//             >
//               <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />

//               <input
//                 type="text"
//                 value={search}
//                 onChange={(e) => setSearch(e.target.value)}
//                 placeholder="Search events..."
//                 className="w-full pl-9 pr-4 py-2.5
//                            bg-gray-100
//                            border border-gray-200
//                            text-gray-900 text-sm
//                            rounded-lg
//                            outline-none
//                            focus:bg-white
//                            focus:border-blue-500
//                            focus:ring-2 focus:ring-blue-100"
//               />
//             </form>


//             {/* Mobile Links */}
//             <ul className="flex flex-col gap-2">

//               <li>
//                 <NavLink
//                   to="/"
//                   onClick={closeMenu}
//                   className={({ isActive }) =>
//                     `block px-4 py-3 rounded-lg transition ${
//                       isActive
//                         ? "bg-blue-50 text-blue-600 font-semibold"
//                         : "text-gray-700 hover:bg-gray-100"
//                     }`
//                   }
//                 >
//                   Events
//                 </NavLink>
//               </li>


//               {user && (
//                 <li>
//                   <NavLink
//                     to={user.role === "admin" ? "/admin" : "/dashboard"}
//                     onClick={closeMenu}
//                     className={({ isActive }) =>
//                       `block px-4 py-3 rounded-lg transition ${
//                         isActive
//                           ? "bg-blue-50 text-blue-600 font-semibold"
//                           : "text-gray-700 hover:bg-gray-100"
//                       }`
//                     }
//                   >
//                     Dashboard
//                   </NavLink>
//                 </li>
//               )}


//               {!user ? (
//                 <>
//                   <li>
//                     <NavLink
//                       to="/login"
//                       onClick={closeMenu}
//                       className={({ isActive }) =>
//                         `block px-4 py-3 rounded-lg transition ${
//                           isActive
//                             ? "bg-blue-50 text-blue-600 font-semibold"
//                             : "text-gray-700 hover:bg-gray-100"
//                         }`
//                       }
//                     >
//                       Login
//                     </NavLink>
//                   </li>

//                   <li>
//                     <Link
//                       to="/register"
//                       onClick={closeMenu}
//                       className="block text-center px-4 py-3
//                                  bg-blue-600 text-white
//                                  rounded-lg font-semibold
//                                  hover:bg-blue-700 transition"
//                     >
//                       Sign Up
//                     </Link>
//                   </li>
//                 </>
//               ) : (
//                 <li>
//                   <button
//                     onClick={handleLogout}
//                     className="w-full text-left px-4 py-3
//                                bg-red-50 text-red-600
//                                rounded-lg font-medium
//                                hover:bg-red-100 transition"
//                   >
//                     Logout
//                   </button>
//                 </li>
//               )}

//             </ul>

//           </div>
//         )}

//       </div>
//     </nav>
//   );
// };

// export default Navbar;

