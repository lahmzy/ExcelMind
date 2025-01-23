"use client";

import React, { useState, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import { adminMenuList } from "@/lib/data";

import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";

const Sidebar = () => {
  const router = useRouter();
  const pathname = usePathname();
  const [expandedMenus, setExpandedMenus] = useState<Record<string, boolean>>(
    {}
  );

  useEffect(() => {
    const newExpandedState: Record<string, boolean> = Object.fromEntries(
      adminMenuList.map((menu) => [menu.key, false])
    );

    adminMenuList.forEach((menu) => {
      if (pathname === menu.link) {
        newExpandedState[menu.key] = true;
      } else if (menu.items.some((item) => pathname.includes(item.link))) {
        newExpandedState[menu.key] = true;
      }
    });

    setExpandedMenus(newExpandedState);
  }, [pathname]);

  const toggleMenu = (menuKey: string) => {
    setExpandedMenus((prev) => ({
      ...prev,
      [menuKey]: !prev[menuKey],
    }));
  };

  const isActiveRoute = (link: string) => {
    return pathname === link;
  };

  return (
    <section className="w-64 min-h-screen bg-white border-r border-gray-200 p-4 space-y-10">
      {/* logo */}
      <div className="space-y-3 text-em-black ">
        <Image
          src={"/icons/dummy_logo.svg"}
          width={50}
          height={50}
          alt="logo"
        />

        <article>
          <h1 className="font-bold pb-1">Edulyn College</h1>
          <p className=" text-sm">Lagos, Nigeria</p>
        </article>
      </div>

      {/* menus */}
      <div>
        {adminMenuList.map((menu) => (
          <div key={menu.key} className="mt-4">
            <button
              onClick={() =>
                menu.items.length > 0
                  ? toggleMenu(menu.key)
                  : router.push(menu.link)
              }
              className={`flex items-center justify-between text-sm font-medium w-full p-2 rounded-lg cursor-pointer ${
                isActiveRoute(menu.link)
                  ? "text-em-black  bg-[#E7F9FB]"
                  : "text-gray-500 hover:bg-[#F3F9FE]"
              }`}
            >
              <div className="flex items-center space-x-2">
                <menu.icon size={20} />
                <span className="font-medium">{menu.title}</span>
              </div>

              {menu.items.length > 0 && (
                <ChevronDown
                  size={16}
                  className={`transform transition-transform ${
                    expandedMenus[menu.key] ? "rotate-180" : ""
                  }`}
                />
              )}
            </button>

            {menu.items.length > 0 && expandedMenus[menu.key] && (
              <div className="ml-8 mt-2 space-y-2 border-l border-gray-200">
                {menu.items.map((item) => (
                  <div
                    key={item.title}
                    className={`pl-4 py-2 cursor-pointer text-sm font-medium transition-colors ${
                      isActiveRoute(item.link)
                        ? "text-blue-600 "
                        : "text-gray-500 hover:text-blue-600"
                    }`}
                    onClick={() => router.push(item.link)}
                  >
                    {item.title}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Sidebar;
