import { ChevronLeft, ChevronRight } from "lucide-react";
import React, { useState } from "react";
import { sidebarConfig } from "../../../config/constants";
import { useResize } from "../../hooks/useResize";
import { SidebarItem } from "../ui/SidebarItem";

const Sidebar: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const width = useResize({
    breakpoint: 1024,
    onBelowBreakpoint: () => setCollapsed(true),
    onAboveBreakpoint: () => setCollapsed(false),
  });
  return (
    <div
      className={`bg-[#f7f7fe] text-black transition-all duration-300 ${
        collapsed ? "w-[71px]" : "w-[200px]"
      } flex flex-col overflow-y-scroll h-full scrollbar-custom`}
    >
      <nav className="flex-1 space-y-1 pt-2.5 mx-2">
        {sidebarConfig.map((item) => (
          <SidebarItem key={item.label} item={item} collapsed={collapsed} />
        ))}
      </nav>
      <div className="p-2 flex items-center justify-end ">
        <button
          onClick={() => setCollapsed((val) => !val)}
          className="w-7 h-7 flex items-center justify-center rounded hover:bg-gray-200"
        >
          {collapsed ? (
            <ChevronRight className="w-5 h-5" />
          ) : (
            <ChevronLeft className="w-5 h-5" />
          )}
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
