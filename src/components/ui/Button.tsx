import { type ReactNode } from "react";

interface ButtonProps {
  children: ReactNode; 
  onClick?: () => void; 
  className?: string; 
}

export function Button({ children, onClick, className = "text-white" }: ButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`cursor-pointer p-2 rounded-lg bg-[#21263c] hover:bg-[#303552]  transition-all duration-200 ${className}`}
    >
      {children}
    </button>
  );
}
