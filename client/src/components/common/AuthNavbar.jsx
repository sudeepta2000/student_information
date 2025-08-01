import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaUserCircle, FaSignOutAlt } from "react-icons/fa";
import { Mail, Bell, Menu } from "lucide-react";
import "./AuthNavbar.css";
import { toast } from "react-hot-toast";

const AuthNavbar = ({ setIsSidebarOpen }) => {
  const navigate = useNavigate();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Improved logout handler
  const handleLogout = () => {
    try {
      // Clear all authentication data
      localStorage.removeItem("authToken");
      localStorage.removeItem("user");
      sessionStorage.removeItem("session");
      toast.success("Successfully logged out");
      window.location.href = "/auth";
    } catch (error) {
      console.error("Logout failed:", error);
      toast.error("Logout failed. Please try again.");
    }
  };
  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const handleToggleMenu = () => {
    if (window.innerWidth < 1024) {
      setIsSidebarOpen((prev) => !prev);
    }
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isDropdownOpen]);

  return (
    <nav className="bg-[#F0F7FF] shadow-lg fixed top-0 left-0 lg:left-[18%] right-0 h-[64px] px-4 z-50">
      <div className="flex justify-between items-center h-full w-full">
        <div className="lg:hidden">
          <button onClick={handleToggleMenu}>
            <Menu size={24} className="text-[#002B6B]" />
          </button>
        </div>

        {/* Right side icons */}
        <div className="ml-auto flex items-center gap-6">
          <Mail className="text-[#002B6B]" size={20} />
          <Bell className="text-[#002B6B]" size={20} />

          <div className="relative">
            <button
              onClick={toggleDropdown}
              className="flex items-center focus:outline-none">
              <img
                src={require("../../Assets/common/profile.png")}
                alt="profile"
                className="w-8 h-8 rounded-full"
              />
            </button>

            {/* Dropdown */}
            {isDropdownOpen && (
              <div ref={dropdownRef} className="z-10 absolute right-0 mt-5 bg-[#F0F7FF] divide-y rounded-lg shadow w-40">
                <ul className="py-2 text-sm text-primaryTextColor">
                  {/* <li>
                    <Link
                      to="/profile"
                      onClick={toggleDropdown}
                      className="flex items-center px-4 py-2 hover:bg-gray-100"
                    >
                      <FaUserCircle className="mr-2" size={16} />
                      Profile
                    </Link>
                  </li> */}
                  <li>
                    <button
                      onClick={() => {
                        handleLogout();
                        toggleDropdown();
                      }}
                      className="flex items-center w-full px-4 py-2 hover:bg-gray-100"
                    >
                      <FaSignOutAlt className="mr-2" size={16} />
                      Sign out
                    </button>
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default AuthNavbar;
