import { Plus } from "lucide-react";
import graph from "../../assets/graph.png";
import HeaderBar from "./HeaderBar";
import IconButton from "./IconButton";

export function CashFlowCard({}) {
  return (
    <div className="mt-2 flex flex-col max-w-[1000px] rounded-lg h-[360px] border border-gray-200">
      <HeaderBar title={"Cash Flow"}>
        <IconButton label="New" icon={Plus} />
      </HeaderBar>

      {/* graph */}
      <div className="flex items-start h-full">
        <div className="w-[70%] p-4">
          <img src={graph} alt=""  className="w-full object-cover"/>
        </div>
        <div className="w-[30%] p-3 flex flex-col gap-4 items-end">
          <div className="text-right">
            <h4 className="text-gray-500 text-[13px]">Cash as on 01/04/2025</h4>
            <p className="text-[19px] mt-1 font-medium">₹0.00</p>
          </div>

          <div className="text-right">
            <h4 className="text-green-500 text-[13px]">Incoming</h4>
            <p className="text-[19px] mt-1 font-medium">₹0.00</p>
          </div>
          <div className="text-right">
            <h4 className="text-red-500 text-[13px]">Outgoing</h4>
            <p className="text-[19px] mt-1 font-medium">₹0.00</p>
          </div>

          <div className="text-right">
            <h4 className="text-[#408dfb] text-[13px]">
              Cash as on 01/04/2025
            </h4>
            <p className="text-[19px] mt-1 font-medium">₹0.00</p>
          </div>
        </div>
        <div></div>
      </div>
    </div>
  );
}
