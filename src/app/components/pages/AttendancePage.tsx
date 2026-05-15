import {
  CalendarCheck,
  Clock,
  Users,
  Home,
  ArrowUpRight,
  TrendingUp,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "../ui/avatar";
import { Progress } from "../ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { attendanceData, employees } from "../../../lib/data";

const attendanceStats = [
  {
    title: "Present Today",
    value: "235",
    total: "248",
    percentage: 95,
    icon: Users,
    color: "from-emerald-500 to-teal-600",
  },
  {
    title: "On Time",
    value: "220",
    total: "235",
    percentage: 94,
    icon: Clock,
    color: "from-blue-500 to-cyan-600",
  },
  {
    title: "Work From Home",
    value: "32",
    total: "248",
    percentage: 13,
    icon: Home,
    color: "from-purple-500 to-pink-600",
  },
  {
    title: "Late Arrivals",
    value: "15",
    total: "235",
    percentage: 6,
    icon: TrendingUp,
    color: "from-amber-500 to-orange-600",
  },
];

const todayAttendance = employees.slice(0, 6).map((emp) => ({
  ...emp,
  checkIn: "09:15 AM",
  checkOut: emp.name === "Sarah Johnson" ? "06:30 PM" : "-",
  workHours:
    emp.name === "Sarah Johnson" ? "9h 15m" : "In Progress",
  status: emp.status === "Active" ? "Present" : "Absent",
}));

export function AttendancePage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">
            Attendance Management
          </h1>
          <p className="text-muted-foreground mt-1">
            Track and manage employee attendance
          </p>
        </div>
        <Button className="bg-gradient-to-r from-primary to-accent hover:opacity-90">
          <ArrowUpRight className="w-4 h-4 mr-2" />
          Mark Attendance
        </Button>
      </div>

      {/* Attendance Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {attendanceStats.map((stat, index) => {
          const Icon = stat.icon;

          return (
            <Card
              key={index}
              className="border-2 hover:shadow-lg transition-shadow"
            >
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <div
                  className={`p-2 rounded-xl bg-gradient-to-br ${stat.color}`}
                >
                  <Icon className="w-4 h-4 text-white" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {stat.value}{" "}
                  <span className="text-lg text-muted-foreground">
                    / {stat.total}
                  </span>
                </div>
                <Progress
                  value={stat.percentage}
                  className="mt-3"
                />
                <p className="text-xs text-muted-foreground mt-2">
                  {stat.percentage}% of total
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-2">
          <CardHeader>
            <CardTitle>Weekly Attendance Overview</CardTitle>
            <CardDescription>
              Present vs Remote employees
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={attendanceData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#E9D5FF"
                />
                <XAxis dataKey="date" stroke="#6B7280" />
                <YAxis stroke="#6B7280" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#fff",
                    border: "1px solid #E9D5FF",
                    borderRadius: "12px",
                  }}
                />
                <Legend />
                <Bar
                  dataKey="present"
                  fill="#7C3AED"
                  radius={[8, 8, 0, 0]}
                />
                <Bar
                  dataKey="remote"
                  fill="#A855F7"
                  radius={[8, 8, 0, 0]}
                />
                <Bar
                  dataKey="absent"
                  fill="#E9D5FF"
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-2">
          <CardHeader>
            <CardTitle>Monthly Attendance Summary</CardTitle>
            <CardDescription>May 2026</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200">
                <p className="text-sm text-emerald-700">
                  Average Attendance
                </p>
                <p className="text-2xl font-bold text-emerald-900">
                  94.5%
                </p>
              </div>
              <div className="p-4 rounded-xl bg-purple-50 border border-purple-200">
                <p className="text-sm text-purple-700">
                  Total Work Days
                </p>
                <p className="text-2xl font-bold text-purple-900">
                  22
                </p>
              </div>
              <div className="p-4 rounded-xl bg-blue-50 border border-blue-200">
                <p className="text-sm text-blue-700">
                  Remote Work Days
                </p>
                <p className="text-2xl font-bold text-blue-900">
                  156
                </p>
              </div>
              <div className="p-4 rounded-xl bg-amber-50 border border-amber-200">
                <p className="text-sm text-amber-700">
                  Late Arrivals
                </p>
                <p className="text-2xl font-bold text-amber-900">
                  45
                </p>
              </div>
            </div>
            <div className="pt-4">
              <Button className="w-full" variant="outline">
                View Detailed Report
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Today's Attendance */}
      <Card className="border-2">
        <CardHeader>
          <CardTitle>Today's Attendance</CardTitle>
          <CardDescription>
            Real-time attendance tracking for May 14, 2026
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead>Employee</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Check In</TableHead>
                <TableHead>Check Out</TableHead>
                <TableHead>Work Hours</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {todayAttendance.map((employee) => (
                <TableRow
                  key={employee.id}
                  className="hover:bg-muted/50"
                >
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src={employee.avatar} />
                        <AvatarFallback>
                          {employee.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">
                          {employee.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {employee.id}
                        </p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{employee.department}</TableCell>
                  <TableCell className="font-medium">
                    {employee.checkIn}
                  </TableCell>
                  <TableCell className="font-medium">
                    {employee.checkOut}
                  </TableCell>
                  <TableCell>{employee.workHours}</TableCell>
                  <TableCell>
                    <Badge variant="outline">
                      {Math.random() > 0.5
                        ? "Office"
                        : "Remote"}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge className="bg-emerald-500 hover:bg-emerald-600">
                      Present
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}