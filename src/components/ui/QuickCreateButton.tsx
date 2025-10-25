import { Plus } from "lucide-react";

const QuickCreateButton = () => {
  return (
    <button className="cursor-pointer ms-3 me-3 flex items-center bg-[#408dfb] text-white px-1 py-0.5 rounded transition-all">
      <Plus className="w-5 h-5 text-white/55" />
    </button>
  );
};

export default QuickCreateButton;
