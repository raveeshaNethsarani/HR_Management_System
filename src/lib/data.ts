// Mock Data for HRMS Dashboard

export const employees = [
  {
    id: "EMP001",
    name: "Sarah Johnson",
    email: "sarah.johnson@company.com",
    department: "Engineering",
    role: "Senior Software Engineer",
    employmentType: "Full-time",
    status: "Active",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    joinDate: "2022-03-15",
    salary: 125000
  },
  {
    id: "EMP002",
    name: "Michael Chen",
    email: "michael.chen@company.com",
    department: "Product",
    role: "Product Manager",
    employmentType: "Full-time",
    status: "Active",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael",
    joinDate: "2021-07-20",
    salary: 135000
  },
  {
    id: "EMP003",
    name: "Emily Davis",
    email: "emily.davis@company.com",
    department: "Design",
    role: "UX Designer",
    employmentType: "Full-time",
    status: "Active",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emily",
    joinDate: "2023-01-10",
    salary: 105000
  },
  {
    id: "EMP004",
    name: "James Wilson",
    email: "james.wilson@company.com",
    department: "Engineering",
    role: "Frontend Developer",
    employmentType: "Contract",
    status: "Active",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=James",
    joinDate: "2023-06-01",
    salary: 95000
  },
  {
    id: "EMP005",
    name: "Olivia Martinez",
    email: "olivia.martinez@company.com",
    department: "Marketing",
    role: "Marketing Manager",
    employmentType: "Full-time",
    status: "On Leave",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Olivia",
    joinDate: "2022-09-12",
    salary: 110000
  },
  {
    id: "EMP006",
    name: "David Brown",
    email: "david.brown@company.com",
    department: "Engineering",
    role: "DevOps Engineer",
    employmentType: "Full-time",
    status: "Active",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=David",
    joinDate: "2021-11-30",
    salary: 115000
  },
  {
    id: "EMP007",
    name: "Sophia Taylor",
    email: "sophia.taylor@company.com",
    department: "HR",
    role: "HR Manager",
    employmentType: "Full-time",
    status: "Active",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sophia",
    joinDate: "2020-04-18",
    salary: 100000
  },
  {
    id: "EMP008",
    name: "Daniel Anderson",
    email: "daniel.anderson@company.com",
    department: "Sales",
    role: "Sales Executive",
    employmentType: "Full-time",
    status: "Active",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Daniel",
    joinDate: "2023-02-28",
    salary: 90000
  }
];

export const departments = [
  { name: "Engineering", count: 45, budget: 5250000 },
  { name: "Product", count: 12, budget: 1620000 },
  { name: "Design", count: 8, budget: 840000 },
  { name: "Marketing", count: 15, budget: 1650000 },
  { name: "Sales", count: 20, budget: 1800000 },
  { name: "HR", count: 5, budget: 500000 }
];

export const attendanceData = [
  { date: "Mon", present: 95, absent: 5, remote: 35 },
  { date: "Tue", present: 98, absent: 2, remote: 30 },
  { date: "Wed", present: 92, absent: 8, remote: 40 },
  { date: "Thu", present: 97, absent: 3, remote: 32 },
  { date: "Fri", present: 90, absent: 10, remote: 45 }
];

export const hiringData = [
  { month: "Jan", hired: 8, applications: 120 },
  { month: "Feb", hired: 12, applications: 145 },
  { month: "Mar", hired: 10, applications: 135 },
  { month: "Apr", hired: 15, applications: 180 },
  { month: "May", hired: 18, applications: 200 },
  { month: "Jun", hired: 14, applications: 165 }
];

export const leaveRequests = [
  {
    id: "LR001",
    employeeName: "Sarah Johnson",
    type: "Vacation",
    startDate: "2026-05-20",
    endDate: "2026-05-24",
    days: 5,
    status: "Pending",
    reason: "Family vacation"
  },
  {
    id: "LR002",
    employeeName: "Michael Chen",
    type: "Sick Leave",
    startDate: "2026-05-16",
    endDate: "2026-05-17",
    days: 2,
    status: "Approved",
    reason: "Medical appointment"
  },
  {
    id: "LR003",
    employeeName: "Emily Davis",
    type: "Personal",
    startDate: "2026-05-22",
    endDate: "2026-05-22",
    days: 1,
    status: "Approved",
    reason: "Personal matters"
  },
  {
    id: "LR004",
    employeeName: "James Wilson",
    type: "Vacation",
    startDate: "2026-06-01",
    endDate: "2026-06-10",
    days: 10,
    status: "Pending",
    reason: "Summer vacation"
  }
];

export const candidates = [
  {
    id: "CND001",
    name: "Alex Thompson",
    position: "Senior React Developer",
    stage: "Applied",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
    appliedDate: "2026-05-10",
    email: "alex.thompson@email.com"
  },
  {
    id: "CND002",
    name: "Jessica Lee",
    position: "Product Designer",
    stage: "Reviewing",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jessica",
    appliedDate: "2026-05-08",
    email: "jessica.lee@email.com"
  },
  {
    id: "CND003",
    name: "Ryan Kumar",
    position: "DevOps Engineer",
    stage: "Interview",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ryan",
    appliedDate: "2026-05-05",
    email: "ryan.kumar@email.com"
  },
  {
    id: "CND004",
    name: "Maria Garcia",
    position: "Marketing Manager",
    stage: "Selected",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Maria",
    appliedDate: "2026-04-28",
    email: "maria.garcia@email.com"
  }
];

export const projects = [
  {
    id: "PRJ001",
    name: "Customer Portal Redesign",
    status: "In Progress",
    progress: 75,
    team: ["Sarah Johnson", "Emily Davis", "James Wilson"],
    deadline: "2026-06-30",
    priority: "High"
  },
  {
    id: "PRJ002",
    name: "Mobile App Development",
    status: "In Progress",
    progress: 45,
    team: ["Michael Chen", "David Brown"],
    deadline: "2026-08-15",
    priority: "Medium"
  },
  {
    id: "PRJ003",
    name: "AI Chatbot Integration",
    status: "Planning",
    progress: 15,
    team: ["Sarah Johnson", "Daniel Anderson"],
    deadline: "2026-09-30",
    priority: "Low"
  }
];

export const payrollData = [
  { month: "Jan", amount: 850000 },
  { month: "Feb", amount: 870000 },
  { month: "Mar", amount: 920000 },
  { month: "Apr", amount: 895000 },
  { month: "May", amount: 950000 },
  { month: "Jun", amount: 980000 }
];
