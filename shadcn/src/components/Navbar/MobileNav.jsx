import { Menu, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const navigationMenuList = [
  "About",
  "BLog",
  "Contact",
  "Action",
  "Another action",
  "Dropdown submenu",
  "404 page",
];

export default function MobileNav() {
  return (
    <>
      <DropdownMenu>
        {/* دکمه اصلی همبرگری */}
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="icon" className="md:hidden">
            <Menu className="h-5 w-5" />
            <ChevronDown className="h-3 w-3 ml-1 opacity-50" />
          </Button>
        </DropdownMenuTrigger>

        {/* محتوای دراپ‌دان */}
        <DropdownMenuContent align="start" className="w-56 mt-2">
          {navigationMenuList.map((list) => (
            <DropdownMenuItem>{list}</DropdownMenuItem>
          ))}

          {/* <DropdownMenuSeparator /> */}
          <div className="flex gap-3 p-2 justify-center mt-5 ">
            <Button variant="outline">Log in</Button>
            <Button className=" bg-[#0f172a]">Sign up</Button>
          </div>
        </DropdownMenuContent>
      </DropdownMenu>
      <div>
        <p>
          <span className="font-semibold">Tailwind</span> css
        </p>
      </div>
    </>
  );
}
