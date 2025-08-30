"use client";

import type React from "react";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarInitials } from "@/components/ui/avatar";
import { LogOut } from "lucide-react";
import { Outlet } from "react-router";

export function AuthLayer() {
  // const { user, logout, isLoading, isAuthenticated } = useAuth();
  const [authMode, setAuthMode] = useState<"login" | "register">("login");

  // if (isLoading) {
  //   return (
  //     <div className="min-h-screen bg-background flex items-center justify-center">
  //       <div className="text-center space-y-2">
  //         <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
  //         <p className="text-muted-foreground">Loading...</p>
  //       </div>
  //     </div>
  //   );
  // }

  // if (!isAuthenticated) {
  //   return (
  //     <div className="min-h-screen bg-background flex items-center justify-center p-4">
  //       <div className="w-full max-w-md">
  //         {authMode === "login" ? (
  //           <LoginForm onToggleMode={() => setAuthMode("register")} />
  //         ) : (
  //           <RegisterForm onToggleMode={() => setAuthMode("login")} />
  //         )}
  //       </div>
  //     </div>
  //   )
  // }

  return (
    <div className="min-h-screen bg-background">
      {/* Auth Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <h1 className="text-xl font-semibold">Dashboard</h1>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Avatar className="h-8 w-8">
                <AvatarFallback>
                  <AvatarInitials name={`user?.name`} />
                </AvatarFallback>
              </Avatar>
              <div className="hidden sm:block">
                <p className="text-sm font-medium">{`user?.name`}</p>
                <p className="text-xs text-muted-foreground">{`user?.email`}</p>
              </div>
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={() => `logout`}
              className="flex items-center gap-2 bg-transparent"
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">Sign out</span>
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">{<Outlet />}</main>
    </div>
  );
}
