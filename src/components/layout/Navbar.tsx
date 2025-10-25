import React from "react";
import { Avatar } from "../ui/Avatar";
import CompanyDropDown from "../ui/CompanyDropDown";
import HelperText from "../ui/HelperText";
import { LogoSection } from "../ui/LogoSection";
import { NotificationButton } from "../ui/NotificationButton";
import QuickCreateButton from "../ui/QuickCreateButton";
import { ReferEarnButton } from "../ui/ReferEarnButton";
import SearchSection from "../ui/SearchSection";
import { SettingsButton } from "../ui/SettingsButton";
import StartMenuButton from "../ui/StartMenuButton";
import SubscrbtionButton from "../ui/SubscrbtionButton";

const Navbar: React.FC = () => {
  return (
    <header className="h-[48px] bg-[#21263c] shadow flex items-center px-4 fixed w-screen top-0 z-10">
      <div className="flex w-full">
        {/* Left side - logo */}
        <div className="w-1/2 flex items-center">
          <LogoSection />
          <SearchSection />
        </div>

        {/* Right side  */}
        <div className="w-1/2 flex items-center">
          <div className="flex justify-end w-full gap-0.5 items-center">
            <HelperText />
            <SubscrbtionButton />
            <CompanyDropDown />
            <QuickCreateButton />
            <ReferEarnButton />
            <NotificationButton />
            <SettingsButton />
            <Avatar />
            <StartMenuButton />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
