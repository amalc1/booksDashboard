import { BookOpen } from "lucide-react";

export function LogoSection() {
  return (
    <div className="flex items-center gap-2 bg-brand text-white  rounded-lg">
      <BookOpen className="w-[25px] h-[25px]" />
      <span className="font-normal text-lg max-lg:hidden">Books</span>
    </div>
  );
}
