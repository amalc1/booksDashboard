import { Building2, Plus } from "lucide-react";
import React, { useState } from "react";
import IconButton from "./IconButton";

const WelcomeBar: React.FC<WelcomeBarProps> = ({
  userName,
  helplineNumber,
  operatingHours,
  languages,
  companyName,
}) => {
  const [tabs, setTabs] = useState<Tab[]>([
    {
      id: "dashboard",
      label: "Dashboard",
      isActive: true,
    },
    {
      id: "getting-started",
      label: "Getting Started",
      isActive: false,
    },
    {
      id: "recent-updates",
      label: "Recent Updates",
      isActive: false,
    },
  ]);

  const handleTabClick = (tabId: string) => {
    setTabs((prevTabs) =>
      prevTabs.map((tab) => ({
        ...tab,
        isActive: tab.id === tabId,
      }))
    );
  };

  return (
    <div className="bg-[#fcfcfe] border-b border-gray-200 px-4 pt-4 w-full">
      <div className="flex justify-between items-center ">
        {/* right section */}
        <div className="flex items-center gap-2">
          <button className="p-2 bg-[#ffffff] rounded-md border border-gray-200">
            <Building2 className="w-5 h-5 text-black/30" />
          </button>

          <div className="flex flex-col ms-2">
            <h3 className="font-semibold text-[18px]">Hello, {userName}</h3>
            <small className="text-black/60 mt-1">{companyName}</small>
          </div>
        </div>
        {/* left section */}
        <div className="flex flex-col gap-1 text-right">
          <p className="text-[12px]">
            Zoho Books India Helpline :{" "}
            <span className="font-semibold">{helplineNumber}</span>
          </p>
          <small className="text-[10px] text-black/65">{operatingHours}</small>
          <small className="text-[10px] text-black/65">
            {languages.join(", ")}
          </small>
        </div>
      </div>

      {/* tabs section */}
      <div className="flex justify-between items-center mt-5">
        {/* tabs */}
        <div className="flex items-center gap-4">
          {tabs.map((tab) => (
            <button
              onClick={() => handleTabClick(tab.id)}
              className={`cursor-pointer text-[#202432] text-[15px] p-1 pb-2 border-b-3  ${
                tab.isActive ? "border-[#408dfb] " : "border-transparent"
              }`}
              key={tab.label}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* new dash btn */}
        <IconButton label="New Dashboard" icon={Plus} />
      </div>
    </div>
  );
};

export default WelcomeBar;

export interface Tab {
  id: string;
  label: string;
  isActive: boolean;
}

export interface WelcomeBarProps {
  userName: string;
  helplineNumber: string;
  operatingHours: string;
  languages: string[];
  companyName: string;
}
