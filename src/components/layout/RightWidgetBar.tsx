import { ChevronsLeft, ChevronsRight } from "lucide-react";
import React, { useState } from "react";
import Widgets from "../widgets/widgets";

const RightWidgetBar: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div
      className={`relative bg-[#f7f7fe] h-full transition-all duration-300 ${
        collapsed ? "w-0" : "w-[42px]"
      } flex flex-col`}
    >
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute bottom-0 right-0 cursor-pointer"
      >
        {collapsed ? (
          <ChevronsLeft className="w-5 h-5" />
        ) : (
          <ChevronsRight className="w-5 h-5" />
        )}
      </button>
      {!collapsed && (
        <div className="flex-1 overflow-hidden">
          <Widgets />
        </div>
      )}
    </div>
  );
};

export default RightWidgetBar;
