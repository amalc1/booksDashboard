import { Bell } from "lucide-react";
import { Button } from "./Button";

export function NotificationButton() {
  return (
    <Button>
      <Bell className="w-4 h-4 " />
    </Button>
  );
}
