import { useParams, Link } from "react-router-dom";
import DashboardLayout from "@/components/DashboardLayout";
import { useData } from "@/contexts/DataContext";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Building2, Calendar, DollarSign, CheckCircle, Clock } from "lucide-react";
import { toast } from "sonner";

const ScholarshipDetails = () => {
  const { id } = useParams<{ id: string }>();
  const { getScholarship, applyForScholarship, hasApplied } = useData();
  const { user } = useAuth();
  const scholarship = getScholarship(id || "");

  if (!scholarship) {
    return (
      <DashboardLayout>
        <div className="py-20 text-center">
          <p className="text-muted-foreground">Scholarship not found</p>
          <Link to={user?.role === "admin" ? "/admin/scholarships" : "/student/scholarships"}>
            <Button variant="ghost" className="mt-4"><ArrowLeft className="mr-2 h-4 w-4" />Back</Button>
          </Link>
        </div>
      </DashboardLayout>
    );
  }

  const daysLeft = Math.ceil((new Date(scholarship.deadline).getTime() - Date.now()) / 86400000);
  const applied = hasApplied(scholarship.id);
  const backPath = user?.role === "admin" ? "/admin/scholarships" : "/student/scholarships";

  const handleApply = () => {
    const success = applyForScholarship(scholarship.id);
    if (success) toast.success("Application submitted successfully!");
    else toast.error("Unable to apply");
  };

  return (
    <DashboardLayout>
      <div className="max-w-3xl space-y-6">
        <Link to={backPath}>
          <Button variant="ghost" size="sm"><ArrowLeft className="mr-2 h-4 w-4" />Back to Scholarships</Button>
        </Link>

        <div className="space-y-2">
          <div className="flex flex-wrap gap-2">
            <Badge variant={scholarship.status === "open" ? "success" : scholarship.status === "closing-soon" ? "warning" : "destructive"}>
              {scholarship.status === "closing-soon" ? "Closing Soon" : scholarship.status === "closed" ? "Closed" : "Open"}
            </Badge>
            <Badge variant="outline">{scholarship.category}</Badge>
            <Badge variant="secondary" className="capitalize">{scholarship.aidType}</Badge>
          </div>
          <h1 className="font-display text-3xl font-bold">{scholarship.title}</h1>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <Card>
            <CardContent className="flex items-center gap-3 p-4">
              <Building2 className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-xs text-muted-foreground">Provider</p>
                <p className="text-sm font-medium">{scholarship.provider}</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex items-center gap-3 p-4">
              <DollarSign className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-xs text-muted-foreground">Amount</p>
                <p className="text-sm font-semibold">${scholarship.amount.toLocaleString()}</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex items-center gap-3 p-4">
              <Calendar className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-xs text-muted-foreground">Deadline</p>
                <p className="text-sm font-medium">
                  {new Date(scholarship.deadline).toLocaleDateString()} ({daysLeft > 0 ? `${daysLeft}d left` : "Passed"})
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardContent className="space-y-4 p-6">
            <div>
              <h3 className="font-display font-semibold mb-2">Description</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{scholarship.description}</p>
            </div>
            <div>
              <h3 className="font-display font-semibold mb-2">Eligibility</h3>
              <p className="text-sm text-muted-foreground">{scholarship.eligibility}</p>
            </div>
            <div>
              <h3 className="font-display font-semibold mb-2">Requirements</h3>
              <ul className="space-y-1">
                {scholarship.requirements.map((r, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CheckCircle className="h-4 w-4 text-success shrink-0" />
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>

        {user?.role === "student" && (
          <Button
            size="lg"
            className="w-full"
            disabled={applied || scholarship.status === "closed"}
            onClick={handleApply}
          >
            {applied ? (
              <><Clock className="mr-2 h-4 w-4" /> Already Applied</>
            ) : (
              "Apply for this Scholarship"
            )}
          </Button>
        )}
      </div>
    </DashboardLayout>
  );
};

export default ScholarshipDetails;
