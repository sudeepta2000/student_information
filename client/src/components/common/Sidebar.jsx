import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { RiMenu4Line, RiDashboardLine } from "react-icons/ri";
import { IoClose } from "react-icons/io5";
import { FaPeopleGroup } from "react-icons/fa6";
import { FaCalendarAlt } from "react-icons/fa";
import { IoIosArrowDown } from "react-icons/io";
import { GoDotFill } from "react-icons/go";

const Sidebar = ({ isSidebarOpen, setIsSidebarOpen }) => {
  const navigate = useNavigate();
  const path = useLocation();
  const [isAgentDropdownOpen, setIsAgentDropdownOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handleDropdownClick = () => {
    setIsAgentDropdownOpen(!isAgentDropdownOpen);
  };

  const menuItems = [
    {
      label: "Dashboard",
      icon: <RiDashboardLine size={18} />,
      path: "/",
    },
    {
      label: "Students",
      icon: <FaPeopleGroup size={18} />,
      path: "/students",
    },
    {
      label: "Student Referral",
      icon: <FaPeopleGroup size={18} />,
      isDropdown: true,
      children: [
        {
          label: "Referral List",
          path: "/agent/referral",
        },
        {
          label: "Agent List",
          path: "/agent/list",
        },
      ],
    },
    {
      label: "Holiday List",
      icon: <FaCalendarAlt size={18} />,
      path: "/holidays",
    },
  ];

  const renderMenuItems = () => (
    <ul className="space-y-1 tracking-wide">
      {menuItems.map((item) => (
        <li key={item.label}>
          {item.isDropdown ? (
            <>
              <div
                onClick={handleDropdownClick}
                className={`${path.pathname.includes("/agent")
                  ? "bg-[#6AA6FF] text-white font-medium"
                  : "text-white font-normal hover:bg-[#1f57f1]"
                  } flex items-center justify-between cursor-pointer p-2 text-base rounded-r-full mt-3`}
              >
                <div className="flex items-center">
                  {item.icon}
                  <span className="ml-2 tracking-wide">{item.label}</span>
                </div>
                <IoIosArrowDown
                  className={` transition-transform duration-200 ${isAgentDropdownOpen ? "rotate-180" : ""
                    }`}
                />
              </div>

              {isAgentDropdownOpen && (
                <ul className="ml-8 space-y-2 mt-2">
                  {item.children.map((child) => (
                    <li
                      key={child.path}
                      onClick={() => navigate(child.path)}
                      className={`${path.pathname === child.path
                        ? "text-[#6AA6FF] font-semibold"
                        : "text-white hover:text-[#6AA6FF]"
                        } cursor-pointer flex items-center gap-2`}
                    >
                      <GoDotFill className="text-[#6AA5FF]" />
                      {child.label}
                    </li>
                  ))}
                </ul>
              )}
            </>
          ) : (
            <div
              onClick={() => navigate(item.path)}
              className={`${path.pathname === item.path
                ? "bg-[#6AA6FF] text-white font-medium"
                : "text-white font-normal hover:bg-[#1f57f1]"
                } flex items-center cursor-pointer p-2 text-base rounded-r-full mt-3`}
            >
              {item.icon}
              <span className="ml-3 tracking-wide">{item.label}</span>
            </div>
          )}
        </li>
      ))}
    </ul>
  );

  return (
    <>
      {/* Large sidebar */}
      <div className="lg:contents hidden flex-shrink-0" aria-label="Sidebar">
        <div className="overflow-y-auto pb-2 px-3 pt-6 bg-gradient-to-b from-[#040138] to-[#0A029E] shadow-2xl h-screen">
          <div className="flex justify-center mb-6">
            <img src={require("../../Assets/common/whiteLogo.png")} alt="GIET-LOGO" />
          </div>
          {renderMenuItems()}
        </div>
      </div>

      {/* Mobile sidebar */}
      <div className="block lg:hidden">
        <button
          onClick={toggleSidebar}
          className="absolute ml-6 mt-[-50px] text-white">
          {isSidebarOpen ? <IoClose size={30} /> : <RiMenu4Line size={30} />}
        </button>
        <AnimatePresence>
          {isSidebarOpen && (
            <motion.div
              className="h-full w-[50%] absolute z-50 shadow-2xl"
              initial={{ opacity: 0, x: "-100%" }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: "-100%" }}
              transition={{ duration: 0.3 }}>
              <div className="overflow-y-auto py-4 px-3 bg-[#363636] h-screen relative">
                {renderMenuItems()}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export default Sidebar;
