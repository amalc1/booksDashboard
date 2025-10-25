import { Plus } from "lucide-react";
import { welcomeBarProps } from "../../../config/constants";
import { CashFlowCard } from "../ui/CashFlowCard";
import HeaderBar from "../ui/HeaderBar";
import { TotalCard } from "../ui/TotalCard";
import WelcomeBar from "../ui/WelcomeBar";

const Dashboard = () => {
  return (
    <div className="scrollbar-custom overflow-y-scroll bg-[#ffffff] h-full py-2">
      <WelcomeBar {...welcomeBarProps} />

      {/* dash cards section */}
      <div className="mt-4 flex flex-wrap gap-6 px-4 ">
        {/* Dash Card */}
        <TotalCard Plus={Plus} />
        <TotalCard Plus={Plus} title="Total Payables" />

        {/* cash flow */}
        <CashFlowCard />


        {/* others */}
        <div className="border border-gray-200 rounded-lg min-w-[490px] h-[400px]">
          {/* header info */}
          <HeaderBar title={"Account Watchlist"} />

          {/* content */}
          <div className="px-4 py-2"></div>
        </div>
        <div className="border border-gray-200 rounded-lg min-w-[490px] h-[400px]">
          {/* header info */}
          <HeaderBar title={"Projects"} />

          {/* content */}
          <div className="px-4 py-2"></div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
