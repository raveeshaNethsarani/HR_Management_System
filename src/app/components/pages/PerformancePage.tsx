import {
  TrendingUp,
  Target,
  Award,
  Star,
  BarChart3
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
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
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from "recharts";
import { employees } from "../../../lib/data";

const performanceMetrics = [
  {
    title: "Average Performance",
    value: "4.2",
    max: "5.0",
    icon: Star,
    color: "from-amber-500 to-orange-600"
  },
  {
    title: "Goals Achieved",
    value: "87%",
    change: "+12%",
    icon: Target,
    color: "from-emerald-500 to-teal-600"
  },
  {
    title: "Top Performers",
    value: "42",
    percentage: "17%",
    icon: Award,
    color: "from-purple-500 to-pink-600"
  },
  {
    title: "Performance Reviews",
    value: "156",
    status: "Completed",
    icon: BarChart3,
    color: "from-blue-500 to-cyan-600"
  }
];

const skillsData = [
  { skill: 'Technical', score: 85 },
  { skill: 'Communication', score: 78 },
  { skill: 'Leadership', score: 72 },
  { skill: 'Problem Solving', score: 88 },
  { skill: 'Teamwork', score: 82 },
  { skill: 'Innovation', score: 75 }
];

const departmentPerformance = [
  { department: 'Engineering', score: 4.5, reviews: 45 },
  { department: 'Product', score: 4.3, reviews: 12 },
  { department: 'Design', score: 4.6, reviews: 8 },
  { department: 'Marketing', score: 4.1, reviews: 15 },
  { department: 'Sales', score: 4.4, reviews: 20 },
  { department: 'HR', score: 4.2, reviews: 5 }
];

export function PerformancePage() {
  const topPerformers = employees
    .slice(0, 5)
    .map(emp => ({
      ...emp,
      rating: (4.0 + Math.random()).toFixed(1),
      goalsAchieved: Math.floor(80 + Math.random() * 20)
    }));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Performance Management</h1>
          <p className="text-muted-foreground mt-1">Track and evaluate employee performance</p>
        </div>
        <Button className="bg-gradient-to-r from-primary to-accent hover:opacity-90">
          <Target className="w-4 h-4 mr-2" />
          Create Review
        </Button>
      </div>

      {/* Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {performanceMetrics.map((metric, index) => {
          const Icon = metric.icon;

          return (
            <Card key={index} className="border-2 hover:shadow-lg transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {metric.title}
                </CardTitle>
                <div className={`p-2 rounded-xl bg-gradient-to-br ${metric.color}`}>
                  <Icon className="w-4 h-4 text-white" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{metric.value}</div>
                {'max' in metric && (
                  <p className="text-sm text-muted-foreground mt-1">out of {metric.max}</p>
                )}
                {'change' in metric && (
                  <Badge className="mt-2 bg-emerald-500">{metric.change}</Badge>
                )}
                {'percentage' in metric && (
                  <p className="text-sm text-muted-foreground mt-1">{metric.percentage} of workforce</p>
                )}
                {'status' in metric && (
                  <p className="text-sm text-muted-foreground mt-1">{metric.status}</p>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-2">
          <CardHeader>
            <CardTitle>Skills Assessment</CardTitle>
            <CardDescription>Average team competency by skill area</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={350}>
              <RadarChart data={skillsData}>
                <PolarGrid stroke="#E9D5FF" />
                <PolarAngleAxis dataKey="skill" stroke="#6B7280" />
                <PolarRadiusAxis angle={90} domain={[0, 100]} stroke="#6B7280" />
                <Radar
                  name="Score"
                  dataKey="score"
                  stroke="#7C3AED"
                  fill="#7C3AED"
                  fillOpacity={0.6}
                  strokeWidth={2}
                />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-2">
          <CardHeader>
            <CardTitle>Department Performance</CardTitle>
            <CardDescription>Average ratings by department</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={departmentPerformance}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E9D5FF" />
                <XAxis dataKey="department" stroke="#6B7280" />
                <YAxis domain={[0, 5]} stroke="#6B7280" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #E9D5FF',
                    borderRadius: '12px'
                  }}
                />
                <Legend />
                <Bar dataKey="score" fill="#7C3AED" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Top Performers */}
      <Card className="border-2">
        <CardHeader>
          <CardTitle>Top Performers</CardTitle>
          <CardDescription>Highest rated employees this quarter</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead>Employee</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Rating</TableHead>
                <TableHead>Goals Achieved</TableHead>
                <TableHead>Performance</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {topPerformers.map((employee) => (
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
                  <TableCell>{employee.role}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
                      <span className="font-bold">{employee.rating}</span>
                      <span className="text-muted-foreground">/5.0</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium">{employee.goalsAchieved}%</span>
                      </div>
                      <Progress value={employee.goalsAchieved} className="h-2" />
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className="bg-emerald-500 hover:bg-emerald-600">
                      Excellent
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Recent Reviews */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-2">
          <CardHeader>
            <CardTitle>Recent Feedback</CardTitle>
            <CardDescription>Latest performance reviews</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {employees.slice(0, 4).map((emp) => (
              <div key={emp.id} className="flex items-start gap-4 p-4 rounded-xl border-2">
                <Avatar>
                  <AvatarImage src={emp.avatar} />
                  <AvatarFallback>{emp.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold">{emp.name}</h4>
                    <Badge variant="outline">Q2 2026</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    Excellent performance this quarter. Demonstrated strong leadership and delivered all projects on time.
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="flex">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className="w-4 h-4 fill-amber-500 text-amber-500"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border-2">
          <CardHeader>
            <CardTitle>Goal Tracking</CardTitle>
            <CardDescription>Team objectives progress</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { goal: "Launch Mobile App", progress: 85, deadline: "Jun 30" },
              { goal: "Improve Customer Satisfaction", progress: 92, deadline: "May 31" },
              { goal: "Reduce Support Tickets", progress: 67, deadline: "Jul 15" },
              { goal: "Increase Team Productivity", progress: 78, deadline: "Jun 15" }
            ].map((goal, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium">{goal.goal}</h4>
                  <Badge variant="outline">{goal.deadline}</Badge>
                </div>
                <Progress value={goal.progress} className="h-2" />
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">{goal.progress}% complete</span>
                  <span className={goal.progress >= 80 ? "text-emerald-600" : "text-amber-600"}>
                    {goal.progress >= 80 ? "On track" : "Needs attention"}
                  </span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
