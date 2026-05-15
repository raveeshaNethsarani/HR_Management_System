import {
  FileText,
  Download,
  Calendar,
  Filter,
  TrendingUp,
  Users,
  DollarSign,
  Clock
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";

const reportCategories = [
  {
    title: "Employee Reports",
    description: "Workforce analytics and insights",
    icon: Users,
    color: "from-purple-500 to-pink-600",
    reports: [
      { name: "Headcount Report", lastGenerated: "May 10, 2026" },
      { name: "Turnover Analysis", lastGenerated: "May 8, 2026" },
      { name: "Demographics Report", lastGenerated: "May 5, 2026" },
      { name: "New Hire Report", lastGenerated: "May 12, 2026" }
    ]
  },
  {
    title: "Attendance Reports",
    description: "Time tracking and attendance data",
    icon: Clock,
    color: "from-blue-500 to-cyan-600",
    reports: [
      { name: "Monthly Attendance", lastGenerated: "May 13, 2026" },
      { name: "Late Arrivals Report", lastGenerated: "May 11, 2026" },
      { name: "Remote Work Analysis", lastGenerated: "May 9, 2026" },
      { name: "Overtime Report", lastGenerated: "May 7, 2026" }
    ]
  },
  {
    title: "Payroll Reports",
    description: "Compensation and benefits analysis",
    icon: DollarSign,
    color: "from-emerald-500 to-teal-600",
    reports: [
      { name: "Monthly Payroll Summary", lastGenerated: "May 14, 2026" },
      { name: "Salary Distribution", lastGenerated: "May 10, 2026" },
      { name: "Bonus Analysis", lastGenerated: "May 6, 2026" },
      { name: "Benefits Report", lastGenerated: "May 3, 2026" }
    ]
  },
  {
    title: "Performance Reports",
    description: "Employee performance metrics",
    icon: TrendingUp,
    color: "from-amber-500 to-orange-600",
    reports: [
      { name: "Quarterly Performance", lastGenerated: "May 12, 2026" },
      { name: "Goals Achievement", lastGenerated: "May 8, 2026" },
      { name: "Skills Assessment", lastGenerated: "May 4, 2026" },
      { name: "Training Completion", lastGenerated: "May 2, 2026" }
    ]
  }
];

const quickStats = [
  {
    title: "Reports Generated",
    value: "127",
    period: "This month",
    icon: FileText,
    color: "from-violet-500 to-purple-600"
  },
  {
    title: "Scheduled Reports",
    value: "18",
    period: "Active schedules",
    icon: Calendar,
    color: "from-blue-500 to-cyan-600"
  },
  {
    title: "Downloads",
    value: "342",
    period: "Last 30 days",
    icon: Download,
    color: "from-emerald-500 to-teal-600"
  },
  {
    title: "Custom Reports",
    value: "12",
    period: "Created",
    icon: Filter,
    color: "from-amber-500 to-orange-600"
  }
];

export function ReportsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Reports & Analytics</h1>
          <p className="text-muted-foreground mt-1">Generate and manage HR reports</p>
        </div>
        <Button className="bg-gradient-to-r from-primary to-accent hover:opacity-90">
          <FileText className="w-4 h-4 mr-2" />
          Create Custom Report
        </Button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {quickStats.map((stat, index) => {
          const Icon = stat.icon;

          return (
            <Card key={index} className="border-2 hover:shadow-lg transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <div className={`p-2 rounded-xl bg-gradient-to-br ${stat.color}`}>
                  <Icon className="w-4 h-4 text-white" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground mt-1">{stat.period}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Quick Generate */}
      <Card className="border-2">
        <CardHeader>
          <CardTitle>Quick Generate</CardTitle>
          <CardDescription>Generate a report with predefined parameters</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4">
            <Select>
              <SelectTrigger className="md:w-[250px]">
                <SelectValue placeholder="Select report type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="headcount">Headcount Report</SelectItem>
                <SelectItem value="attendance">Attendance Report</SelectItem>
                <SelectItem value="payroll">Payroll Summary</SelectItem>
                <SelectItem value="performance">Performance Report</SelectItem>
              </SelectContent>
            </Select>

            <Select>
              <SelectTrigger className="md:w-[200px]">
                <SelectValue placeholder="Time period" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="week">Last Week</SelectItem>
                <SelectItem value="month">Last Month</SelectItem>
                <SelectItem value="quarter">Last Quarter</SelectItem>
                <SelectItem value="year">Last Year</SelectItem>
              </SelectContent>
            </Select>

            <Select>
              <SelectTrigger className="md:w-[150px]">
                <SelectValue placeholder="Format" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pdf">PDF</SelectItem>
                <SelectItem value="excel">Excel</SelectItem>
                <SelectItem value="csv">CSV</SelectItem>
              </SelectContent>
            </Select>

            <Button className="bg-gradient-to-r from-primary to-accent">
              <Download className="w-4 h-4 mr-2" />
              Generate
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Report Categories */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {reportCategories.map((category, index) => {
          const Icon = category.icon;

          return (
            <Card key={index} className="border-2 hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <div className={`p-2 rounded-lg bg-gradient-to-br ${category.color}`}>
                        <Icon className="w-4 h-4 text-white" />
                      </div>
                      {category.title}
                    </CardTitle>
                    <CardDescription className="mt-2">{category.description}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {category.reports.map((report, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-3 rounded-lg border-2 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center gap-3">
                      <FileText className="w-4 h-4 text-muted-foreground" />
                      <div>
                        <p className="font-medium text-sm">{report.name}</p>
                        <p className="text-xs text-muted-foreground">
                          Last generated: {report.lastGenerated}
                        </p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">
                      <Download className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Recent Reports */}
      <Card className="border-2">
        <CardHeader>
          <CardTitle>Recent Reports</CardTitle>
          <CardDescription>Your latest generated reports</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {[
            { name: "May 2026 Payroll Summary", date: "May 14, 2026", size: "2.4 MB", format: "PDF" },
            { name: "Q2 Performance Review", date: "May 12, 2026", size: "1.8 MB", format: "Excel" },
            { name: "Weekly Attendance Report", date: "May 10, 2026", size: "890 KB", format: "CSV" },
            { name: "New Hire Analytics", date: "May 8, 2026", size: "1.2 MB", format: "PDF" },
            { name: "Turnover Analysis Report", date: "May 6, 2026", size: "3.1 MB", format: "Excel" }
          ].map((report, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-4 rounded-xl border-2 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                  <FileText className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold">{report.name}</h4>
                  <p className="text-sm text-muted-foreground">
                    {report.date} · {report.size}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="outline">{report.format}</Badge>
                <Button variant="outline" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
