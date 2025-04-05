
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Activity,
  Bed,
  Calendar,
  Clock,
  Users,
} from "lucide-react";
import { Progress } from "@/components/ui/progress";

const Dashboard = () => {
  // Mock data for the dashboard
  const stats = [
    {
      title: "Total Patients",
      value: "1,284",
      icon: <Users className="h-5 w-5 text-primary" />,
      change: "+12.5%",
      changeType: "positive",
    },
    {
      title: "Appointments Today",
      value: "32",
      icon: <Calendar className="h-5 w-5 text-medical-green" />,
      change: "+3.2%",
      changeType: "positive",
    },
    {
      title: "Emergency Cases",
      value: "5",
      icon: <Activity className="h-5 w-5 text-medical-red" />,
      change: "-2.1%",
      changeType: "negative",
    },
    {
      title: "Available Beds",
      value: "48",
      icon: <Bed className="h-5 w-5 text-medical-blue" />,
      change: "+0.8%",
      changeType: "positive",
    },
  ];

  const upcomingAppointments = [
    {
      patientName: "John Smith",
      time: "09:30 AM",
      doctor: "Dr. Sarah Johnson",
      department: "Cardiology",
    },
    {
      patientName: "Maria Garcia",
      time: "10:15 AM",
      doctor: "Dr. David Lee",
      department: "Neurology",
    },
    {
      patientName: "Robert Wilson",
      time: "11:00 AM",
      doctor: "Dr. Emily Chen",
      department: "Pediatrics",
    },
    {
      patientName: "Emma Thompson",
      time: "11:45 AM",
      doctor: "Dr. Michael Brown",
      department: "Orthopedics",
    },
  ];

  const bedOccupancy = {
    general: 72,
    icu: 85,
    emergency: 45,
    pediatric: 60,
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Hospital overview and key metrics
        </p>
      </div>

      {/* Stats cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
              <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center">
                {stat.icon}
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p
                className={`text-xs ${
                  stat.changeType === "positive"
                    ? "text-green-500"
                    : "text-red-500"
                }`}
              >
                {stat.change} from last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
        {/* Upcoming appointments */}
        <Card className="col-span-1">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Clock className="h-5 w-5" /> 
              Upcoming Appointments
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y">
              {upcomingAppointments.map((appointment, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center p-4 hover:bg-muted/50"
                >
                  <div>
                    <p className="font-medium">{appointment.patientName}</p>
                    <p className="text-sm text-muted-foreground">
                      {appointment.doctor} • {appointment.department}
                    </p>
                  </div>
                  <div className="bg-primary/10 text-primary px-3 py-1 rounded-md text-sm font-medium">
                    {appointment.time}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Bed occupancy */}
        <Card className="col-span-1">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Bed className="h-5 w-5" />
              Bed Occupancy
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>General Ward</span>
                <span className="font-medium">{bedOccupancy.general}%</span>
              </div>
              <Progress value={bedOccupancy.general} className="h-2" />
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>ICU</span>
                <span className="font-medium">{bedOccupancy.icu}%</span>
              </div>
              <Progress value={bedOccupancy.icu} className="h-2" />
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Emergency</span>
                <span className="font-medium">{bedOccupancy.emergency}%</span>
              </div>
              <Progress value={bedOccupancy.emergency} className="h-2" />
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Pediatric Ward</span>
                <span className="font-medium">{bedOccupancy.pediatric}%</span>
              </div>
              <Progress value={bedOccupancy.pediatric} className="h-2" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
