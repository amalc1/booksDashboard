import { ChevronDown } from "lucide-react";

const CompanyDropDown = () => {
  return (
    <button
      className="flex items-center gap-1 px-4 text-xs hover:bg-transparent text-white cursor-pointer  py-1 relative
    before:content-[''] before:absolute before:right-1 before:top-1/2 
    before:-translate-y-1/2 before:w-px before:h-4 before:bg-white/40
    "
    >
      xyz company <ChevronDown className="w-3 h-3" />
    </button>
  );
};

export default CompanyDropDown;
