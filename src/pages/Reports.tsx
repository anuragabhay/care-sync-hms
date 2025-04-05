
import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { Download, Filter } from "lucide-react";

// Mock data for charts
const patientDemographicsData = [
  { age: "0-17", count: 235 },
  { age: "18-35", count: 420 },
  { age: "36-50", count: 315 },
  { age: "51-65", count: 280 },
  { age: "65+", count: 190 },
];

const departmentalPatientDistribution = [
  { name: "Cardiology", value: 340 },
  { name: "Neurology", value: 210 },
  { name: "Orthopedics", value: 180 },
  { name: "Pediatrics", value: 235 },
  { name: "Dermatology", value: 125 },
  { name: "Other", value: 350 },
];

const revenueData = [
  { month: "Jan", revenue: 125000 },
  { month: "Feb", revenue: 138000 },
  { month: "Mar", revenue: 142000 },
  { month: "Apr", revenue: 135000 },
  { month: "May", revenue: 162000 },
  { month: "Jun", revenue: 150000 },
];

const bedOccupancyData = [
  { date: "04/01", occupancy: 72 },
  { date: "04/02", occupancy: 78 },
  { date: "04/03", occupancy: 81 },
  { date: "04/04", occupancy: 76 },
  { date: "04/05", occupancy: 74 },
];

// Colors for pie chart
const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d'];

const Reports = () => {
  const [timeframe, setTimeframe] = useState("monthly");

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Reports</h1>
          <p className="text-muted-foreground">
            Analytics and performance reports
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Select defaultValue="2025">
            <SelectTrigger className="w-[100px]">
              <SelectValue placeholder="Year" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="2023">2023</SelectItem>
              <SelectItem value="2024">2024</SelectItem>
              <SelectItem value="2025">2025</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Filter className="mr-2 h-4 w-4" />
            Filter
          </Button>
          <Button>
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      <Tabs defaultValue="patient" className="space-y-4">
        <TabsList>
          <TabsTrigger value="patient">Patient Analytics</TabsTrigger>
          <TabsTrigger value="financial">Financial Reports</TabsTrigger>
          <TabsTrigger value="operational">Operational Metrics</TabsTrigger>
        </TabsList>

        {/* Patient Analytics Tab */}
        <TabsContent value="patient" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            {/* Patient Demographics Chart */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Patient Demographics</CardTitle>
                <CardDescription>Distribution by age group</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart
                    data={patientDemographicsData}
                    margin={{
                      top: 20,
                      right: 30,
                      left: 20,
                      bottom: 5,
                    }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="age" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="count" name="Patients" fill="#0073e6" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Departmental Distribution Chart */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Departmental Distribution</CardTitle>
                <CardDescription>Patient count by department</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={departmentalPatientDistribution}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {departmentalPatientDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => [`${value} patients`, 'Count']} />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Patient Visit Trends</CardTitle>
              <CardDescription>Monthly visits over time</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                {/* Placeholder for patient visit trend chart */}
                <div className="flex items-center justify-center h-full border border-dashed rounded-md">
                  <p className="text-muted-foreground">Patient visit trend visualization would appear here</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Financial Reports Tab */}
        <TabsContent value="financial" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Revenue Overview</CardTitle>
              <CardDescription>Monthly revenue for 2025</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart
                  data={revenueData}
                  margin={{
                    top: 20,
                    right: 30,
                    left: 20,
                    bottom: 5,
                  }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, 'Revenue']} />
                  <Legend />
                  <Bar dataKey="revenue" name="Revenue ($)" fill="#4CAF50" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Department-wise Revenue</CardTitle>
                <CardDescription>Revenue by hospital department</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  {/* Placeholder for department revenue chart */}
                  <div className="flex items-center justify-center h-full border border-dashed rounded-md">
                    <p className="text-muted-foreground">Department revenue visualization would appear here</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Insurance Claims</CardTitle>
                <CardDescription>Status of insurance claims</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  {/* Placeholder for insurance claims chart */}
                  <div className="flex items-center justify-center h-full border border-dashed rounded-md">
                    <p className="text-muted-foreground">Insurance claims visualization would appear here</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Operational Metrics Tab */}
        <TabsContent value="operational" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Bed Occupancy Rate</CardTitle>
              <CardDescription>Daily occupancy percentage</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart
                  data={bedOccupancyData}
                  margin={{
                    top: 20,
                    right: 30,
                    left: 20,
                    bottom: 5,
                  }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis domain={[0, 100]} />
                  <Tooltip formatter={(value) => [`${value}%`, 'Occupancy Rate']} />
                  <Legend />
                  <Bar dataKey="occupancy" name="Occupancy (%)" fill="#00a8e8" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Average Wait Times</CardTitle>
                <CardDescription>Wait time by department</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  {/* Placeholder for wait times chart */}
                  <div className="flex items-center justify-center h-full border border-dashed rounded-md">
                    <p className="text-muted-foreground">Wait times visualization would appear here</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Staff Performance</CardTitle>
                <CardDescription>Performance metrics by role</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  {/* Placeholder for staff performance chart */}
                  <div className="flex items-center justify-center h-full border border-dashed rounded-md">
                    <p className="text-muted-foreground">Staff performance visualization would appear here</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Reports;
