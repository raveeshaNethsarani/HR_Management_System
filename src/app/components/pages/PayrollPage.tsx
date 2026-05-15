import {
  Wallet,
  Download,
  TrendingUp,
  DollarSign,
  Users,
  Calendar
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from "recharts";
import { payrollData, employees } from "../../../lib/data";

const payrollStats = [
  {
    title: "Total Monthly Payroll",
    value: "$950,000",
    change: "+8.2%",
    icon: DollarSign,
    color: "from-emerald-500 to-teal-600"
  },
  {
    title: "Average Salary",
    value: "$3,831",
    change: "+3.5%",
    icon: Wallet,
    color: "from-blue-500 to-cyan-600"
  },
  {
    title: "Total Employees",
    value: "248",
    change: "+12",
    icon: Users,
    color: "from-purple-500 to-pink-600"
  },
  {
    title: "Next Payout",
    value: "May 30",
    change: "16 days",
    icon: Calendar,
    color: "from-amber-500 to-orange-600"
  }
];

const bonusData = [
  { category: "Performance Bonus", amount: 125000 },
  { category: "Quarterly Bonus", amount: 85000 },
  { category: "Retention Bonus", amount: 45000 },
  { category: "Referral Bonus", amount: 15000 }
];

export function PayrollPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Payroll Management</h1>
          <p className="text-muted-foreground mt-1">Manage salaries, bonuses, and deductions</p>
        </div>
        <Button className="bg-gradient-to-r from-primary to-accent hover:opacity-90">
          <Download className="w-4 h-4 mr-2" />
          Process Payroll
        </Button>
      </div>

      {/* Payroll Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {payrollStats.map((stat, index) => {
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
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="flex items-center gap-2 mt-2">
                  <Badge className="bg-emerald-500">
                    <TrendingUp className="w-3 h-3 mr-1" />
                    {stat.change}
                  </Badge>
                  <span className="text-xs text-muted-foreground">vs last month</span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-2">
          <CardHeader>
            <CardTitle>Payroll Trends</CardTitle>
            <CardDescription>Monthly payroll expenses over time</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={payrollData}>
                <defs>
                  <linearGradient id="colorPayroll" x1="0" y1="0" x2="0" y2="1">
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
                  formatter={(value: any) => `$${value.toLocaleString()}`}
                />
                <Area
                  type="monotone"
                  dataKey="amount"
                  stroke="#7C3AED"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorPayroll)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-2">
          <CardHeader>
            <CardTitle>Bonus Distribution</CardTitle>
            <CardDescription>Breakdown of bonus categories</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={bonusData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#E9D5FF" />
                <XAxis type="number" stroke="#6B7280" />
                <YAxis dataKey="category" type="category" stroke="#6B7280" width={150} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #E9D5FF',
                    borderRadius: '12px'
                  }}
                  formatter={(value: any) => `$${value.toLocaleString()}`}
                />
                <Bar dataKey="amount" fill="#A855F7" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Payroll Summary Table */}
      <Card className="border-2">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>May 2026 Payroll</CardTitle>
              <CardDescription>Detailed payroll breakdown by employee</CardDescription>
            </div>
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export CSV
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead>Employee</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Base Salary</TableHead>
                <TableHead>Bonus</TableHead>
                <TableHead>Deductions</TableHead>
                <TableHead>Net Pay</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {employees.slice(0, 8).map((employee) => {
                const bonus = Math.floor(Math.random() * 5000);
                const deductions = Math.floor(employee.salary * 0.15);
                const netPay = employee.salary + bonus - deductions;

                return (
                  <TableRow key={employee.id} className="hover:bg-muted/50">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarImage src={employee.avatar} />
                          <AvatarFallback>{employee.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{employee.name}</p>
                          <p className="text-xs text-muted-foreground">{employee.id}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>{employee.department}</TableCell>
                    <TableCell className="font-medium">
                      ${employee.salary.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-emerald-600">
                      +${bonus.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-rose-600">
                      -${deductions.toLocaleString()}
                    </TableCell>
                    <TableCell className="font-bold">
                      ${netPay.toLocaleString()}
                    </TableCell>
                    <TableCell>
                      <Badge className="bg-emerald-500 hover:bg-emerald-600">
                        Processed
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm">
                        <Download className="w-4 h-4 mr-2" />
                        Payslip
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-2">
          <CardHeader>
            <CardTitle>Tax Deductions</CardTitle>
            <CardDescription>Total tax withheld</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-rose-600">$142,500</div>
            <p className="text-sm text-muted-foreground mt-2">15% of gross payroll</p>
          </CardContent>
        </Card>

        <Card className="border-2">
          <CardHeader>
            <CardTitle>Benefits Contribution</CardTitle>
            <CardDescription>Health, dental, 401k</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-600">$95,000</div>
            <p className="text-sm text-muted-foreground mt-2">10% of gross payroll</p>
          </CardContent>
        </Card>

        <Card className="border-2">
          <CardHeader>
            <CardTitle>Total Bonuses</CardTitle>
            <CardDescription>Performance & retention</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-emerald-600">$270,000</div>
            <p className="text-sm text-muted-foreground mt-2">28% of base salaries</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
