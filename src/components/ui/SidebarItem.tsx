// SidebarItem.tsx
import { ChevronDown, ChevronRight } from "lucide-react";
import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { type SidebarItemConfig } from "../../../config/constants";

type SidebarItemProps = {
  item: SidebarItemConfig;
  collapsed?: boolean;
};

export const SidebarItem: React.FC<SidebarItemProps> = ({
  item,
  collapsed,
}) => {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const isActive = item.path && location.pathname.startsWith(item.path);

  if (item.openable && item.children) {
    return (
      <div className="my-1">
        <div
          onClick={() => setOpen((prev) => !prev)}
          className={`flex items-center cursor-pointer px-4 py-1.5 rounded hover:bg-blue-100 transition ${
            isActive ? "bg-[#408dfb] font-semibold" : ""
          }`}
        >
          {item.icon && <item.icon className="w-4 h-4" />}
          {!collapsed && (
            <>
              <span className="ml-2 flex-1 text-[13px]">{item.label}</span>
              {open ? (
                <ChevronDown className="w-4 h-4" />
              ) : (
                <ChevronRight className="w-4 h-4" />
              )}
            </>
          )}
        </div>
        {open && !collapsed && (
          <div className="ml-4 ">
            {item.children.map((child) => (
              <SidebarItem
                key={child.label}
                item={child}
                collapsed={collapsed}
              />
            ))}
          </div>
        )}
      </div>
    );
  }
  return (
    <Link
      to={item.path || "#"}
      className={`my-1.5 flex items-center px-4 py-1.5 rounded  transition ${
        isActive
          ? "bg-[#408dfb] font-semibold text-white"
          : "text-black/85 hover:bg-gray-200/55"
      }`}
    >
      {item.icon && (
        <item.icon
          className={`w-4 h-4 
         ${isActive ? " text-white" : "text-black/75 "}
        `}
        />
      )}
      {!collapsed && <span className="ml-2 text-[13px]">{item.label}</span>}
    </Link>
  );
};
