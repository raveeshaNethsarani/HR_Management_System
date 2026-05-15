import {
  Users,
  UserCheck,
  UserX,
  Wallet,
  Briefcase,
  UserPlus,
  TrendingUp,
  TrendingDown,
  ArrowUpRight
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { WelcomeBanner } from "../WelcomeBanner";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";
import { attendanceData, hiringData, departments, payrollData } from "../../../lib/data";

const stats = [
  {
    title: "Total Employees",
    value: "248",
    change: "+12%",
    trend: "up",
    icon: Users,
    gradient: "from-violet-500 to-purple-600"
  },
  {
    title: "Active Employees",
    value: "235",
    change: "+5%",
    trend: "up",
    icon: UserCheck,
    gradient: "from-purple-500 to-pink-600"
  },
  {
    title: "Employees On Leave",
    value: "13",
    change: "-2%",
    trend: "down",
    icon: UserX,
    gradient: "from-pink-500 to-rose-600"
  },
  {
    title: "Monthly Payroll",
    value: "$950K",
    change: "+8%",
    trend: "up",
    icon: Wallet,
    gradient: "from-blue-500 to-cyan-600"
  },
  {
    title: "Open Positions",
    value: "18",
    change: "+3",
    trend: "up",
    icon: Briefcase,
    gradient: "from-emerald-500 to-teal-600"
  },
  {
    title: "New Hires",
    value: "14",
    change: "+6",
    trend: "up",
    icon: UserPlus,
    gradient: "from-amber-500 to-orange-600"
  }
];

const COLORS = ['#7C3AED', '#A855F7', '#C084FC', '#E9D5FF', '#4C1D95'];

export function DashboardPage() {
  return (
    <div className="space-y-6">
      <WelcomeBanner />

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          const TrendIcon = stat.trend === "up" ? TrendingUp : TrendingDown;

          return (
            <Card
              key={index}
              className="relative overflow-hidden border-2 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1"
            >
              <div
                className="absolute top-0 right-0 w-32 h-32 opacity-10"
                style={{
                  background: `linear-gradient(135deg, ${stat.gradient.split(' ')[0].replace('from-', '')} 0%, ${stat.gradient.split(' ')[1].replace('to-', '')} 100%)`
                }}
              />
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <div className={`p-2 rounded-xl bg-gradient-to-br ${stat.gradient}`}>
                  <Icon className="w-4 h-4 text-white" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{stat.value}</div>
                <div className="flex items-center gap-2 mt-2">
                  <Badge
                    variant={stat.trend === "up" ? "default" : "secondary"}
                    className={stat.trend === "up" ? "bg-emerald-500" : "bg-rose-500"}
                  >
                    <TrendIcon className="w-3 h-3 mr-1" />
                    {stat.change}
                  </Badge>
                  <span className="text-xs text-muted-foreground">vs last month</span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Attendance Analytics */}
        <Card className="border-2 hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle>Attendance Analytics</CardTitle>
            <CardDescription>Weekly attendance overview</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={attendanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E9D5FF" />
                <XAxis dataKey="date" stroke="#6B7280" />
                <YAxis stroke="#6B7280" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #E9D5FF',
                    borderRadius: '12px'
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="present"
                  stroke="#7C3AED"
                  strokeWidth={3}
                  dot={{ fill: '#7C3AED', r: 4 }}
                  activeDot={{ r: 6 }}
                />
                <Line
                  type="monotone"
                  dataKey="remote"
                  stroke="#A855F7"
                  strokeWidth={3}
                  dot={{ fill: '#A855F7', r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Hiring Statistics */}
        <Card className="border-2 hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle>Hiring Statistics</CardTitle>
            <CardDescription>Monthly recruitment metrics</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={hiringData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E9D5FF" />
                <XAxis dataKey="month" stroke="#6B7280" />
                <YAxis stroke="#6B7280" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #E9D5FF',
                    borderRadius: '12px'
                  }}
                />
                <Legend />
                <Bar
                  dataKey="applications"
                  fill="#A855F7"
                  radius={[8, 8, 0, 0]}
                />
                <Bar
                  dataKey="hired"
                  fill="#7C3AED"
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Department Distribution */}
        <Card className="border-2 hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle>Department Distribution</CardTitle>
            <CardDescription>Employees by department</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={departments}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="count"
                >
                  {departments.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Payroll Analytics */}
        <Card className="border-2 hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle>Payroll Analytics</CardTitle>
            <CardDescription>Monthly payroll trends</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={payrollData}>
                <defs>
                  <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#7C3AED" stopOpacity={0.1}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E9D5FF" />
                <XAxis dataKey="month" stroke="#6B7280" />
                <YAxis stroke="#6B7280" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #E9D5FF',
                    borderRadius: '12px'
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="amount"
                  stroke="#7C3AED"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorAmount)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-2">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest updates from your team</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { name: "Sarah Johnson", action: "submitted leave request", time: "2 hours ago", type: "leave" },
              { name: "Michael Chen", action: "completed project milestone", time: "4 hours ago", type: "project" },
              { name: "Emily Davis", action: "clocked in", time: "5 hours ago", type: "attendance" },
              { name: "New candidate", action: "applied for Senior Developer", time: "6 hours ago", type: "recruitment" }
            ].map((activity, index) => (
              <div key={index} className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-semibold text-sm">
                  {activity.name.charAt(0)}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">
                    <span className="text-foreground">{activity.name}</span>{" "}
                    <span className="text-muted-foreground">{activity.action}</span>
                  </p>
                  <p className="text-xs text-muted-foreground">{activity.time}</p>
                </div>
                <Badge variant="outline" className="capitalize">{activity.type}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border-2">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Frequently used actions</CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-4">
            <Button variant="outline" className="h-24 flex-col gap-2 hover:bg-primary hover:text-white transition-all">
              <UserPlus className="w-6 h-6" />
              Add Employee
            </Button>
            <Button variant="outline" className="h-24 flex-col gap-2 hover:bg-primary hover:text-white transition-all">
              <Briefcase className="w-6 h-6" />
              Post Job
            </Button>
            <Button variant="outline" className="h-24 flex-col gap-2 hover:bg-primary hover:text-white transition-all">
              <Wallet className="w-6 h-6" />
              Process Payroll
            </Button>
            <Button variant="outline" className="h-24 flex-col gap-2 hover:bg-primary hover:text-white transition-all">
              <UserCheck className="w-6 h-6" />
              Mark Attendance
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
