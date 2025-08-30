"use client";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
} from "@/components/ui/sidebar";
import type { NavItem } from "@/constant";
import { ChevronRight } from "lucide-react";
import { Link, useLocation } from "react-router";

export function SidebarMenuTree({ item }: { item: NavItem }) {
  const location = useLocation();

  function checkIsActive(href: string) {
    console.log(location.pathname === href);
    return location.pathname === href;
  }

  return (
    <Collapsible key={item.key} asChild className="group/collapsible">
      <SidebarMenuItem>
        <CollapsibleTrigger asChild>
          {item.children ? (
            <SidebarMenuButton
              className="data-[active=true]:text-sidebar-active-foreground data-[active=true]:bg-sidebar hover:bg-sidebar hover:text-sidebar-active-foreground data-[state=open]:hover:bg-sidebar data-[state=open]:hover:text-sidebar-active-foreground"
              tooltip={item.title}
              isActive={checkIsActive(item.path)}
            >
              {item.icon && <item.icon />}
              <span>{item.title}</span>
              {item.children && (
                <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
              )}
            </SidebarMenuButton>
          ) : (
            <Link to={`${item.path}`}>
              <SidebarMenuButton
                className="data-[active=true]:bg-sidebar-active hover:bg-sidebar hover:text-sidebar-active-foreground"
                tooltip={item.title}
                isActive={checkIsActive(item.path)}
              >
                {item.icon && <item.icon />}
                <span>{item.title}</span>
              </SidebarMenuButton>
            </Link>
          )}
        </CollapsibleTrigger>

        {item.children && (
          <CollapsibleContent>
            <SidebarMenuSub>
              {item.children?.map((subItem) => (
                <SidebarMenuTree item={subItem} key={subItem.key} />
              ))}
            </SidebarMenuSub>
          </CollapsibleContent>
        )}
      </SidebarMenuItem>
    </Collapsible>
  );
}
