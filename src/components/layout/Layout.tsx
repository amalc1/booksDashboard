import React, { type ReactNode } from "react";
import Navbar from "./Navbar";
import RightWidgetBar from "./RightWidgetBar";
import Sidebar from "./Sidebar";

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <>
      <Navbar />
      <div className="flex  bg-amber-50 font-sans h-[calc(100vh-48px)] mt-[48px]">
        {/* Adjust height to account for navbar */}
        <Sidebar />
        <div className="flex-1 flex flex-col">
          <main className="flex-1 overflow-y-auto bg-[#fcfcfe] p-2">
            {children}
          </main>
        </div>
        <RightWidgetBar />
      </div>
    </>
  );
};

export default Layout;
