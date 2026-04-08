import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useData } from "@/contexts/DataContext";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
  useSidebar,
} from "@/components/ui/sidebar";
import { NavLink } from "@/components/NavLink";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  LayoutDashboard,
  Search,
  FileText,
  DollarSign,
  Bell,
  User,
  GraduationCap,
  PlusCircle,
  Users,
  BarChart3,
  Settings,
  LogOut,
} from "lucide-react";

const studentLinks = [
  { title: "Dashboard", url: "/student/dashboard", icon: LayoutDashboard },
  { title: "Browse Scholarships", url: "/student/scholarships", icon: Search },
  { title: "My Applications", url: "/student/applications", icon: FileText },
  { title: "Financial Aid", url: "/student/financial-aid", icon: DollarSign },
  { title: "Notifications", url: "/student/notifications", icon: Bell },
  { title: "Profile", url: "/student/profile", icon: User },
];

const adminLinks = [
  { title: "Dashboard", url: "/admin/dashboard", icon: LayoutDashboard },
  { title: "Manage Scholarships", url: "/admin/scholarships", icon: GraduationCap },
  { title: "Add Scholarship", url: "/admin/scholarships/new", icon: PlusCircle },
  { title: "Applications", url: "/admin/applications", icon: FileText },
  { title: "Financial Aid", url: "/admin/financial-aid", icon: DollarSign },
  { title: "Notifications", url: "/admin/notifications", icon: Bell },
  { title: "Analytics", url: "/admin/analytics", icon: BarChart3 },
];

export function AppSidebar() {
  const { user, logout } = useAuth();
  const { unreadCount } = useData();
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const navigate = useNavigate();
  const location = useLocation();

  const links = user?.role === "admin" ? adminLinks : studentLinks;
  const isActive = (path: string) => location.pathname === path;

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <Sidebar collapsible="icon">
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="flex items-center gap-2 px-4 py-3">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary">
              <GraduationCap className="h-4 w-4 text-primary-foreground" />
            </div>
            {!collapsed && <span className="font-display font-bold">ScholarTrack</span>}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {links.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      end
                      className="hover:bg-muted/50"
                      activeClassName="bg-primary/10 text-primary font-medium"
                    >
                      <item.icon className="mr-2 h-4 w-4" />
                      {!collapsed && (
                        <span className="flex flex-1 items-center justify-between">
                          {item.title}
                          {item.title === "Notifications" && unreadCount > 0 && (
                            <Badge variant="destructive" className="ml-2 h-5 min-w-[20px] justify-center text-[10px]">
                              {unreadCount}
                            </Badge>
                          )}
                        </span>
                      )}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="border-t p-3">
        {!collapsed && user && (
          <div className="mb-2 px-2">
            <p className="text-sm font-medium truncate">{user.name}</p>
            <p className="text-xs text-muted-foreground truncate">{user.email}</p>
            <Badge variant="secondary" className="mt-1 text-[10px] capitalize">{user.role}</Badge>
          </div>
        )}
        <Button variant="ghost" size="sm" className="w-full justify-start text-muted-foreground" onClick={handleLogout}>
          <LogOut className="mr-2 h-4 w-4" />
          {!collapsed && "Logout"}
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
}
