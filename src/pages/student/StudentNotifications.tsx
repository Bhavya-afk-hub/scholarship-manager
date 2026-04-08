import DashboardLayout from "@/components/DashboardLayout";
import { useData } from "@/contexts/DataContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Bell, CheckCheck, Clock, AlertTriangle, Info } from "lucide-react";

const iconMap = {
  deadline: Clock,
  status: Bell,
  alert: AlertTriangle,
  info: Info,
};

const variantMap = {
  deadline: "warning" as const,
  status: "info" as const,
  alert: "destructive" as const,
  info: "secondary" as const,
};

const StudentNotifications = () => {
  const { notifications, markNotificationRead, markAllRead, unreadCount } = useData();

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-2xl font-bold">Notifications</h1>
            <p className="text-muted-foreground">{unreadCount} unread notification{unreadCount !== 1 ? "s" : ""}</p>
          </div>
          {unreadCount > 0 && (
            <Button variant="outline" size="sm" onClick={markAllRead}>
              <CheckCheck className="mr-2 h-4 w-4" />Mark All Read
            </Button>
          )}
        </div>

        <div className="space-y-3">
          {notifications.length > 0 ? notifications.map((n) => {
            const Icon = iconMap[n.type];
            return (
              <div
                key={n.id}
                className={`flex items-start gap-4 rounded-lg border p-4 transition-colors cursor-pointer ${!n.read ? "bg-primary/5 border-primary/20" : "hover:bg-secondary/50"}`}
                onClick={() => !n.read && markNotificationRead(n.id)}
              >
                <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${!n.read ? "bg-primary/10" : "bg-muted"}`}>
                  <Icon className={`h-4 w-4 ${!n.read ? "text-primary" : "text-muted-foreground"}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className={`text-sm ${!n.read ? "font-semibold" : "font-medium"}`}>{n.title}</p>
                    {!n.read && <div className="h-2 w-2 rounded-full bg-primary" />}
                  </div>
                  <p className="text-sm text-muted-foreground">{n.message}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{new Date(n.date).toLocaleDateString()}</p>
                </div>
                <Badge variant={variantMap[n.type]} className="shrink-0 text-xs capitalize">{n.type}</Badge>
              </div>
            );
          }) : (
            <div className="py-20 text-center text-muted-foreground">No notifications</div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default StudentNotifications;
