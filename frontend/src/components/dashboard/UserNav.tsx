import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { FaRegUserCircle } from "react-icons/fa";
import { HiDotsVertical } from "react-icons/hi";
import { IoIosLogOut } from "react-icons/io";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { useLogoutMutation } from "@/redux/auth/userApiSlice";
import { logout } from "@/redux/auth/authSlice";
import { Link } from "react-router";
export function NavUser() {
  const { isMobile } = useSidebar();
  const { userInfo } = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();
  const [apiLogout] = useLogoutMutation();

  const onLogout = async () => {
    try {
      await apiLogout().unwrap(); // call API
      dispatch(logout());
    } catch (err) {
      console.error("Logout API failed:", err);
    } finally {
    }
  };
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
            >
              <Avatar className="h-8 w-8 rounded-lg grayscale">
                {/* <AvatarImage src={userInfo?.avatar} alt={userInfo?.name} /> */}
                <AvatarFallback className="rounded-lg">CN</AvatarFallback>
              </Avatar>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">{userInfo?.name}</span>
                <span className="text-muted-foreground truncate text-xs">
                  {userInfo?.email}
                </span>
              </div>
              <HiDotsVertical className="ml-auto size-4" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg"
            side={isMobile ? "bottom" : "right"}
            align="end"
            sideOffset={4}
          >
            <DropdownMenuLabel className="p-0 font-normal">
              <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                <Avatar className="h-8 w-8 rounded-lg">
                  {/* <AvatarImage src={user.avatar} alt={user.name} /> */}
                  <AvatarFallback className="rounded-lg">
                    {userInfo?.name}
                  </AvatarFallback>
                </Avatar>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-medium">{userInfo?.name}</span>
                  <span className="text-muted-foreground truncate text-xs">
                    {userInfo?.email}
                  </span>
                </div>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link to={`/user/profile`}>
                <FaRegUserCircle />
                {`Profile`}
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            {/* <DropdownMenuItem
              className={cn(
                userInfo?.currentRole === "all" &&
                  "bg-accent text-accent-foreground"
              )}
              key={"all"}
              onClick={() => updateUserInfo({ currentRole: "all" })}
            >
              {`intl.formatMessage({ id: "sidebar.user.all" })`}
            </DropdownMenuItem> */}
            <DropdownMenuGroup>
              {/* {userInfo?.role?.map((role) => (
                <DropdownMenuItem
                  className={cn(
                    userInfo?.currentRole === role.role &&
                      "bg-accent text-accent-foreground"
                  )}
                  key={role.role}
                  onClick={() => updateUserInfo({ currentRole: role.role })}
                >
                  {role.name}
                </DropdownMenuItem>
              ))} */}
            </DropdownMenuGroup>

            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={() => {
                onLogout();
              }}
            >
              <IoIosLogOut />
              {`Logout`}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
