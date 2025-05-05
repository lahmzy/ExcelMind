import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import {
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

import { NavItems } from "./Sidebar";

const NavContent = ({ navItems }: { navItems: NavItems[] }) => {
  const pathname = usePathname();
  return (
    <SidebarGroup>
      <SidebarMenu className="space-y-4">
        {navItems.map((item, index) => {
          const isActive = pathname.startsWith((item.url ?? "").split("?")?.[0] ?? "");
          console.log({ pathname, url: item.url });
          return (
            <React.Fragment key={index}>
              {item.isCollapsible ? (
                <Collapsible asChild defaultOpen={item.isActive} className="group/collapsible">
                  <SidebarMenuItem>
                    <CollapsibleTrigger asChild>
                      <SidebarMenuButton tooltip={item.title} className="text-grey-500 font-medium">
                        {item.icon && <item.icon size={24} color="#566676" />}
                        <span className="text-sm">{item.title}</span>
                        <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                      </SidebarMenuButton>
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <SidebarMenuSub className="space-y-4">
                        {item.items?.map((subItem, i) => {
                          const isSubActive = pathname.startsWith(subItem.url ?? "");
                          return (
                            <SidebarMenuSubItem key={i}>
                              <SidebarMenuSubButton
                                asChild
                                className="text-grey-500 font-medium rounded-[1000px] data-[active=true]:bg-primary-teal-100"
                                isActive={isSubActive}
                              >
                                <Link href={subItem.url}>
                                  <span className="text-sm">{subItem.title}</span>
                                </Link>
                              </SidebarMenuSubButton>
                            </SidebarMenuSubItem>
                          );
                        })}
                      </SidebarMenuSub>
                    </CollapsibleContent>
                  </SidebarMenuItem>
                </Collapsible>
              ) : (
                <SidebarMenuItem key={index}>
                  <SidebarMenuButton
                    asChild
                    className="text-grey-500 font-medium rounded-[1000px] data-[active=true]:bg-primary-teal-100"
                    isActive={isActive}
                  >
                    <Link href={item.url as string} className="font-medium">
                      {item.icon && <item.icon size={24} color="#566676" />}
                      <span className="text-sm">{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              )}
            </React.Fragment>
          );
        })}
      </SidebarMenu>
    </SidebarGroup>
  );
};

export default NavContent;
