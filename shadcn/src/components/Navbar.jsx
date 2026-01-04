import React from "react";
import { Button } from "./ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "./ui/navigation-menu";

const lists = ["Features", "About", "Blog", "Contact"];
const navigationMenuList = [
  "Action",
  "Another action",
  "Dropdown submenu",
  "404 page",
];

export default function Navbar() {
  return (
    <header className="container-section flex justify-center items-center ">
      <section className="flex justify-between items-center w-full">
        <div>
          <p>
            <span className="font-semibold">Tailwind</span> css
          </p>
        </div>

        <div className="px-2">
          <nav className="hidden md:block">
            <ul className="flex gap-10 font-medium text-sm">
              {lists.map((list, i) => (
                <li key={i}>
                  {i === 0 ? (
                    <NavigationMenu>
                      <NavigationMenuList>
                        <NavigationMenuItem>
                          <NavigationMenuTrigger className="h-auto p-0 bg-transparent hover:bg-transparent">
                            {list}
                          </NavigationMenuTrigger>
                          <NavigationMenuContent>
                            <ul className="grid w-[200px] gap-2">
                              {navigationMenuList.map((list) => (
                                <li className="hover:bg-slate-100 p-2 rounded">
                                  {list}
                                </li>
                              ))}
                            </ul>
                          </NavigationMenuContent>
                        </NavigationMenuItem>
                      </NavigationMenuList>
                    </NavigationMenu>
                  ) : (
                    list
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">log in</Button>
          <Button>sign up</Button>
        </div>
      </section>
    </header>
  );
}

