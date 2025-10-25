import {
  FileText,
  HelpCircle,
  Megaphone,
  MessageSquare,
  Monitor,
  User,
} from "lucide-react";

const iconsConfig = [
  { id: 1, icon: HelpCircle, color: "text-gray-500 ]" },
  { id: 2, icon: Megaphone, color: "text-gray-500" },
  { id: 3, icon: Monitor, color: "text-gray-500" },
  { id: 4, icon: MessageSquare, color: "text-gray-500" },
  { id: 5, icon: FileText, color: "text-gray-500" },
  { id: 6, icon: User, color: "text-gray-500" },
];

export default function Widgets() {
  return (
    <div className="flex flex-col items-center justify-center space-y-4 pt-4">
      {iconsConfig.map(({ id, icon: Icon, color }) => (
        <Icon key={id} className={`${color} cursor-pointer w-5 h-5`} />
      ))}
    </div>
  );
}
