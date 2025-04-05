
import React, { useState } from "react";
import { Calendar } from "@/components/ui/calendar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, Calendar as CalendarIcon, Filter, Plus } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { format } from "date-fns";

// Mock appointment data
const TODAY_APPOINTMENTS = [
  {
    id: "AP001",
    patientName: "John Smith",
    patientId: "P-001",
    time: "09:30 AM",
    doctor: "Dr. Sarah Johnson",
    department: "Cardiology",
    status: "Scheduled",
  },
  {
    id: "AP002",
    patientName: "Maria Garcia",
    patientId: "P-002",
    time: "10:15 AM",
    doctor: "Dr. David Lee",
    department: "Neurology",
    status: "In Progress",
  },
  {
    id: "AP003",
    patientName: "Robert Wilson",
    patientId: "P-003",
    time: "11:00 AM",
    doctor: "Dr. Emily Chen",
    department: "Pediatrics",
    status: "Completed",
  },
  {
    id: "AP004",
    patientName: "Emma Thompson",
    patientId: "P-004",
    time: "11:45 AM",
    doctor: "Dr. Michael Brown",
    department: "Orthopedics",
    status: "Scheduled",
  },
  {
    id: "AP005",
    patientName: "Michael Brown",
    patientId: "P-005",
    time: "01:30 PM",
    doctor: "Dr. Sarah Johnson",
    department: "Cardiology",
    status: "Cancelled",
  },
];

const UPCOMING_APPOINTMENTS = [
  {
    id: "AP006",
    patientName: "Sofia Martinez",
    patientId: "P-006",
    date: "2025-04-06",
    time: "10:00 AM",
    doctor: "Dr. David Lee",
    department: "Neurology",
    status: "Scheduled",
  },
  {
    id: "AP007",
    patientName: "John Smith",
    patientId: "P-001",
    date: "2025-04-07",
    time: "02:15 PM",
    doctor: "Dr. Emily Chen",
    department: "Pediatrics",
    status: "Scheduled",
  },
  {
    id: "AP008",
    patientName: "Maria Garcia",
    patientId: "P-002",
    date: "2025-04-08",
    time: "11:30 AM",
    doctor: "Dr. Michael Brown",
    department: "Orthopedics",
    status: "Scheduled",
  },
];

// Get status badge variant
const getStatusBadge = (status) => {
  switch (status) {
    case "Scheduled":
      return "bg-blue-100 text-blue-800 hover:bg-blue-100";
    case "In Progress":
      return "bg-yellow-100 text-yellow-800 hover:bg-yellow-100";
    case "Completed":
      return "bg-green-100 text-green-800 hover:bg-green-100";
    case "Cancelled":
      return "bg-red-100 text-red-800 hover:bg-red-100";
    default:
      return "bg-gray-100 text-gray-800 hover:bg-gray-100";
  }
};

const Appointments = () => {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [selectedTab, setSelectedTab] = useState("today");

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Appointments</h1>
          <p className="text-muted-foreground">
            Manage patient appointments and schedules
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" /> New Appointment
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="col-span-2">
          <CardHeader className="space-y-0 pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">Appointment Schedule</CardTitle>
              <Tabs defaultValue="today" className="w-[300px]" onValueChange={setSelectedTab}>
                <TabsList className="grid grid-cols-2">
                  <TabsTrigger value="today">Today</TabsTrigger>
                  <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
            <div className="flex items-center justify-between pt-2">
              <CardDescription>
                {selectedTab === "today" 
                  ? `Appointments for today, ${format(new Date(), "MMMM d, yyyy")}`
                  : "Upcoming appointments"
                }
              </CardDescription>
              <div className="flex items-center space-x-2">
                <Select defaultValue="all">
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="Filter by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Departments</SelectItem>
                    <SelectItem value="cardiology">Cardiology</SelectItem>
                    <SelectItem value="neurology">Neurology</SelectItem>
                    <SelectItem value="pediatrics">Pediatrics</SelectItem>
                    <SelectItem value="orthopedics">Orthopedics</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {selectedTab === "today" ? (
              <div className="space-y-4">
                {TODAY_APPOINTMENTS.map((appointment) => (
                  <div
                    key={appointment.id}
                    className="flex items-center justify-between p-4 rounded-md border hover:bg-muted/50"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="bg-primary/10 text-primary w-16 h-16 rounded-md flex flex-col items-center justify-center">
                        <Clock className="h-5 w-5" />
                        <span className="text-xs font-medium">{appointment.time}</span>
                      </div>
                      <div>
                        <p className="font-medium">{appointment.patientName}</p>
                        <p className="text-sm text-muted-foreground">
                          {appointment.doctor} • {appointment.department}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge
                        variant="outline"
                        className={getStatusBadge(appointment.status)}
                      >
                        {appointment.status}
                      </Badge>
                      <Button variant="outline" size="sm">
                        Details
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {UPCOMING_APPOINTMENTS.map((appointment) => (
                  <div
                    key={appointment.id}
                    className="flex items-center justify-between p-4 rounded-md border hover:bg-muted/50"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="bg-primary/10 text-primary w-16 h-16 rounded-md flex flex-col items-center justify-center">
                        <CalendarIcon className="h-4 w-4" />
                        <span className="text-xs font-medium">{appointment.date.slice(-2)}</span>
                        <span className="text-xs">{appointment.time}</span>
                      </div>
                      <div>
                        <p className="font-medium">{appointment.patientName}</p>
                        <p className="text-sm text-muted-foreground">
                          {appointment.doctor} • {appointment.department}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge
                        variant="outline"
                        className={getStatusBadge(appointment.status)}
                      >
                        {appointment.status}
                      </Badge>
                      <Button variant="outline" size="sm">
                        Details
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Calendar View</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              className="rounded-md border w-full"
              disabled={{ before: new Date() }}
            />
            <div className="mt-4">
              <h4 className="text-sm font-medium mb-2">Legend</h4>
              <div className="flex flex-col space-y-1">
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full bg-blue-500 mr-2"></div>
                  <span className="text-sm">Scheduled</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full bg-yellow-500 mr-2"></div>
                  <span className="text-sm">In Progress</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full bg-green-500 mr-2"></div>
                  <span className="text-sm">Completed</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full bg-red-500 mr-2"></div>
                  <span className="text-sm">Cancelled</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Appointments;
