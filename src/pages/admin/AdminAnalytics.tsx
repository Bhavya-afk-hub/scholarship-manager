import DashboardLayout from "@/components/DashboardLayout";
import { useData } from "@/contexts/DataContext";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, FileText, DollarSign, TrendingUp, Users } from "lucide-react";

const AdminAnalytics = () => {
  const { scholarships, applications, financialAid } = useData();

  const totalScholarshipFunding = scholarships.reduce((s, sc) => s + sc.amount, 0);
  const totalAidFunding = financialAid.reduce((s, f) => s + f.amount, 0);
  const avgScholarshipAmount = scholarships.length > 0 ? Math.round(totalScholarshipFunding / scholarships.length) : 0;
  const approvalRate = applications.length > 0
    ? Math.round((applications.filter((a) => a.status === "approved").length / applications.length) * 100) : 0;

  const categoryCounts: Record<string, number> = {};
  scholarships.forEach((s) => { categoryCounts[s.category] = (categoryCounts[s.category] || 0) + 1; });

  const statusCounts: Record<string, number> = {};
  applications.forEach((a) => { statusCounts[a.status] = (statusCounts[a.status] || 0) + 1; });

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div>
          <h1 className="font-display text-2xl font-bold">Analytics</h1>
          <p className="text-muted-foreground">Platform insights and statistics</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: DollarSign, label: "Total Scholarship Funding", value: `$${totalScholarshipFunding.toLocaleString()}`, color: "text-primary", bg: "bg-primary/10" },
            { icon: TrendingUp, label: "Avg. Scholarship Amount", value: `$${avgScholarshipAmount.toLocaleString()}`, color: "text-success", bg: "bg-success/10" },
            { icon: Users, label: "Approval Rate", value: `${approvalRate}%`, color: "text-info", bg: "bg-info/10" },
            { icon: FileText, label: "Total Aid Programs", value: financialAid.length, color: "text-warning", bg: "bg-warning/10" },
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
          <Card>
            <CardContent className="p-5 space-y-4">
              <h3 className="font-display font-semibold">Scholarships by Category</h3>
              {Object.entries(categoryCounts).map(([cat, count]) => (
                <div key={cat} className="flex items-center justify-between">
                  <span className="text-sm">{cat}</span>
                  <div className="flex items-center gap-3">
                    <div className="h-2 w-24 rounded-full bg-muted overflow-hidden">
                      <div className="h-full rounded-full bg-primary" style={{ width: `${(count / scholarships.length) * 100}%` }} />
                    </div>
                    <span className="text-sm font-semibold w-6 text-right">{count}</span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-5 space-y-4">
              <h3 className="font-display font-semibold">Application Status Distribution</h3>
              {Object.entries(statusCounts).map(([status, count]) => (
                <div key={status} className="flex items-center justify-between">
                  <Badge
                    variant={
                      status === "approved" ? "success" :
                      status === "rejected" ? "destructive" :
                      status === "under-review" ? "warning" : "info"
                    }
                    className="w-28 justify-center capitalize"
                  >
                    {status.replace("-", " ")}
                  </Badge>
                  <div className="flex items-center gap-3">
                    <div className="h-2 w-24 rounded-full bg-muted overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          status === "approved" ? "bg-success" :
                          status === "rejected" ? "bg-destructive" :
                          status === "under-review" ? "bg-warning" : "bg-info"
                        }`}
                        style={{ width: `${(count / applications.length) * 100}%` }}
                      />
                    </div>
                    <span className="text-sm font-semibold w-6 text-right">{count}</span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminAnalytics;
