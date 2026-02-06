import { Calendar, Home, Inbox, Search, Settings } from "lucide-react";
import { MdDashboard } from "react-icons/md";
import { FaUserPlus, FaUsers } from "react-icons/fa6";
import { BsCalendar2EventFill } from "react-icons/bs";
import { BiSupport } from "react-icons/bi";
import { usePathname } from "next/navigation";
import Link from "next/link";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

const items = [
  { title: "Dashboard", url: "/dashboard", icon: MdDashboard },
  { title: "Recruitment", url: "/dashboard/recruitment", icon: FaUserPlus },
  { title: "Schedule", url: "/dashboard/schedule", icon: BsCalendar2EventFill },
  { title: "Employee", url: "/dashboard/employee", icon: FaUsers },
  { title: "Department", url: "/dashboard/department", icon: Settings },
];

const otherItems = [
  { title: "Support", url: "/support", icon: BiSupport },
  { title: "Settings", url: "/settings", icon: Settings },
];


export function AppSidebar() {
  const pathname = usePathname();

  return (
  <Sidebar>
      <SidebarContent className="bg-background-color">
        <SidebarGroup className="flex gap-8 pt-6 pb-6 flex-col">
          <SidebarGroupLabel className="flex justify-center text-black text-[36px] font-semibold">
            WeHR
          </SidebarGroupLabel>

          {/* MAIN MENU */}
          <SidebarGroupContent>
            <h3 className="font-medium text-sm px-2 text-secondary-subtitle-color">
              MAIN MENU
            </h3>

            <SidebarMenu>
              {items.map((item) => {
                const isActive = pathname === item.url;

                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild>
                      <Link
                        href={item.url}
                        className={`flex items-center gap-3 rounded-lg px-4 py-2 transition
                          ${
                            isActive
                              ? "bg-primary text-white"
                              : "text-secondary-subtitle-color hover:bg-muted"
                          }
                        `}
                      >
                        <item.icon
                          className={`w-5 h-5 transition
                            ${
                              isActive ? "text-white" : "text-gray-500"
                            }
                          `}
                        />
                        <span className="text-base">{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>

          {/* OTHER */}
          <SidebarGroupContent>
            <h3 className="font-medium text-sm px-2 text-secondary-subtitle-color">
              OTHER
            </h3>

            <SidebarMenu>
              {otherItems.map((item) => {
                const isActive = pathname === item.url;

                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild>
                      <Link
                        href={item.url}
                        className={`flex items-center gap-3 rounded-lg px-4 py-2 transition
                          ${
                            isActive
                              ? "bg-primary text-white"
                              : "text-secondary-subtitle-color hover:bg-muted"
                          }
                        `}
                      >
                        <item.icon
                          className={`w-5 h-5
                            ${
                              isActive ? "text-white" : "text-gray-500"
                            }
                          `}
                        />
                        <span className="text-base">{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}