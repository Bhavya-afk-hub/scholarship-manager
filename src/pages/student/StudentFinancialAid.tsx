import DashboardLayout from "@/components/DashboardLayout";
import { useData } from "@/contexts/DataContext";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { DollarSign, Calendar, Building2 } from "lucide-react";

const aidTypeColors = {
  federal: "info" as const,
  state: "success" as const,
  institutional: "warning" as const,
  private: "secondary" as const,
};

const StudentFinancialAid = () => {
  const { financialAid } = useData();

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-2xl font-bold">Financial Aid</h1>
          <p className="text-muted-foreground">Explore available financial aid opportunities</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {financialAid.map((aid) => (
            <Card key={aid.id} className="transition-all hover:shadow-[var(--card-shadow-hover)]">
              <CardContent className="p-5 space-y-3">
                <div className="flex items-start justify-between">
                  <Badge variant={aidTypeColors[aid.type]} className="capitalize">{aid.type}</Badge>
                  <Badge variant={aid.status === "available" ? "success" : "destructive"}>{aid.status}</Badge>
                </div>
                <h3 className="font-display text-lg font-semibold">{aid.title}</h3>
                <p className="text-sm text-muted-foreground">{aid.description}</p>
                <div className="flex items-center gap-2 text-sm">
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                  <span className="font-semibold">Up to ${aid.amount.toLocaleString()}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  <span>Deadline: {new Date(aid.deadline).toLocaleDateString()}</span>
                </div>
                <p className="text-xs text-muted-foreground"><strong>Eligibility:</strong> {aid.eligibility}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default StudentFinancialAid;
