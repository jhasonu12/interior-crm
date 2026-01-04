import React, { useEffect, useState, useRef } from "react";
import { useAuth } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";

const Header = ({ toggleMobileSidebar }) => {
  const { logout, user, isAuthenticated } = useAuth();
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login");
    }
  }, [isAuthenticated, navigate]);

  const handleLogout = () => {
    logout();
  };

  const toggleDropdown = () => {
    setOpen((v) => !v);
  };

  const userImg = "/assets/images/auth/user.png";

  return (
    <header className={`z-50 fixed top-0 left-0 w-full ${isDarkMode ? "dark" : ""}`}>
      <div className="shadow-sm">
        <div className="relative flex w-full items-center bg-white px-5 dark:bg-[#0e1726] h-16">
          <div className="flex items-center justify-between px-4 py-3">
            {/* Toggle Sidebar Button */}
            <button
              className="collapse-icon flex h-8 w-8 items-center justify-center rounded-full transition duration-300 hover:bg-gray-500/10 rtl:rotate-180 dark:text-white-light dark:hover:bg-dark-light/10 relative z-50"
              onClick={toggleMobileSidebar}
            >
              <svg className="m-auto h-8 w-8" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4 6H20M4 12H20M4 18H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            <Link to={"/"} className="main-logo flex shrink-0 items-center">
              <img
                className="ml-[5px] flex-none"
                src="https://res.cloudinary.com/dtooio0lq/image/upload/v1767157271/mint/ruqeclcfiuxqwjhyjxpz.png"
                alt="logo"
                style={{ width: "7rem" }}
              />
            </Link>
          </div>

          <div className="flex w-full flex-col items-center justify-between space-x-1.5 dark:text-[#d0d2d6] sm:flex-row sm:justify-end sm:space-x-2">
            <div className="flex w-full items-center justify-between sm:w-auto sm:justify-end">
              <p className="mx-4 sm:mx-2">{user?.data?.name || user?.username || user?.email}</p>
              <div ref={dropdownRef} className="dropdown flex-shrink-0">
                <button className="my-2 btn btn-ghost" onClick={toggleDropdown}>
                  <img src={userImg} alt="user" className="h-8 w-8 rounded-full object-cover" />
                </button>
              </div>
              <div className="ml-3">
                <button className="my-2 btn btn-danger" onClick={handleLogout}>
                  Logout
                </button>
              </div>
            </div>
          </div>

          {open && (
            <ul className="top-16 w-[230px] !py-0 font-semibold text-dark right-0  dark:text-white-dark dark:text-white-light/90 absolute mr-4">
              <li>
                <div className="flex items-center px-4 py-4">
                  <div className="flex-none">
                    <img className="h-10 w-10 rounded-md object-cover" src={userImg} alt="image" />
                  </div>
                  <div className="truncate ltr:pl-4 rtl:pr-4">
                    <h4 className="text-base">{user?.username || user?.email}</h4>
                    <div className="text-sm text-gray-600">{user?.email}</div>
                  </div>
                </div>
              </li>
              <li>
                <button className="w-full text-left px-4 py-2" onClick={() => { setOpen(false); navigate('/profile'); }}>Profile</button>
              </li>
              <li>
                <button className="w-full text-left px-4 py-2" onClick={() => { setOpen(false); navigate('/inbox'); }}>Inbox</button>
              </li>
              <li>
                <button className="w-full text-left px-4 py-2" onClick={() => { setOpen(false); navigate('/lock'); }}>Lock Screen</button>
              </li>
              <li className="border-t border-white-light dark:border-white-light/10">
                <button className="w-full text-left px-4 py-2" onClick={handleLogout}>Sign Out</button>
              </li>
            </ul>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
