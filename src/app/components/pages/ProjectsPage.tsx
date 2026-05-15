import {
  FolderKanban,
  Plus,
  Clock,
  CheckCircle2,
  AlertCircle,
  Users
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Progress } from "../ui/progress";
import { projects, employees } from "../../../lib/data";

const projectStats = [
  {
    title: "Total Projects",
    value: "12",
    icon: FolderKanban,
    color: "from-purple-500 to-pink-600"
  },
  {
    title: "In Progress",
    value: "8",
    icon: Clock,
    color: "from-blue-500 to-cyan-600"
  },
  {
    title: "Completed",
    value: "24",
    icon: CheckCircle2,
    color: "from-emerald-500 to-teal-600"
  },
  {
    title: "At Risk",
    value: "2",
    icon: AlertCircle,
    color: "from-rose-500 to-orange-600"
  }
];

const allProjects = [
  ...projects,
  {
    id: "PRJ004",
    name: "API Performance Optimization",
    status: "Completed",
    progress: 100,
    team: ["David Brown", "Sarah Johnson"],
    deadline: "2026-05-10",
    priority: "High"
  },
  {
    id: "PRJ005",
    name: "Documentation Update",
    status: "In Progress",
    progress: 60,
    team: ["Emily Davis"],
    deadline: "2026-05-25",
    priority: "Low"
  }
];

export function ProjectsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Projects & Tasks</h1>
          <p className="text-muted-foreground mt-1">Manage team projects and track progress</p>
        </div>
        <Button className="bg-gradient-to-r from-primary to-accent hover:opacity-90">
          <Plus className="w-4 h-4 mr-2" />
          New Project
        </Button>
      </div>

      {/* Project Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {projectStats.map((stat, index) => {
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
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Project Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {allProjects.map((project) => {
          const priorityColors = {
            High: "bg-rose-500",
            Medium: "bg-amber-500",
            Low: "bg-emerald-500"
          };

          const statusColors = {
            "In Progress": "bg-blue-500",
            "Completed": "bg-emerald-500",
            "Planning": "bg-purple-500"
          };

          return (
            <Card key={project.id} className="border-2 hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg">{project.name}</CardTitle>
                    <CardDescription className="mt-1">{project.id}</CardDescription>
                  </div>
                  <Badge className={priorityColors[project.priority as keyof typeof priorityColors]}>
                    {project.priority}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-2">
                  <Badge
                    variant="outline"
                    className={statusColors[project.status as keyof typeof statusColors] + " text-white border-0"}
                  >
                    {project.status}
                  </Badge>
                  <span className="text-sm text-muted-foreground">
                    Due {new Date(project.deadline).toLocaleDateString()}
                  </span>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="font-medium">{project.progress}%</span>
                  </div>
                  <Progress value={project.progress} className="h-2" />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Users className="w-4 h-4" />
                    <span>Team Members</span>
                  </div>
                  <div className="flex -space-x-2">
                    {project.team.map((memberName, idx) => {
                      const member = employees.find(e => e.name === memberName);
                      return (
                        <Avatar key={idx} className="border-2 border-background w-8 h-8">
                          <AvatarImage src={member?.avatar} />
                          <AvatarFallback>{memberName.charAt(0)}</AvatarFallback>
                        </Avatar>
                      );
                    })}
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <Button variant="outline" className="flex-1">
                    View Details
                  </Button>
                  <Button className="flex-1 bg-gradient-to-r from-primary to-accent">
                    Manage
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Timeline */}
      <Card className="border-2">
        <CardHeader>
          <CardTitle>Project Timeline</CardTitle>
          <CardDescription>Upcoming milestones and deadlines</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {allProjects
            .filter(p => p.status === "In Progress")
            .sort((a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime())
            .map((project) => (
              <div
                key={project.id}
                className="flex items-center gap-4 p-4 rounded-xl border-2 hover:shadow-md transition-shadow"
              >
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex flex-col items-center justify-center text-white">
                    <div className="text-lg font-bold">
                      {new Date(project.deadline).getDate()}
                    </div>
                    <div className="text-xs">
                      {new Date(project.deadline).toLocaleString('default', { month: 'short' })}
                    </div>
                  </div>
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold">{project.name}</h4>
                  <div className="flex items-center gap-2 mt-1">
                    <Progress value={project.progress} className="h-2 flex-1" />
                    <span className="text-sm font-medium">{project.progress}%</span>
                  </div>
                </div>
                <Badge className={
                  project.priority === "High" ? "bg-rose-500" :
                  project.priority === "Medium" ? "bg-amber-500" : "bg-emerald-500"
                }>
                  {project.priority}
                </Badge>
              </div>
            ))}
        </CardContent>
      </Card>
    </div>
  );
}
