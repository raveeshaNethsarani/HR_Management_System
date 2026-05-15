import { useState } from "react";
import {
  UserPlus,
  Briefcase,
  Send,
  Calendar,
  MapPin
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Progress } from "../ui/progress";
import { candidates } from "../../../lib/data";

const stages = [
  { name: "Applied", count: 24, color: "bg-slate-500" },
  { name: "Reviewing", count: 12, color: "bg-blue-500" },
  { name: "Interview", count: 8, color: "bg-purple-500" },
  { name: "Selected", count: 4, color: "bg-emerald-500" },
  { name: "Rejected", count: 16, color: "bg-rose-500" }
];

const openPositions = [
  {
    title: "Senior React Developer",
    department: "Engineering",
    location: "Remote",
    type: "Full-time",
    applicants: 45,
    posted: "2 weeks ago"
  },
  {
    title: "Product Designer",
    department: "Design",
    location: "San Francisco, CA",
    type: "Full-time",
    applicants: 32,
    posted: "1 week ago"
  },
  {
    title: "DevOps Engineer",
    department: "Engineering",
    location: "New York, NY",
    type: "Full-time",
    applicants: 28,
    posted: "3 weeks ago"
  },
  {
    title: "Marketing Manager",
    department: "Marketing",
    location: "Remote",
    type: "Full-time",
    applicants: 19,
    posted: "1 week ago"
  }
];

export function RecruitmentPage() {
  const [selectedStage, setSelectedStage] = useState("Applied");

  const filteredCandidates = candidates.filter(c => c.stage === selectedStage);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Recruitment</h1>
          <p className="text-muted-foreground mt-1">Manage job postings and candidates</p>
        </div>
        <Button className="bg-gradient-to-r from-primary to-accent hover:opacity-90">
          <Briefcase className="w-4 h-4 mr-2" />
          Post New Job
        </Button>
      </div>

      {/* Pipeline Overview */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {stages.map((stage, index) => (
          <Card
            key={index}
            className={`border-2 cursor-pointer transition-all hover:shadow-lg ${
              selectedStage === stage.name ? 'ring-2 ring-primary shadow-lg' : ''
            }`}
            onClick={() => setSelectedStage(stage.name)}
          >
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stage.name}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-end justify-between">
                <div className="text-3xl font-bold">{stage.count}</div>
                <div className={`w-3 h-3 rounded-full ${stage.color}`}></div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Kanban Board */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {stages.map((stage) => {
          const stageCandidates = candidates.filter(c => c.stage === stage.name);

          return (
            <Card key={stage.name} className="border-2">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">{stage.name}</CardTitle>
                  <Badge className={stage.color}>{stageCandidates.length}</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {stageCandidates.map((candidate) => (
                  <Card
                    key={candidate.id}
                    className="p-4 hover:shadow-md transition-all cursor-pointer border-2"
                  >
                    <div className="flex items-start gap-3">
                      <Avatar className="w-10 h-10">
                        <AvatarImage src={candidate.avatar} />
                        <AvatarFallback>{candidate.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-sm truncate">{candidate.name}</h4>
                        <p className="text-xs text-muted-foreground truncate">
                          {candidate.position}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          Applied {new Date(candidate.appliedDate).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </Card>
                ))}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Open Positions */}
      <Card className="border-2">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Open Positions</CardTitle>
              <CardDescription>Currently hiring for {openPositions.length} roles</CardDescription>
            </div>
            <Button variant="outline">
              View All
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {openPositions.map((position, index) => (
            <Card key={index} className="border-2 hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold">{position.title}</h3>
                    <div className="flex flex-wrap gap-2 mt-2">
                      <Badge variant="outline" className="gap-1">
                        <Briefcase className="w-3 h-3" />
                        {position.department}
                      </Badge>
                      <Badge variant="outline" className="gap-1">
                        <MapPin className="w-3 h-3" />
                        {position.location}
                      </Badge>
                      <Badge variant="outline">{position.type}</Badge>
                    </div>
                    <div className="mt-4 space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Applications</span>
                        <span className="font-medium">{position.applicants} candidates</span>
                      </div>
                      <Progress value={(position.applicants / 50) * 100} />
                    </div>
                  </div>
                  <div className="flex flex-col gap-2 ml-4">
                    <Button size="sm" className="bg-gradient-to-r from-primary to-accent">
                      <Send className="w-4 h-4 mr-2" />
                      Share
                    </Button>
                    <Button size="sm" variant="outline">
                      <Calendar className="w-4 h-4 mr-2" />
                      Schedule
                    </Button>
                  </div>
                </div>
                <div className="mt-4 text-xs text-muted-foreground">
                  Posted {position.posted}
                </div>
              </CardContent>
            </Card>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
