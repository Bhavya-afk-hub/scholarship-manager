import DashboardLayout from "@/components/DashboardLayout";
import { useData } from "@/contexts/DataContext";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import type { Application } from "@/lib/data";

const statusOptions: Application["status"][] = ["applied", "under-review", "approved", "rejected"];

const AdminApplications = () => {
  const { applications, updateApplicationStatus } = useData();

  const handleStatusChange = (id: string, status: Application["status"]) => {
    updateApplicationStatus(id, status);
    toast.success(`Status updated to ${status}`);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-2xl font-bold">Student Applications</h1>
          <p className="text-muted-foreground">{applications.length} total applications</p>
        </div>

        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Student</TableHead>
                    <TableHead>Scholarship</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Applied</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {applications.length > 0 ? applications.map((app) => (
                    <TableRow key={app.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{app.studentName}</p>
                          <p className="text-xs text-muted-foreground">{app.studentEmail}</p>
                        </div>
                      </TableCell>
                      <TableCell>{app.scholarshipTitle}</TableCell>
                      <TableCell className="font-semibold">${app.amount.toLocaleString()}</TableCell>
                      <TableCell className="text-muted-foreground">{new Date(app.appliedDate).toLocaleDateString()}</TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            app.status === "approved" ? "success" :
                            app.status === "rejected" ? "destructive" :
                            app.status === "under-review" ? "warning" : "info"
                          }
                          className="capitalize"
                        >
                          {app.status.replace("-", " ")}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Select value={app.status} onValueChange={(v) => handleStatusChange(app.id, v as Application["status"])}>
                          <SelectTrigger className="w-[140px] h-8 text-xs">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {statusOptions.map((s) => (
                              <SelectItem key={s} value={s} className="capitalize">{s.replace("-", " ")}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </TableCell>
                    </TableRow>
                  )) : (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">No applications yet</TableCell>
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

export default AdminApplications;
