import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, DollarSign, Building2 } from "lucide-react";
import type { Scholarship } from "@/lib/data";
import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

interface ScholarshipCardProps {
  scholarship: Scholarship;
  onApply?: (id: string) => void;
  applied?: boolean;
  showActions?: boolean;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
}

const ScholarshipCard = ({ scholarship, onApply, applied, showActions, onEdit, onDelete }: ScholarshipCardProps) => {
  const { user } = useAuth();
  const daysLeft = Math.ceil((new Date(scholarship.deadline).getTime() - Date.now()) / (1000 * 60 * 60 * 24));

  const statusVariant =
    scholarship.status === "closing-soon" ? "warning" : scholarship.status === "closed" ? "destructive" : "success";
  const statusLabel =
    scholarship.status === "closing-soon" ? "Closing Soon" : scholarship.status === "closed" ? "Closed" : "Open";

  const detailPath = user?.role === "admin"
    ? `/admin/scholarships/${scholarship.id}`
    : `/student/scholarships/${scholarship.id}`;

  return (
    <Card className="group flex flex-col transition-all duration-300 hover:shadow-[var(--card-shadow-hover)] hover:-translate-y-1">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <Badge variant={statusVariant} className="text-xs">{statusLabel}</Badge>
          <Badge variant="outline" className="text-xs">{scholarship.category}</Badge>
        </div>
        <Link to={detailPath}>
          <h3 className="mt-2 text-lg font-display font-semibold leading-tight hover:text-primary transition-colors">
            {scholarship.title}
          </h3>
        </Link>
      </CardHeader>
      <CardContent className="flex-1 space-y-2">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Building2 className="h-4 w-4 shrink-0" />
          <span className="truncate">{scholarship.provider}</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <DollarSign className="h-4 w-4 shrink-0 text-muted-foreground" />
          <span className="font-semibold">${scholarship.amount.toLocaleString()}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar className="h-4 w-4 shrink-0" />
          <span>{daysLeft > 0 ? `${daysLeft} days left` : "Deadline passed"}</span>
        </div>
        <p className="text-sm text-muted-foreground line-clamp-2">{scholarship.description}</p>
      </CardContent>
      <CardFooter className="gap-2">
        {showActions ? (
          <>
            <Button variant="outline" size="sm" className="flex-1" onClick={() => onEdit?.(scholarship.id)}>Edit</Button>
            <Button variant="destructive" size="sm" className="flex-1" onClick={() => onDelete?.(scholarship.id)}>Delete</Button>
          </>
        ) : (
          <>
            <Link to={detailPath} className="flex-1">
              <Button variant="outline" size="sm" className="w-full">Details</Button>
            </Link>
            {user?.role === "student" && (
              <Button
                size="sm"
                className="flex-1"
                disabled={applied || scholarship.status === "closed"}
                onClick={() => onApply?.(scholarship.id)}
              >
                {applied ? "Applied" : "Apply"}
              </Button>
            )}
          </>
        )}
      </CardFooter>
    </Card>
  );
};

export default ScholarshipCard;
