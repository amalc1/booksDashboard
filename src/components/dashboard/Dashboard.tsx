import { welcomeBarProps } from "../../../config/constants";
import WelcomeBar from "../ui/WelcomeBar";

const Dashboard = () => {
  return (
    <div className="">
      <WelcomeBar {...welcomeBarProps} />
    </div>
  );
};

export default Dashboard;
