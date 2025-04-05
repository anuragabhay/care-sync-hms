
import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
} from "@/components/ui/sidebar";
import {
  Calendar,
  Home,
  Users,
  FileText,
  Clipboard,
  Heart,
  Activity,
  Pill,
  TestTube,
  DollarSign,
  Shield,
  Truck,
  Bell,
  Bed,
  Settings,
} from "lucide-react";
import { cn } from "@/lib/utils";

export function AppSidebar() {
  const location = useLocation();
  
  // Define main menu items
  const mainMenuItems = [
    {
      title: "Dashboard",
      url: "/",
      icon: Home,
    },
    {
      title: "Patients",
      url: "/patients",
      icon: Users,
    },
    {
      title: "Appointments",
      url: "/appointments",
      icon: Calendar,
    },
    {
      title: "Electronic Health Records",
      url: "/ehr",
      icon: FileText,
    },
    {
      title: "Reception",
      url: "/reception",
      icon: Clipboard,
    },
  ];

  // Define hospital operations menu items
  const operationsMenuItems = [
    {
      title: "Billing",
      url: "/billing",
      icon: DollarSign,
    },
    {
      title: "Pharmacy",
      url: "/pharmacy",
      icon: Pill,
    },
    {
      title: "Laboratory",
      url: "/laboratory",
      icon: TestTube,
    },
    {
      title: "Emergency",
      url: "/emergency",
      icon: Activity,
    },
    {
      title: "Inpatient",
      url: "/inpatient",
      icon: Bed,
    },
    {
      title: "Inventory",
      url: "/inventory",
      icon: Truck,
    },
  ];

  // Define other menu items
  const otherMenuItems = [
    {
      title: "Staff",
      url: "/staff",
      icon: Heart,
    },
    {
      title: "Insurance",
      url: "/insurance",
      icon: Shield,
    },
    {
      title: "Reports",
      url: "/reports",
      icon: Bell,
    },
    {
      title: "Settings",
      url: "/settings",
      icon: Settings,
    },
  ];

  // Function to check if a menu item is active
  const isActive = (path: string) => {
    if (path === "/" && location.pathname === "/") {
      return true;
    }
    return path !== "/" && location.pathname.startsWith(path);
  };

  return (
    <Sidebar className="border-r bg-sidebar">
      <SidebarHeader className="py-4 px-3">
        <Link to="/" className="flex items-center space-x-2">
          <Heart className="h-8 w-8 text-medical-blue" />
          <span className="font-bold text-xl text-sidebar-foreground">CareSync HMS</span>
        </Link>
      </SidebarHeader>

      <SidebarContent>
        {/* Main Menu Group */}
        <SidebarGroup>
          <SidebarGroupLabel>Main</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainMenuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild className={cn(
                    isActive(item.url) && "bg-primary/10 text-primary font-medium"
                  )}>
                    <Link to={item.url}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Operations Menu Group */}
        <SidebarGroup>
          <SidebarGroupLabel>Hospital Operations</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {operationsMenuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild className={cn(
                    isActive(item.url) && "bg-primary/10 text-primary font-medium"
                  )}>
                    <Link to={item.url}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Other Menu Group */}
        <SidebarGroup>
          <SidebarGroupLabel>Other</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {otherMenuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild className={cn(
                    isActive(item.url) && "bg-primary/10 text-primary font-medium"
                  )}>
                    <Link to={item.url}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
