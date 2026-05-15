import { useState } from "react";
import {
  CalendarClock,
  Plus,
  Check,
  X,
  Clock,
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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Progress } from "../ui/progress";
import { leaveRequests, employees } from "../../../lib/data";

const leaveBalance = [
  { type: "Vacation", used: 8, total: 20, color: "bg-violet-500" },
  { type: "Sick Leave", used: 3, total: 10, color: "bg-blue-500" },
  { type: "Personal", used: 2, total: 5, color: "bg-emerald-500" },
  { type: "Maternity/Paternity", used: 0, total: 60, color: "bg-pink-500" }
];

export function LeavePage() {
  const [requestDialogOpen, setRequestDialogOpen] = useState(false);
  const [approvalDialogOpen, setApprovalDialogOpen] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState<any>(null);

  const handleApprove = (request: any) => {
    setSelectedRequest(request);
    setApprovalDialogOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Leave Management</h1>
          <p className="text-muted-foreground mt-1">Manage leave requests and balances</p>
        </div>
        <Button
          onClick={() => setRequestDialogOpen(true)}
          className="bg-gradient-to-r from-primary to-accent hover:opacity-90"
        >
          <Plus className="w-4 h-4 mr-2" />
          Request Leave
        </Button>
      </div>

      {/* Leave Balance */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {leaveBalance.map((leave, index) => (
          <Card key={index} className="border-2 hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {leave.type}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-end justify-between">
                  <div>
                    <div className="text-3xl font-bold">{leave.total - leave.used}</div>
                    <p className="text-xs text-muted-foreground">days available</p>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-semibold text-muted-foreground">{leave.used}</div>
                    <p className="text-xs text-muted-foreground">used</p>
                  </div>
                </div>
                <Progress
                  value={(leave.used / leave.total) * 100}
                  className="h-2"
                />
                <p className="text-xs text-muted-foreground">
                  {leave.used} / {leave.total} days used
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Pending Approvals */}
      <Card className="border-2">
        <CardHeader>
          <CardTitle>Pending Approvals</CardTitle>
          <CardDescription>Leave requests awaiting your approval</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead>Employee</TableHead>
                <TableHead>Leave Type</TableHead>
                <TableHead>Start Date</TableHead>
                <TableHead>End Date</TableHead>
                <TableHead>Days</TableHead>
                <TableHead>Reason</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {leaveRequests.map((request) => {
                const employee = employees.find(e => e.name === request.employeeName);

                return (
                  <TableRow key={request.id} className="hover:bg-muted/50">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarImage src={employee?.avatar} />
                          <AvatarFallback>{request.employeeName.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <span className="font-medium">{request.employeeName}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{request.type}</Badge>
                    </TableCell>
                    <TableCell>{request.startDate}</TableCell>
                    <TableCell>{request.endDate}</TableCell>
                    <TableCell className="font-medium">{request.days} days</TableCell>
                    <TableCell className="max-w-xs truncate text-muted-foreground">
                      {request.reason}
                    </TableCell>
                    <TableCell>
                      <Badge
                        className={
                          request.status === "Approved"
                            ? "bg-emerald-500 hover:bg-emerald-600"
                            : request.status === "Pending"
                            ? "bg-amber-500 hover:bg-amber-600"
                            : "bg-rose-500 hover:bg-rose-600"
                        }
                      >
                        {request.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      {request.status === "Pending" && (
                        <div className="flex gap-2 justify-end">
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-emerald-600 hover:bg-emerald-50"
                            onClick={() => handleApprove(request)}
                          >
                            <Check className="w-4 h-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-rose-600 hover:bg-rose-50"
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Team Calendar */}
      <Card className="border-2">
        <CardHeader>
          <CardTitle>Team Leave Calendar</CardTitle>
          <CardDescription>Upcoming leaves for May 2026</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {leaveRequests.filter(r => r.status === "Approved").map((leave) => (
              <div
                key={leave.id}
                className="flex items-center gap-4 p-4 rounded-xl border-2 hover:shadow-md transition-shadow"
              >
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex flex-col items-center justify-center text-white">
                    <div className="text-lg font-bold">
                      {new Date(leave.startDate).getDate()}
                    </div>
                    <div className="text-xs">
                      {new Date(leave.startDate).toLocaleString('default', { month: 'short' })}
                    </div>
                  </div>
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold">{leave.employeeName}</h4>
                  <p className="text-sm text-muted-foreground">
                    {leave.type} - {leave.days} days
                  </p>
                </div>
                <div className="text-right text-sm text-muted-foreground">
                  {leave.startDate} to {leave.endDate}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Request Leave Dialog */}
      <Dialog open={requestDialogOpen} onOpenChange={setRequestDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Request Leave</DialogTitle>
            <DialogDescription>Submit a new leave request</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="leave-type">Leave Type</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select leave type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="vacation">Vacation</SelectItem>
                  <SelectItem value="sick">Sick Leave</SelectItem>
                  <SelectItem value="personal">Personal</SelectItem>
                  <SelectItem value="maternity">Maternity/Paternity</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="start-date">Start Date</Label>
                <Input id="start-date" type="date" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="end-date">End Date</Label>
                <Input id="end-date" type="date" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="reason">Reason</Label>
              <Textarea
                id="reason"
                placeholder="Please provide a reason for your leave request"
                rows={4}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setRequestDialogOpen(false)}>
              Cancel
            </Button>
            <Button className="bg-gradient-to-r from-primary to-accent">
              Submit Request
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Approval Dialog */}
      <Dialog open={approvalDialogOpen} onOpenChange={setApprovalDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Approve Leave Request</DialogTitle>
            <DialogDescription>
              Review and approve {selectedRequest?.employeeName}'s leave request
            </DialogDescription>
          </DialogHeader>
          <div className="py-4 space-y-4">
            <div className="p-4 rounded-lg bg-muted/50">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-muted-foreground">Type</p>
                  <p className="font-medium">{selectedRequest?.type}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Duration</p>
                  <p className="font-medium">{selectedRequest?.days} days</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Start Date</p>
                  <p className="font-medium">{selectedRequest?.startDate}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">End Date</p>
                  <p className="font-medium">{selectedRequest?.endDate}</p>
                </div>
              </div>
              <div className="mt-3">
                <p className="text-muted-foreground text-sm">Reason</p>
                <p className="font-medium">{selectedRequest?.reason}</p>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setApprovalDialogOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={() => setApprovalDialogOpen(false)}
            >
              Reject
            </Button>
            <Button
              className="bg-emerald-500 hover:bg-emerald-600"
              onClick={() => setApprovalDialogOpen(false)}
            >
              Approve
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
