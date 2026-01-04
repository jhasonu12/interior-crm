import React, { useEffect, useState, useRef } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const SupermanIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L2 7l10 5 10-5-10-5z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M2 17l10 5 10-5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Sidebar = ({ isSemiDark = false, isOpen = true, setIsOpen = () => {}, toggleMobileSidebar }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, logout, user } = useAuth();

  const permissions = (user && user.foundRole && user.foundRole.permission && user.foundRole.permission[0]) || {};
  const canSchedule = permissions?.AstroBulkNotification?.includes?.("schedule");

  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const [activeDropdown, setActiveDropdown] = useState("");
  const [activeDropdownSub, setActiveDropdownSub] = useState(null);
  const dropdownRef = useRef(null);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login");
    }
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    if (typeof toggleMobileSidebar === "function" && window.innerWidth < 768) {
      setIsOpen(false);
    }
  }, [location.pathname]);

  const toggleDropdown = (dropdown) => {
    setActiveDropdown((prev) => (prev === dropdown ? null : dropdown));
  };

  const toggleDropdownSub = (dropdown) => {
    setActiveDropdownSub((prev) => (prev === dropdown ? null : dropdown));
  };

  const handleLogout = () => {
    logout();
  };

  const toggleSidebar = () => {
    setSidebarOpen((prev) => !prev);
  };

  return (
    <div className={`${isSemiDark ? "dark text-white-dark" : ""}`}>
      <nav
        className={`sidebar fixed bottom-0 top-0 z-40 h-full min-h-screen  bg-white dark:bg-[#0e1726] transition-left duration-300 ease-in-out ${
          isOpen ? "left-0 w-[260px] " : "left-[260px]  w-[0px]"
        } md:left-0`}
      >
        <div className="h-full bg-white dark:bg-[#0e1726]">
          <div className="flex items-center justify-between px-4 py-3">
            {/* {isSidebarOpen && (
              <Link to={"/"} className="main-logo flex shrink-0 items-center">
                <img
                  className="ml-[5px] flex-none"
                  src="/assets/images/logo.png"
                  alt="logo"
                  style={{ width: "9rem" }}
                />
              </Link>
            )} */}

            <button
              className="collapse-icon flex h-8 w-8 items-center justify-center rounded-full transition duration-300 hover:bg-gray-500/10 rtl:rotate-180 dark:text-white-light dark:hover:bg-dark-light/10 relative z-50"
              onClick={toggleSidebar}
            >
              {isSidebarOpen ? (
                <svg className="m-auto h-5 w-5" width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M15 19L9 12L15 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                  <path d="M19 19L13 12L19 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                </svg>
              ) : (
                <svg className="m-auto h-5 w-5" width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9 5L15 12L9 19" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                  <path d="M5 5L11 12L5 19" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                </svg>
              )}
            </button>
          </div>

          <ul className="perfect-scrollbar relative h-[calc(100vh-80px)] space-y-0.5 overflow-y-auto overflow-x-hidden p-0 py-0 font-semibold">
            <li className="menu nav-item">
              <button
                type="button"
                className={`nav-link group ${activeDropdown === "dashboard" ? "bg-[#f0f0f0] dark:bg-[#1f2937] text-primary" : ""}`}
                onClick={() => toggleDropdown("dashboard")}
              >
                <div className="flex items-center">
                  <SupermanIcon />
                  <span className="text-black pl-3 rtl:pr-3 dark:text-[#506690] dark:group-hover:text-white-dark">Dashboard</span>
                </div>
                <div className={`rtl:rotate-180 ${activeDropdown === "dashboard" ? "!rotate-90" : ""}`}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9 5L15 12L9 19" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                  </svg>
                </div>
              </button>
              {activeDropdown === "dashboard" && (
                <ul className="sub-menu text-gray-500">
                  <li>
                    <Link to="/dashboard">Overview</Link>
                  </li>
                </ul>
              )}
            </li>

            <li className="menu nav-item">
              <button
                type="button"
                className={`nav-link group ${activeDropdown === "menu" ? "bg-[#f0f0f0] dark:bg-[#1f2937] text-primary" : ""}`}
                onClick={() => toggleDropdown("menu")}
              >
                <div className="flex items-center">
                  <SupermanIcon />
                  <span className="text-black pl-3 rtl:pr-3 dark:text-[#506690] dark:group-hover:text-white-dark">Menu</span>
                </div>
                <div className={`rtl:rotate-180 ${activeDropdown === "menu" ? "!rotate-90" : ""}`}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9 5L15 12L9 19" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                  </svg>
                </div>
              </button>
              {activeDropdown === "menu" && (
                <ul className="sub-menu text-gray-500">
                  <li>
                    <Link to="/dashboard/company-profile">Company Profile</Link>
                  </li>
                  <li>
                    <Link to="/dashboard/enquiries">Enquiries</Link>
                  </li>
                  <li>
                    <Link to="/dashboard/cms">CMS</Link>
                  </li>
                  <li>
                    <Link to="/dashboard/testimonials">Testimonials</Link>
                  </li>
                  <li>
                    <Link to="/dashboard/team">Team</Link>
                  </li>
                  <li>
                    <Link to="/dashboard/process">Process</Link>
                  </li>
                  <li>
                    <Link to="/dashboard/projects">Projects</Link>
                  </li>
                  <li>
                    <Link to="/dashboard/categories">Project Categories</Link>
                  </li>
                </ul>
              )}
            </li>

            <li className="menu nav-item">
              <button type="button" className={`nav-link group ${activeDropdown === "customer" ? "active" : ""}`} onClick={() => toggleDropdown("customer")}> 
                <div className="flex items-center">
                  <SupermanIcon />
                  <span className="text-black pl-3  dark:text-[#506690] dark:group-hover:text-white-dark">Customers</span>
                </div>
                <div className={`rtl:rotate-180 ${activeDropdown === "customer" ? "!rotate-90" : ""}`}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9 5L15 12L9 19" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                  </svg>
                </div>
              </button>
              {activeDropdown === "customer" && (
                <ul className="sub-menu text-gray-500">
                  <li>
                    <Link to="/customer-list">List</Link>
                  </li>
                </ul>
              )}
            </li>
          </ul>
        </div>
      </nav>
    </div>
  );
};

export default Sidebar;
