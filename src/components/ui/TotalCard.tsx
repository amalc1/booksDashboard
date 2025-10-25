import HeaderBar from "./HeaderBar";
import IconButton from "./IconButton";

export function TotalCard({ Plus, title = "Total Receivables" }) {
  return (
    <div className="border border-gray-200 rounded-lg min-w-[490px] ">
      {/* header info */}
      <HeaderBar title={title}>
        <IconButton label="New" icon={Plus} />
      </HeaderBar>

      {/* content */}
      <div className="px-4 py-2">
        <p className="text-[12px] text-black/55 mt-1">
          Total Unpaid Invoices ₹0.00
        </p>

        {/* horizontal bar */}
        <div className="h-[11px] w-full bg-[#f9f9fb] my-2"></div>

        {/* current - overdue */}
        <div className="w-full flex">
          <div className="w-1/2 flex items-start flex-col p-3">
            <h4 className="text-[11.3px] uppercase text-[#408dfb]">current</h4>
            <p className="mt-2 text-[19px]">₹0.00</p>
          </div>
          <div className="w-1/2 flex items-start p-3 flex-col">
            <h4 className="text-[11.3px] uppercase text-[#f4aa72]">current</h4>
            <p className="mt-2 text-[19px]">₹0.00</p>
          </div>
        </div>
      </div>
    </div>
  );
}
