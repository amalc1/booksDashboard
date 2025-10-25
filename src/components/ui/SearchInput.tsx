import React from "react";

export const SearchInput: React.FC = () => {
  return (
    <div className="bg-[#333850] rounded-lg flex items-center border border-[#5d617a] hover:border-[#408dfb] transition-all w-[250px] max-xl:w-[200px] hover:w-[300px] duration-400">
      <svg
        className="w-5 h-5 text-[#bfc0c8] mx-1"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        viewBox="0 0 24 24"
      >
        <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth={2} />
        <line
          x1="16.65"
          y1="16.65"
          x2="21"
          y2="21"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
        />
      </svg>
      <input
        type="text"
        placeholder="Search in Customers ( / )"
        className="bg-transparent text-md outline-none text-[#6c7388] placeholder-[#6c7388] placeholder:text-sm px-1 py-1 "
      />
    </div>
  );
};
