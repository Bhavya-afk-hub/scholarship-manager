import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { DataProvider } from "@/contexts/DataContext";

import Index from "./pages/Index";
import Login from "./pages/Login";
import Register from "./pages/Register";
import NotFound from "./pages/NotFound";

// Student pages
import StudentDashboard from "./pages/student/StudentDashboard";
import StudentScholarships from "./pages/student/StudentScholarships";
import ScholarshipDetails from "./pages/student/ScholarshipDetails";
import StudentApplications from "./pages/student/StudentApplications";
import StudentFinancialAid from "./pages/student/StudentFinancialAid";
import StudentNotifications from "./pages/student/StudentNotifications";
import StudentProfile from "./pages/student/StudentProfile";

// Admin pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminScholarships from "./pages/admin/AdminScholarships";
import ScholarshipForm from "./pages/admin/ScholarshipForm";
import AdminApplications from "./pages/admin/AdminApplications";
import AdminFinancialAid from "./pages/admin/AdminFinancialAid";
import AdminNotifications from "./pages/admin/AdminNotifications";
import AdminAnalytics from "./pages/admin/AdminAnalytics";

const queryClient = new QueryClient();

const ProtectedRoute = ({ children, role }: { children: React.ReactNode; role?: "admin" | "student" }) => {
  const { isAuthenticated, user } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (role && user?.role !== role) return <Navigate to={user?.role === "admin" ? "/admin/dashboard" : "/student/dashboard"} replace />;
  return <>{children}</>;
};

const AppRoutes = () => (
  <Routes>
    {/* Public */}
    <Route path="/" element={<Index />} />
    <Route path="/login" element={<Login />} />
    <Route path="/register" element={<Register />} />

    {/* Student routes */}
    <Route path="/student/dashboard" element={<ProtectedRoute role="student"><StudentDashboard /></ProtectedRoute>} />
    <Route path="/student/scholarships" element={<ProtectedRoute role="student"><StudentScholarships /></ProtectedRoute>} />
    <Route path="/student/scholarships/:id" element={<ProtectedRoute role="student"><ScholarshipDetails /></ProtectedRoute>} />
    <Route path="/student/applications" element={<ProtectedRoute role="student"><StudentApplications /></ProtectedRoute>} />
    <Route path="/student/financial-aid" element={<ProtectedRoute role="student"><StudentFinancialAid /></ProtectedRoute>} />
    <Route path="/student/notifications" element={<ProtectedRoute role="student"><StudentNotifications /></ProtectedRoute>} />
    <Route path="/student/profile" element={<ProtectedRoute role="student"><StudentProfile /></ProtectedRoute>} />

    {/* Admin routes */}
    <Route path="/admin/dashboard" element={<ProtectedRoute role="admin"><AdminDashboard /></ProtectedRoute>} />
    <Route path="/admin/scholarships" element={<ProtectedRoute role="admin"><AdminScholarships /></ProtectedRoute>} />
    <Route path="/admin/scholarships/new" element={<ProtectedRoute role="admin"><ScholarshipForm /></ProtectedRoute>} />
    <Route path="/admin/scholarships/edit/:id" element={<ProtectedRoute role="admin"><ScholarshipForm /></ProtectedRoute>} />
    <Route path="/admin/scholarships/:id" element={<ProtectedRoute role="admin"><ScholarshipDetails /></ProtectedRoute>} />
    <Route path="/admin/applications" element={<ProtectedRoute role="admin"><AdminApplications /></ProtectedRoute>} />
    <Route path="/admin/financial-aid" element={<ProtectedRoute role="admin"><AdminFinancialAid /></ProtectedRoute>} />
    <Route path="/admin/notifications" element={<ProtectedRoute role="admin"><AdminNotifications /></ProtectedRoute>} />
    <Route path="/admin/analytics" element={<ProtectedRoute role="admin"><AdminAnalytics /></ProtectedRoute>} />

    <Route path="*" element={<NotFound />} />
  </Routes>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <DataProvider>
            <AppRoutes />
          </DataProvider>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
