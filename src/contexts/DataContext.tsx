import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import {
  Scholarship,
  Application,
  Notification,
  FinancialAid,
  defaultScholarships,
  defaultApplications,
  defaultNotifications,
  defaultFinancialAid,
} from "@/lib/data";
import { useAuth } from "./AuthContext";

interface DataContextType {
  // Scholarships
  scholarships: Scholarship[];
  addScholarship: (s: Omit<Scholarship, "id" | "createdAt">) => void;
  updateScholarship: (id: string, s: Partial<Scholarship>) => void;
  deleteScholarship: (id: string) => void;
  getScholarship: (id: string) => Scholarship | undefined;

  // Applications
  applications: Application[];
  applyForScholarship: (scholarshipId: string) => boolean;
  updateApplicationStatus: (id: string, status: Application["status"]) => void;
  getMyApplications: () => Application[];
  hasApplied: (scholarshipId: string) => boolean;

  // Notifications
  notifications: Notification[];
  markNotificationRead: (id: string) => void;
  markAllRead: () => void;
  unreadCount: number;

  // Financial Aid
  financialAid: FinancialAid[];
  addFinancialAid: (f: Omit<FinancialAid, "id">) => void;
  updateFinancialAid: (id: string, f: Partial<FinancialAid>) => void;
  deleteFinancialAid: (id: string) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

export const DataProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useAuth();

  const [scholarships, setScholarships] = useState<Scholarship[]>(() =>
    loadFromStorage("st_scholarships", defaultScholarships)
  );
  const [applications, setApplications] = useState<Application[]>(() =>
    loadFromStorage("st_applications", defaultApplications)
  );
  const [notifications, setNotifications] = useState<Notification[]>(() =>
    loadFromStorage("st_notifications", defaultNotifications)
  );
  const [financialAid, setFinancialAid] = useState<FinancialAid[]>(() =>
    loadFromStorage("st_financial_aid", defaultFinancialAid)
  );

  useEffect(() => { localStorage.setItem("st_scholarships", JSON.stringify(scholarships)); }, [scholarships]);
  useEffect(() => { localStorage.setItem("st_applications", JSON.stringify(applications)); }, [applications]);
  useEffect(() => { localStorage.setItem("st_notifications", JSON.stringify(notifications)); }, [notifications]);
  useEffect(() => { localStorage.setItem("st_financial_aid", JSON.stringify(financialAid)); }, [financialAid]);

  // Scholarships
  const addScholarship = (s: Omit<Scholarship, "id" | "createdAt">) => {
    const newS: Scholarship = { ...s, id: `s-${Date.now()}`, createdAt: new Date().toISOString().split("T")[0] };
    setScholarships((prev) => [newS, ...prev]);
  };

  const updateScholarship = (id: string, updates: Partial<Scholarship>) => {
    setScholarships((prev) => prev.map((s) => (s.id === id ? { ...s, ...updates } : s)));
  };

  const deleteScholarship = (id: string) => {
    setScholarships((prev) => prev.filter((s) => s.id !== id));
  };

  const getScholarship = (id: string) => scholarships.find((s) => s.id === id);

  // Applications
  const applyForScholarship = (scholarshipId: string): boolean => {
    if (!user || user.role !== "student") return false;
    if (applications.some((a) => a.scholarshipId === scholarshipId && a.studentId === user.id)) return false;
    const scholarship = scholarships.find((s) => s.id === scholarshipId);
    if (!scholarship) return false;

    const newApp: Application = {
      id: `a-${Date.now()}`,
      scholarshipId,
      scholarshipTitle: scholarship.title,
      provider: scholarship.provider,
      amount: scholarship.amount,
      appliedDate: new Date().toISOString().split("T")[0],
      status: "applied",
      deadline: scholarship.deadline,
      studentId: user.id,
      studentName: user.name,
      studentEmail: user.email,
      documents: [],
    };
    setApplications((prev) => [newApp, ...prev]);

    // Add notification
    const newNotif: Notification = {
      id: `n-${Date.now()}`,
      title: "Application Submitted",
      message: `You applied for ${scholarship.title}`,
      type: "status",
      date: new Date().toISOString().split("T")[0],
      read: false,
      userId: user.id,
    };
    setNotifications((prev) => [newNotif, ...prev]);
    return true;
  };

  const updateApplicationStatus = (id: string, status: Application["status"]) => {
    setApplications((prev) =>
      prev.map((a) => {
        if (a.id !== id) return a;
        // Add notification for student
        const notif: Notification = {
          id: `n-${Date.now()}-${Math.random()}`,
          title: `Application ${status.charAt(0).toUpperCase() + status.slice(1).replace("-", " ")}`,
          message: `Your ${a.scholarshipTitle} application status changed to ${status}`,
          type: "status",
          date: new Date().toISOString().split("T")[0],
          read: false,
          userId: a.studentId,
        };
        setNotifications((prev) => [notif, ...prev]);
        return { ...a, status };
      })
    );
  };

  const hasApplied = (scholarshipId: string) => {
    if (!user) return false;
    return applications.some((a) => a.scholarshipId === scholarshipId && a.studentId === user.id);
  };

  const getMyApplications = () => {
    if (!user) return [];
    if (user.role === "admin") return applications;
    return applications.filter((a) => a.studentId === user.id);
  };

  // Notifications
  const myNotifications = notifications.filter((n) => !n.userId || n.userId === user?.id);
  const unreadCount = myNotifications.filter((n) => !n.read).length;

  const markNotificationRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllRead = () => {
    setNotifications((prev) =>
      prev.map((n) => (!n.userId || n.userId === user?.id ? { ...n, read: true } : n))
    );
  };

  // Financial Aid
  const addFinancialAid = (f: Omit<FinancialAid, "id">) => {
    setFinancialAid((prev) => [{ ...f, id: `f-${Date.now()}` }, ...prev]);
  };

  const updateFinancialAid = (id: string, updates: Partial<FinancialAid>) => {
    setFinancialAid((prev) => prev.map((f) => (f.id === id ? { ...f, ...updates } : f)));
  };

  const deleteFinancialAid = (id: string) => {
    setFinancialAid((prev) => prev.filter((f) => f.id !== id));
  };

  return (
    <DataContext.Provider
      value={{
        scholarships,
        addScholarship,
        updateScholarship,
        deleteScholarship,
        getScholarship,
        applications,
        applyForScholarship,
        updateApplicationStatus,
        getMyApplications,
        hasApplied,
        notifications: myNotifications,
        markNotificationRead,
        markAllRead,
        unreadCount,
        financialAid,
        addFinancialAid,
        updateFinancialAid,
        deleteFinancialAid,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error("useData must be used within DataProvider");
  return ctx;
};
