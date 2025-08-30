import React from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
} from "@/components/ui/sidebar";
import { routeSetting } from "@/constant";
import { NavUser } from "./UserNav";
import { SidebarMenuTree } from "./SidebarMenuTree";
import { SiteHeader } from "./SiteHeader";
const DashboardSidebar = ({
  ...props
}: React.ComponentProps<typeof Sidebar>) => {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Vite-Shadcn</SidebarGroupLabel>
          <SidebarMenu>
            {routeSetting.map((item, index) => (
              <SidebarMenuTree item={item} key={index}></SidebarMenuTree>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <NavUser />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
};

export default DashboardSidebar;
