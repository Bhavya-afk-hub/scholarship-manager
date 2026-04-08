import DashboardLayout from "@/components/DashboardLayout";
import { useData } from "@/contexts/DataContext";
import { useAuth } from "@/contexts/AuthContext";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FileText, DollarSign, TrendingUp, Clock, ArrowRight, Calendar } from "lucide-react";
import { Link } from "react-router-dom";

const StudentDashboard = () => {
  const { user } = useAuth();
  const { getMyApplications, scholarships, notifications } = useData();
  const myApps = getMyApplications();
  const totalApplied = myApps.length;
  const totalAmount = myApps.reduce((s, a) => s + a.amount, 0);
  const approvedAmount = myApps.filter((a) => a.status === "approved").reduce((s, a) => s + a.amount, 0);
  const openScholarships = scholarships.filter((s) => s.status !== "closed").length;

  const upcomingDeadlines = scholarships
    .filter((s) => s.status !== "closed" && new Date(s.deadline) > new Date())
    .sort((a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime())
    .slice(0, 5);

  const recentNotifs = notifications.filter((n) => !n.read).slice(0, 3);

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div>
          <h1 className="font-display text-2xl font-bold">Welcome back, {user?.name?.split(" ")[0]}!</h1>
          <p className="text-muted-foreground">Here's your scholarship overview</p>
        </div>

        {/* Stats */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: FileText, label: "Applications", value: totalApplied, color: "text-primary", bg: "bg-primary/10" },
            { icon: DollarSign, label: "Applied For", value: `$${totalAmount.toLocaleString()}`, color: "text-info", bg: "bg-info/10" },
            { icon: TrendingUp, label: "Awarded", value: `$${approvedAmount.toLocaleString()}`, color: "text-success", bg: "bg-success/10" },
            { icon: Clock, label: "Open Scholarships", value: openScholarships, color: "text-warning", bg: "bg-warning/10" },
          ].map((stat) => (
            <Card key={stat.label}>
              <CardContent className="flex items-center gap-4 p-5">
                <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${stat.bg}`}>
                  <stat.icon className={`h-5 w-5 ${stat.color}`} />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                  <p className="font-display text-xl font-bold">{stat.value}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Upcoming Deadlines */}
          <Card>
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display font-semibold">Upcoming Deadlines</h3>
                <Link to="/student/scholarships">
                  <Button variant="ghost" size="sm">View All <ArrowRight className="ml-1 h-3 w-3" /></Button>
                </Link>
              </div>
              <div className="space-y-3">
                {upcomingDeadlines.map((s) => {
                  const daysLeft = Math.ceil((new Date(s.deadline).getTime() - Date.now()) / 86400000);
                  return (
                    <div key={s.id} className="flex items-center justify-between rounded-lg border p-3">
                      <div>
                        <p className="text-sm font-medium">{s.title}</p>
                        <p className="text-xs text-muted-foreground">${s.amount.toLocaleString()}</p>
                      </div>
                      <Badge variant={daysLeft <= 14 ? "warning" : "secondary"} className="text-xs">
                        <Calendar className="mr-1 h-3 w-3" />{daysLeft}d left
                      </Badge>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card>
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display font-semibold">Recent Activity</h3>
                <Link to="/student/notifications">
                  <Button variant="ghost" size="sm">View All <ArrowRight className="ml-1 h-3 w-3" /></Button>
                </Link>
              </div>
              <div className="space-y-3">
                {recentNotifs.length > 0 ? recentNotifs.map((n) => (
                  <div key={n.id} className="flex items-start gap-3 rounded-lg border p-3">
                    <div className="h-2 w-2 mt-1.5 rounded-full bg-primary shrink-0" />
                    <div>
                      <p className="text-sm font-medium">{n.title}</p>
                      <p className="text-xs text-muted-foreground">{n.message}</p>
                    </div>
                  </div>
                )) : (
                  <p className="text-sm text-muted-foreground text-center py-4">No new notifications</p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Applications */}
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-semibold">Recent Applications</h3>
              <Link to="/student/applications">
                <Button variant="ghost" size="sm">View All <ArrowRight className="ml-1 h-3 w-3" /></Button>
              </Link>
            </div>
            <div className="space-y-3">
              {myApps.slice(0, 3).map((app) => (
                <div key={app.id} className="flex flex-col sm:flex-row sm:items-center justify-between rounded-lg border p-3 gap-2">
                  <div>
                    <p className="text-sm font-medium">{app.scholarshipTitle}</p>
                    <p className="text-xs text-muted-foreground">{app.provider}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold">${app.amount.toLocaleString()}</span>
                    <Badge
                      variant={
                        app.status === "approved" ? "success" :
                        app.status === "rejected" ? "destructive" :
                        app.status === "under-review" ? "warning" : "info"
                      }
                      className="capitalize text-xs"
                    >
                      {app.status.replace("-", " ")}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default StudentDashboard;
