import { useState, useMemo } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { useData } from "@/contexts/DataContext";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import ScholarshipCard from "@/components/ScholarshipCard";
import { categories } from "@/lib/data";
import { toast } from "sonner";

const StudentScholarships = () => {
  const { scholarships, applyForScholarship, hasApplied } = useData();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("deadline");

  const filtered = useMemo(() => {
    let result = scholarships.filter((s) => {
      const matchSearch = s.title.toLowerCase().includes(search.toLowerCase()) || s.provider.toLowerCase().includes(search.toLowerCase());
      const matchCat = category === "All" || s.category === category;
      return matchSearch && matchCat;
    });
    result.sort((a, b) => {
      if (sortBy === "deadline") return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
      if (sortBy === "amount-high") return b.amount - a.amount;
      if (sortBy === "amount-low") return a.amount - b.amount;
      return 0;
    });
    return result;
  }, [scholarships, search, category, sortBy]);

  const handleApply = (id: string) => {
    const success = applyForScholarship(id);
    if (success) toast.success("Application submitted!");
    else toast.error("Already applied or unable to apply");
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-2xl font-bold">Browse Scholarships</h1>
          <p className="text-muted-foreground">Find the perfect scholarship for your educational journey</p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search scholarships..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
          </div>
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger className="w-full sm:w-[180px]"><SelectValue placeholder="Category" /></SelectTrigger>
            <SelectContent>
              {categories.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-full sm:w-[180px]"><SelectValue placeholder="Sort by" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="deadline">Deadline (Soonest)</SelectItem>
              <SelectItem value="amount-high">Amount (High to Low)</SelectItem>
              <SelectItem value="amount-low">Amount (Low to High)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <p className="text-sm text-muted-foreground">{filtered.length} scholarship{filtered.length !== 1 ? "s" : ""} found</p>

        {filtered.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((s) => (
              <ScholarshipCard key={s.id} scholarship={s} onApply={handleApply} applied={hasApplied(s.id)} />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center text-muted-foreground">
            <p>No scholarships match your search.</p>
            <Button variant="ghost" className="mt-4" onClick={() => { setSearch(""); setCategory("All"); }}>Clear Filters</Button>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default StudentScholarships;
