import DashboardLayout from "@/components/DashboardLayout";
import { useData } from "@/contexts/DataContext";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";

const statusConfig = {
  applied: { label: "Applied", variant: "info" as const },
  "under-review": { label: "Under Review", variant: "warning" as const },
  approved: { label: "Approved", variant: "success" as const },
  rejected: { label: "Rejected", variant: "destructive" as const },
};

const StudentApplications = () => {
  const { getMyApplications } = useData();
  const apps = getMyApplications();
  const approved = apps.filter((a) => a.status === "approved").length;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-2xl font-bold">My Applications</h1>
          <p className="text-muted-foreground">Track your scholarship application progress</p>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex-1">
            <div className="flex justify-between mb-1">
              <span className="text-sm text-muted-foreground">{approved} of {apps.length} approved</span>
              <span className="text-sm font-medium">{apps.length > 0 ? Math.round((approved / apps.length) * 100) : 0}%</span>
            </div>
            <Progress value={apps.length > 0 ? (approved / apps.length) * 100 : 0} className="h-2" />
          </div>
        </div>

        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Scholarship</TableHead>
                    <TableHead>Provider</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Applied</TableHead>
                    <TableHead>Deadline</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {apps.length > 0 ? apps.map((app) => (
                    <TableRow key={app.id}>
                      <TableCell className="font-medium">{app.scholarshipTitle}</TableCell>
                      <TableCell className="text-muted-foreground">{app.provider}</TableCell>
                      <TableCell className="font-semibold">${app.amount.toLocaleString()}</TableCell>
                      <TableCell className="text-muted-foreground">{new Date(app.appliedDate).toLocaleDateString()}</TableCell>
                      <TableCell className="text-muted-foreground">{new Date(app.deadline).toLocaleDateString()}</TableCell>
                      <TableCell>
                        <Badge variant={statusConfig[app.status].variant}>{statusConfig[app.status].label}</Badge>
                      </TableCell>
                    </TableRow>
                  )) : (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                        No applications yet. Start browsing scholarships!
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default StudentApplications;
