export interface Scholarship {
  id: string;
  title: string;
  provider: string;
  amount: number;
  deadline: string;
  category: string;
  eligibility: string;
  description: string;
  requirements: string[];
  status: "open" | "closing-soon" | "closed";
  createdAt: string;
  aidType: "scholarship" | "grant" | "fellowship" | "loan";
}

export interface Application {
  id: string;
  scholarshipId: string;
  scholarshipTitle: string;
  provider: string;
  amount: number;
  appliedDate: string;
  status: "applied" | "under-review" | "approved" | "rejected";
  deadline: string;
  studentId: string;
  studentName: string;
  studentEmail: string;
  documents: string[];
  notes?: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: "deadline" | "status" | "info" | "alert";
  date: string;
  read: boolean;
  userId?: string;
}

export interface FinancialAid {
  id: string;
  title: string;
  type: "federal" | "state" | "institutional" | "private";
  amount: number;
  description: string;
  eligibility: string;
  deadline: string;
  status: "available" | "closed";
}

export const categories = ["All", "STEM", "Leadership", "Arts", "Community Service", "Need-Based", "Merit-Based", "Athletic"];

export const defaultScholarships: Scholarship[] = [
  {
    id: "s1",
    title: "STEM Excellence Award",
    provider: "National Science Foundation",
    amount: 15000,
    deadline: "2026-06-15",
    category: "STEM",
    eligibility: "Undergraduate students with 3.5+ GPA in STEM fields",
    description: "Supporting outstanding students pursuing degrees in science, technology, engineering, and mathematics. This award recognizes academic excellence and research potential.",
    requirements: ["3.5+ GPA", "STEM major", "Full-time enrollment", "US Citizen"],
    status: "open",
    createdAt: "2026-01-15",
    aidType: "scholarship",
  },
  {
    id: "s2",
    title: "Future Leaders Scholarship",
    provider: "Global Education Fund",
    amount: 10000,
    deadline: "2026-05-01",
    category: "Leadership",
    eligibility: "Students demonstrating exceptional leadership qualities",
    description: "Empowering the next generation of leaders through educational financial support. Candidates must demonstrate community involvement and leadership experience.",
    requirements: ["Leadership experience", "Community involvement", "Essay submission", "2 recommendation letters"],
    status: "closing-soon",
    createdAt: "2026-01-10",
    aidType: "scholarship",
  },
  {
    id: "s3",
    title: "Creative Arts Grant",
    provider: "Arts Council of America",
    amount: 8000,
    deadline: "2026-07-30",
    category: "Arts",
    eligibility: "Students majoring in visual arts, music, or performing arts",
    description: "Nurturing creative talent by providing financial support for arts education. Open to all undergraduate art students.",
    requirements: ["Arts major", "Portfolio submission", "Full-time student"],
    status: "open",
    createdAt: "2026-02-01",
    aidType: "grant",
  },
  {
    id: "s4",
    title: "Community Service Scholarship",
    provider: "United Way Foundation",
    amount: 5000,
    deadline: "2026-05-20",
    category: "Community Service",
    eligibility: "Students with 200+ hours of verified community service",
    description: "Rewarding students who have made meaningful contributions to their communities through volunteer work.",
    requirements: ["200+ service hours", "Verification letter", "Personal statement"],
    status: "open",
    createdAt: "2026-02-10",
    aidType: "scholarship",
  },
  {
    id: "s5",
    title: "First-Generation College Grant",
    provider: "Education Equity Alliance",
    amount: 12000,
    deadline: "2026-08-15",
    category: "Need-Based",
    eligibility: "First-generation college students from low-income families",
    description: "Breaking barriers for students who are the first in their families to attend college.",
    requirements: ["First-generation status", "Financial need documentation", "Essay"],
    status: "open",
    createdAt: "2026-01-20",
    aidType: "grant",
  },
  {
    id: "s6",
    title: "Women in Tech Scholarship",
    provider: "TechForward Initiative",
    amount: 20000,
    deadline: "2026-04-30",
    category: "STEM",
    eligibility: "Female students pursuing degrees in technology or computer science",
    description: "Promoting gender diversity in technology through educational funding and mentorship.",
    requirements: ["Female identifying", "CS/Tech major", "3.0+ GPA", "Sophomore or above"],
    status: "closing-soon",
    createdAt: "2026-01-05",
    aidType: "scholarship",
  },
  {
    id: "s7",
    title: "Academic Merit Fellowship",
    provider: "National Honor Society",
    amount: 25000,
    deadline: "2026-09-01",
    category: "Merit-Based",
    eligibility: "Students with 3.8+ GPA and exceptional academic records",
    description: "Recognizing the highest levels of academic achievement with generous fellowship support.",
    requirements: ["3.8+ GPA", "Top 5% of class", "Research experience", "Faculty recommendation"],
    status: "open",
    createdAt: "2026-03-01",
    aidType: "fellowship",
  },
  {
    id: "s8",
    title: "Athletic Excellence Scholarship",
    provider: "National Collegiate Athletic Association",
    amount: 18000,
    deadline: "2026-06-30",
    category: "Athletic",
    eligibility: "Student athletes with demonstrated athletic and academic achievement",
    description: "Supporting student-athletes who excel both on the field and in the classroom.",
    requirements: ["Varsity athlete", "3.0+ GPA", "Coach recommendation", "Athletic records"],
    status: "open",
    createdAt: "2026-02-15",
    aidType: "scholarship",
  },
];

export const defaultApplications: Application[] = [
  {
    id: "a1",
    scholarshipId: "s1",
    scholarshipTitle: "STEM Excellence Award",
    provider: "National Science Foundation",
    amount: 15000,
    appliedDate: "2026-03-10",
    status: "under-review",
    deadline: "2026-06-15",
    studentId: "student-1",
    studentName: "Jane Smith",
    studentEmail: "student@scholartrack.com",
    documents: ["transcript.pdf", "recommendation.pdf"],
  },
  {
    id: "a2",
    scholarshipId: "s4",
    scholarshipTitle: "Community Service Scholarship",
    provider: "United Way Foundation",
    amount: 5000,
    appliedDate: "2026-03-05",
    status: "approved",
    deadline: "2026-05-20",
    studentId: "student-1",
    studentName: "Jane Smith",
    studentEmail: "student@scholartrack.com",
    documents: ["service_hours.pdf"],
  },
  {
    id: "a3",
    scholarshipId: "s6",
    scholarshipTitle: "Women in Tech Scholarship",
    provider: "TechForward Initiative",
    amount: 20000,
    appliedDate: "2026-03-20",
    status: "applied",
    deadline: "2026-04-30",
    studentId: "student-1",
    studentName: "Jane Smith",
    studentEmail: "student@scholartrack.com",
    documents: ["resume.pdf", "essay.pdf"],
  },
];

export const defaultNotifications: Notification[] = [
  {
    id: "n1",
    title: "Deadline Approaching",
    message: "Women in Tech Scholarship deadline is in 22 days",
    type: "deadline",
    date: "2026-04-08",
    read: false,
    userId: "student-1",
  },
  {
    id: "n2",
    title: "Application Approved!",
    message: "Your Community Service Scholarship application has been approved!",
    type: "status",
    date: "2026-04-05",
    read: false,
    userId: "student-1",
  },
  {
    id: "n3",
    title: "New Scholarship Added",
    message: "Academic Merit Fellowship (up to $25,000) is now available",
    type: "info",
    date: "2026-03-01",
    read: true,
  },
  {
    id: "n4",
    title: "Application Under Review",
    message: "Your STEM Excellence Award application is now being reviewed",
    type: "status",
    date: "2026-03-15",
    read: true,
    userId: "student-1",
  },
];

export const defaultFinancialAid: FinancialAid[] = [
  {
    id: "f1",
    title: "Federal Pell Grant",
    type: "federal",
    amount: 7395,
    description: "Need-based grant for undergraduate students who display exceptional financial need.",
    eligibility: "US citizens with demonstrated financial need (EFC below threshold)",
    deadline: "2026-06-30",
    status: "available",
  },
  {
    id: "f2",
    title: "State Education Grant",
    type: "state",
    amount: 5000,
    description: "State-funded grant for residents pursuing higher education within the state.",
    eligibility: "State residents enrolled in accredited institutions",
    deadline: "2026-05-15",
    status: "available",
  },
  {
    id: "f3",
    title: "University Need-Based Aid",
    type: "institutional",
    amount: 10000,
    description: "Institutional aid package for students demonstrating financial need.",
    eligibility: "Currently enrolled students with completed FAFSA",
    deadline: "2026-04-01",
    status: "closed",
  },
  {
    id: "f4",
    title: "Private Education Loan",
    type: "private",
    amount: 15000,
    description: "Low-interest education loan with flexible repayment options.",
    eligibility: "Enrolled students with good credit or co-signer",
    deadline: "2026-12-31",
    status: "available",
  },
];
