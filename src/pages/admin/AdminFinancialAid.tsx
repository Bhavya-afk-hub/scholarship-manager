import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { useData } from "@/contexts/DataContext";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PlusCircle, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";
import type { FinancialAid } from "@/lib/data";

const AdminFinancialAid = () => {
  const { financialAid, addFinancialAid, updateFinancialAid, deleteFinancialAid } = useData();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState({
    title: "", type: "federal" as FinancialAid["type"], amount: "", description: "", eligibility: "", deadline: "", status: "available" as FinancialAid["status"],
  });

  const resetForm = () => {
    setForm({ title: "", type: "federal", amount: "", description: "", eligibility: "", deadline: "", status: "available" });
    setEditId(null);
  };

  const openAdd = () => { resetForm(); setDialogOpen(true); };

  const openEdit = (aid: FinancialAid) => {
    setForm({ title: aid.title, type: aid.type, amount: aid.amount.toString(), description: aid.description, eligibility: aid.eligibility, deadline: aid.deadline, status: aid.status });
    setEditId(aid.id);
    setDialogOpen(true);
  };

  const handleSubmit = () => {
    if (!form.title || !form.amount) { toast.error("Fill required fields"); return; }
    const data = { ...form, amount: parseFloat(form.amount) };
    if (editId) {
      updateFinancialAid(editId, data);
      toast.success("Updated!");
    } else {
      addFinancialAid(data);
      toast.success("Added!");
    }
    setDialogOpen(false);
    resetForm();
  };

  const handleDelete = (id: string) => {
    deleteFinancialAid(id);
    toast.success("Deleted!");
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-2xl font-bold">Financial Aid Management</h1>
            <p className="text-muted-foreground">{financialAid.length} aid programs</p>
          </div>
          <Button onClick={openAdd}><PlusCircle className="mr-2 h-4 w-4" />Add Aid Program</Button>
        </div>

        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Deadline</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {financialAid.map((aid) => (
                    <TableRow key={aid.id}>
                      <TableCell className="font-medium">{aid.title}</TableCell>
                      <TableCell><Badge variant="secondary" className="capitalize">{aid.type}</Badge></TableCell>
                      <TableCell className="font-semibold">${aid.amount.toLocaleString()}</TableCell>
                      <TableCell className="text-muted-foreground">{new Date(aid.deadline).toLocaleDateString()}</TableCell>
                      <TableCell><Badge variant={aid.status === "available" ? "success" : "destructive"}>{aid.status}</Badge></TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          <Button variant="ghost" size="icon" onClick={() => openEdit(aid)}><Pencil className="h-4 w-4" /></Button>
                          <Button variant="ghost" size="icon" onClick={() => handleDelete(aid.id)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editId ? "Edit" : "Add"} Financial Aid</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Title *</Label>
                <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Type</Label>
                  <Select value={form.type} onValueChange={(v) => setForm({ ...form, type: v as FinancialAid["type"] })}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="federal">Federal</SelectItem>
                      <SelectItem value="state">State</SelectItem>
                      <SelectItem value="institutional">Institutional</SelectItem>
                      <SelectItem value="private">Private</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Amount *</Label>
                  <Input type="number" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Deadline</Label>
                  <Input type="date" value={form.deadline} onChange={(e) => setForm({ ...form, deadline: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <Label>Status</Label>
                  <Select value={form.status} onValueChange={(v) => setForm({ ...form, status: v as FinancialAid["status"] })}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="available">Available</SelectItem>
                      <SelectItem value="closed">Closed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label>Eligibility</Label>
                <Input value={form.eligibility} onChange={(e) => setForm({ ...form, eligibility: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={3} />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
              <Button onClick={handleSubmit}>{editId ? "Update" : "Create"}</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
};

export default AdminFinancialAid;
