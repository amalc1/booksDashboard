import { type LucideIcon } from "lucide-react";
import React from "react";

interface IconButtonProps {
  label: string;
  icon: LucideIcon;
  color?: string; // tailwind color hex or class
  onClick?: () => void;
  className?: string;
}

const IconButton: React.FC<IconButtonProps> = ({
  label,
  icon: Icon,
  color = "#408dfb",
  onClick,
  className = "",
}) => {
  return (
    <button
      onClick={onClick}
      className={`cursor-pointer flex items-center gap-1 text-[13px] font-medium transition-all duration-150 hover:opacity-80 ${className}`}
      style={{ color }}
    >
      <Icon
        className="w-3 h-3 p-0.5 rounded-full text-white"
        style={{ backgroundColor: color }}
      />
      {label}
    </button>
  );
};

export default IconButton;
