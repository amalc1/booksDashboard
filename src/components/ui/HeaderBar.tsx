import React from "react";

interface HeaderBarProps {
  title: string;
  children?: React.ReactNode;
  className?: string;
}

const HeaderBar: React.FC<HeaderBarProps> = ({
  title,
  children,
  className = "",
}) => {
  return (
    <div
      className={`w-full flex justify-between items-center p-2 py-2.5 bg-[#f9f9fb] rounded-md border-b border-gray-200 ${className}`}
    >
      <h3 className="cursor-pointer text-[18px] font-medium text-gray-800">
        {title}
      </h3>
      {children && <div className="flex items-center gap-2">{children}</div>}
    </div>
  );
};

export default HeaderBar;
