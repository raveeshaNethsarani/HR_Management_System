import { useState } from "react";
import { DashboardLayout } from "./components/DashboardLayout";
import { DashboardPage } from "./components/pages/DashboardPage";
import { EmployeesPage } from "./components/pages/EmployeesPage";
import { DepartmentsPage } from "./components/pages/DepartmentsPage";
import { AttendancePage } from "./components/pages/AttendancePage";
import { LeavePage } from "./components/pages/LeavePage";
import { PayrollPage } from "./components/pages/PayrollPage";
import { RecruitmentPage } from "./components/pages/RecruitmentPage";
import { PerformancePage } from "./components/pages/PerformancePage";
import { ProjectsPage } from "./components/pages/ProjectsPage";
import { ReportsPage } from "./components/pages/ReportsPage";
import { SettingsPage } from "./components/pages/SettingsPage";

export default function App() {
  const [currentPage, setCurrentPage] = useState("dashboard");

  const renderPage = () => {
    switch (currentPage) {
      case "dashboard":
        return <DashboardPage />;
      case "employees":
        return <EmployeesPage />;
      case "departments":
        return <DepartmentsPage />;
      case "attendance":
        return <AttendancePage />;
      case "leave":
        return <LeavePage />;
      case "payroll":
        return <PayrollPage />;
      case "recruitment":
        return <RecruitmentPage />;
      case "performance":
        return <PerformancePage />;
      case "projects":
        return <ProjectsPage />;
      case "reports":
        return <ReportsPage />;
      case "settings":
        return <SettingsPage />;
      default:
        return <DashboardPage />;
    }
  };

  return (
    <DashboardLayout currentPage={currentPage} onPageChange={setCurrentPage}>
      {renderPage()}
    </DashboardLayout>
  );
}