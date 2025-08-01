import React, { useState } from "react";
import Sidebar from "../components/common/Sidebar";
import AuthNavbar from "../components/common/AuthNavbar";

const DashboardLayout = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <>
      {/* Overlay for mobile sidebar */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black bg-opacity-50 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        >
          {/* Sidebar itself */}
          <div
            className="fixed top-0 left-0 h-full w-[18%] z-50"
            onClick={(e) => e.stopPropagation()}
          >
            <Sidebar
              isSidebarOpen={isSidebarOpen}
              setIsSidebarOpen={setIsSidebarOpen}
            />
          </div>
        </div>
      )}

      {/* Permanent Desktop Sidebar */}
      <div className="hidden lg:block lg:fixed lg:top-0 lg:left-0 lg:h-screen lg:w-[18%] lg:z-10">
        <Sidebar
          isSidebarOpen={isSidebarOpen}
          setIsSidebarOpen={setIsSidebarOpen}
        />
      </div>

      {/* Top Navbar */}
      <div className="fixed top-0 left-0 lg:left-[18%] right-0 z-50">
        <AuthNavbar setIsSidebarOpen={setIsSidebarOpen} />
      </div>

      {/* Page Content */}
      <main className="pt-[4rem] lg:ml-[18%] min-h-screen bg-[#F0F7FF] overflow-y-auto">
        <div>{children}</div>
      </main>
    </>
  );
};

export default DashboardLayout;
