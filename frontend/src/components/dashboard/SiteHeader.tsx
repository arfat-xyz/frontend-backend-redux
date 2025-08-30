import { ColorSwitcher } from "@/components/color-switcher";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Switch } from "@/components/ui/switch";
import { menuMap } from "@/constant";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { setMode } from "@/redux/theme/themeSlice";
import React from "react";
import { Link, useLocation } from "react-router";
export function SiteHeader() {
  const location = useLocation();
  // const { mode, setMode } = useThemeStore();
  const pathname: string = location.pathname;
  const breadcrumb = menuMap.get(pathname);

  const mode = useAppSelector((state) => state.theme.mode);
  const dispatch = useAppDispatch();
  return (
    <header className="sticky top-0 w-full z-50 bg-background flex h-(--header-height) shrink-0 items-center gap-2 border-b transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height)">
      <div className="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6">
        <SidebarTrigger className="-ml-1" />
        <Separator
          orientation="vertical"
          className="mx-2 data-[orientation=vertical]:h-4"
        />
        <Breadcrumb>
          <BreadcrumbList>
            {breadcrumb?.titles.map((title, index) => (
              <React.Fragment key={index}>
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <Link to={breadcrumb.paths[index]}>{title}</Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                {index !== breadcrumb.titles.length - 1 && (
                  <BreadcrumbSeparator />
                )}
              </React.Fragment>
            ))}
          </BreadcrumbList>
        </Breadcrumb>
        <div className="ml-auto flex items-center gap-2">
          <Switch
            id="airplane-mode"
            checked={mode === "dark"}
            className="cursor-pointer"
            // className="bg-white dark:bg-white data-[state=checked]:bg-black"
            onCheckedChange={(checked) =>
              dispatch(setMode(checked ? "dark" : "light"))
            }
          />
          <ColorSwitcher />
        </div>
      </div>
    </header>
  );
}
