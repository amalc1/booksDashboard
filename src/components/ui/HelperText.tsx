import { Button } from "./Button";

const HelperText = () => {
  return (
    <Button className="">
      <p className="w-[170px] rounded-lg truncate text-white text-xs cursor-pointer max-lg:hidden">
        Your premium trial plan ends in 3 days. Upgrade now!
      </p>
    </Button>
  );
};

export default HelperText;
