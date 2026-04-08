import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { User, Upload, FileText } from "lucide-react";

const StudentProfile = () => {
  const { user } = useAuth();
  const [name, setName] = useState(user?.name || "");
  const [email] = useState(user?.email || "");
  const [phone, setPhone] = useState("");
  const [bio, setBio] = useState("");
  const [gpa, setGpa] = useState("");
  const [major, setMajor] = useState("");
  const [documents, setDocuments] = useState<string[]>(["transcript.pdf", "recommendation.pdf"]);

  const handleSave = () => {
    toast.success("Profile updated successfully!");
  };

  const handleUpload = () => {
    const name = `document_${Date.now()}.pdf`;
    setDocuments((prev) => [...prev, name]);
    toast.success("Document uploaded successfully!");
  };

  return (
    <DashboardLayout>
      <div className="max-w-2xl space-y-6">
        <div>
          <h1 className="font-display text-2xl font-bold">My Profile</h1>
          <p className="text-muted-foreground">Manage your account and documents</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-display">
              <User className="h-5 w-5" /> Personal Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Full Name</Label>
                <Input value={name} onChange={(e) => setName(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label>Email</Label>
                <Input value={email} disabled />
              </div>
              <div className="space-y-2">
                <Label>Phone</Label>
                <Input placeholder="(555) 000-0000" value={phone} onChange={(e) => setPhone(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label>GPA</Label>
                <Input placeholder="3.8" value={gpa} onChange={(e) => setGpa(e.target.value)} />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label>Major / Field of Study</Label>
                <Input placeholder="Computer Science" value={major} onChange={(e) => setMajor(e.target.value)} />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Bio</Label>
              <Textarea placeholder="Tell us about yourself..." value={bio} onChange={(e) => setBio(e.target.value)} rows={3} />
            </div>
            <Button onClick={handleSave}>Save Changes</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-display">
              <FileText className="h-5 w-5" /> Documents
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              {documents.map((doc, i) => (
                <div key={i} className="flex items-center justify-between rounded-lg border p-3">
                  <div className="flex items-center gap-2">
                    <FileText className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{doc}</span>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => setDocuments((prev) => prev.filter((_, idx) => idx !== i))}>
                    Remove
                  </Button>
                </div>
              ))}
            </div>
            <Button variant="outline" onClick={handleUpload}>
              <Upload className="mr-2 h-4 w-4" /> Upload Document
            </Button>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default StudentProfile;
