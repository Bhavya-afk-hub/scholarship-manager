import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import DashboardLayout from "@/components/DashboardLayout";
import { useData } from "@/contexts/DataContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { categories } from "@/lib/data";
import { toast } from "sonner";
import type { Scholarship } from "@/lib/data";

const ScholarshipForm = () => {
  const { id } = useParams();
  const isEditing = !!id;
  const { addScholarship, updateScholarship, getScholarship } = useData();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    provider: "",
    amount: "",
    deadline: "",
    category: "STEM",
    eligibility: "",
    description: "",
    requirements: "",
    status: "open" as Scholarship["status"],
    aidType: "scholarship" as Scholarship["aidType"],
  });

  useEffect(() => {
    if (isEditing) {
      const s = getScholarship(id);
      if (s) {
        setForm({
          title: s.title,
          provider: s.provider,
          amount: s.amount.toString(),
          deadline: s.deadline,
          category: s.category,
          eligibility: s.eligibility,
          description: s.description,
          requirements: s.requirements.join(", "),
          status: s.status,
          aidType: s.aidType,
        });
      }
    }
  }, [id]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title || !form.provider || !form.amount || !form.deadline) {
      toast.error("Please fill in all required fields");
      return;
    }

    const data = {
      title: form.title,
      provider: form.provider,
      amount: parseFloat(form.amount),
      deadline: form.deadline,
      category: form.category,
      eligibility: form.eligibility,
      description: form.description,
      requirements: form.requirements.split(",").map((r) => r.trim()).filter(Boolean),
      status: form.status,
      aidType: form.aidType,
    };

    if (isEditing) {
      updateScholarship(id, data);
      toast.success("Scholarship updated!");
    } else {
      addScholarship(data);
      toast.success("Scholarship created!");
    }
    navigate("/admin/scholarships");
  };

  const update = (field: string, value: string) => setForm((prev) => ({ ...prev, [field]: value }));

  return (
    <DashboardLayout>
      <div className="max-w-2xl">
        <h1 className="font-display text-2xl font-bold mb-6">{isEditing ? "Edit" : "Add"} Scholarship</h1>
        <Card>
          <CardContent className="p-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2 sm:col-span-2">
                  <Label>Title *</Label>
                  <Input value={form.title} onChange={(e) => update("title", e.target.value)} placeholder="Scholarship name" />
                </div>
                <div className="space-y-2">
                  <Label>Provider *</Label>
                  <Input value={form.provider} onChange={(e) => update("provider", e.target.value)} placeholder="Organization name" />
                </div>
                <div className="space-y-2">
                  <Label>Amount ($) *</Label>
                  <Input type="number" value={form.amount} onChange={(e) => update("amount", e.target.value)} placeholder="10000" />
                </div>
                <div className="space-y-2">
                  <Label>Deadline *</Label>
                  <Input type="date" value={form.deadline} onChange={(e) => update("deadline", e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Category</Label>
                  <Select value={form.category} onValueChange={(v) => update("category", v)}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {categories.filter((c) => c !== "All").map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Status</Label>
                  <Select value={form.status} onValueChange={(v) => update("status", v)}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="open">Open</SelectItem>
                      <SelectItem value="closing-soon">Closing Soon</SelectItem>
                      <SelectItem value="closed">Closed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Aid Type</Label>
                  <Select value={form.aidType} onValueChange={(v) => update("aidType", v)}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="scholarship">Scholarship</SelectItem>
                      <SelectItem value="grant">Grant</SelectItem>
                      <SelectItem value="fellowship">Fellowship</SelectItem>
                      <SelectItem value="loan">Loan</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label>Eligibility</Label>
                <Input value={form.eligibility} onChange={(e) => update("eligibility", e.target.value)} placeholder="Who can apply?" />
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea value={form.description} onChange={(e) => update("description", e.target.value)} rows={3} placeholder="Describe the scholarship..." />
              </div>
              <div className="space-y-2">
                <Label>Requirements (comma-separated)</Label>
                <Input value={form.requirements} onChange={(e) => update("requirements", e.target.value)} placeholder="3.5 GPA, Full-time, US Citizen" />
              </div>
              <div className="flex gap-3">
                <Button type="submit">{isEditing ? "Update" : "Create"} Scholarship</Button>
                <Button type="button" variant="outline" onClick={() => navigate("/admin/scholarships")}>Cancel</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default ScholarshipForm;
