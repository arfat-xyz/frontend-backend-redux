import React, { Suspense, useEffect } from "react";
import { SidebarInset, SidebarProvider } from "../ui/sidebar";
import DashboardSidebar from "./DashboardSidebar";
import { Outlet, useNavigate } from "react-router";
import { SiteHeader } from "./SiteHeader";
import { useAppSelector } from "@/redux/hooks";

const DashboardLayout = () => {
  const navigate = useNavigate();
  const { userInfo } = useAppSelector((state) => state.auth);
  useEffect(() => {
    if (!userInfo?.id) {
      navigate("/login");
    }
  }, [userInfo]);
  return (
    <SidebarProvider>
      <DashboardSidebar variant="sidebar" />
      <SidebarInset>
        <SiteHeader />
        <div className="flex flex-1 flex-col">
          <div className="@container/main flex flex-1 flex-col gap-2">
            <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6 px-3">
              <Suspense fallback={<div>Loading...</div>}>
                <Outlet />
              </Suspense>
            </div>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
};

export default DashboardLayout;
