import DashboardLayout from "@/components/DashboardLayout";
import { useData } from "@/contexts/DataContext";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { GraduationCap, Users, DollarSign, TrendingUp, ArrowRight, FileText } from "lucide-react";

const AdminDashboard = () => {
  const { scholarships, applications, financialAid } = useData();
  const totalScholarships = scholarships.length;
  const totalApplications = applications.length;
  const totalAwarded = applications.filter((a) => a.status === "approved").reduce((s, a) => s + a.amount, 0);
  const pendingReview = applications.filter((a) => a.status === "applied" || a.status === "under-review").length;

  const statusBreakdown = {
    applied: applications.filter((a) => a.status === "applied").length,
    "under-review": applications.filter((a) => a.status === "under-review").length,
    approved: applications.filter((a) => a.status === "approved").length,
    rejected: applications.filter((a) => a.status === "rejected").length,
  };

  const recentApps = [...applications].sort((a, b) => new Date(b.appliedDate).getTime() - new Date(a.appliedDate).getTime()).slice(0, 5);

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div>
          <h1 className="font-display text-2xl font-bold">Admin Dashboard</h1>
          <p className="text-muted-foreground">Overview of scholarships and applications</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: GraduationCap, label: "Scholarships", value: totalScholarships, color: "text-primary", bg: "bg-primary/10" },
            { icon: FileText, label: "Applications", value: totalApplications, color: "text-info", bg: "bg-info/10" },
            { icon: DollarSign, label: "Total Awarded", value: `$${totalAwarded.toLocaleString()}`, color: "text-success", bg: "bg-success/10" },
            { icon: Users, label: "Pending Review", value: pendingReview, color: "text-warning", bg: "bg-warning/10" },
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
          {/* Application Status Breakdown */}
          <Card>
            <CardContent className="p-5 space-y-4">
              <h3 className="font-display font-semibold">Application Status</h3>
              {Object.entries(statusBreakdown).map(([status, count]) => (
                <div key={status} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Badge
                      variant={
                        status === "approved" ? "success" :
                        status === "rejected" ? "destructive" :
                        status === "under-review" ? "warning" : "info"
                      }
                      className="w-24 justify-center capitalize"
                    >
                      {status.replace("-", " ")}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="h-2 w-32 rounded-full bg-muted overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          status === "approved" ? "bg-success" :
                          status === "rejected" ? "bg-destructive" :
                          status === "under-review" ? "bg-warning" : "bg-info"
                        }`}
                        style={{ width: `${totalApplications > 0 ? (count / totalApplications) * 100 : 0}%` }}
                      />
                    </div>
                    <span className="text-sm font-semibold w-8 text-right">{count}</span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Recent Applications */}
          <Card>
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display font-semibold">Recent Applications</h3>
                <Link to="/admin/applications">
                  <Button variant="ghost" size="sm">View All <ArrowRight className="ml-1 h-3 w-3" /></Button>
                </Link>
              </div>
              <div className="space-y-3">
                {recentApps.map((app) => (
                  <div key={app.id} className="flex items-center justify-between rounded-lg border p-3">
                    <div>
                      <p className="text-sm font-medium">{app.studentName}</p>
                      <p className="text-xs text-muted-foreground">{app.scholarshipTitle}</p>
                    </div>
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
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminDashboard;
