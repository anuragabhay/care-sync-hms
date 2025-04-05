
import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Search,
  FileText,
  Activity,
  TestTube,
  Calendar,
  Clipboard,
  Download,
  Printer,
  Plus,
} from "lucide-react";

// Mock patient data
const patientData = {
  id: "P-001",
  name: "John Smith",
  gender: "Male",
  dob: "1980-05-15",
  age: 45,
  bloodType: "O+",
  contact: "(555) 123-4567",
  address: "123 Main St, Anytown, CA 94321",
  insurance: "BlueCross Health #BC98765432",
  status: "Admitted",
  allergies: ["Penicillin", "Peanuts"],
  height: "180 cm",
  weight: "82 kg",
  bmi: "25.3",
};

// Mock medical history data
const medicalHistory = [
  {
    date: "2024-12-15",
    diagnosis: "Hypertension",
    doctor: "Dr. Sarah Johnson",
    department: "Cardiology",
    notes: "Patient presented with elevated blood pressure. Prescribed lisinopril 10mg daily.",
  },
  {
    date: "2024-08-22",
    diagnosis: "Influenza A",
    doctor: "Dr. Michael Brown",
    department: "Internal Medicine",
    notes: "Patient exhibited fever, cough, and fatigue. Prescribed bed rest and Tamiflu.",
  },
  {
    date: "2023-10-05",
    diagnosis: "Sprained Ankle",
    doctor: "Dr. David Lee",
    department: "Orthopedics",
    notes: "Grade 2 ankle sprain from sports injury. RICE protocol recommended, ankle brace provided.",
  },
];

// Mock laboratory results
const laboratoryResults = [
  {
    date: "2025-04-01",
    test: "Complete Blood Count (CBC)",
    result: "Normal",
    referenceRange: "WBC: 4.5-11.0 x10^9/L",
    doctor: "Dr. Sarah Johnson",
  },
  {
    date: "2025-04-01",
    test: "Blood Glucose",
    result: "98 mg/dL",
    referenceRange: "70-99 mg/dL",
    doctor: "Dr. Sarah Johnson",
  },
  {
    date: "2025-03-15",
    test: "Lipid Panel",
    result: "Borderline high cholesterol",
    referenceRange: "Total: <200 mg/dL",
    doctor: "Dr. Sarah Johnson",
  },
  {
    date: "2025-03-15",
    test: "Hepatic Function",
    result: "Normal",
    referenceRange: "ALT: 7-55 U/L",
    doctor: "Dr. Sarah Johnson",
  },
];

// Mock prescriptions
const prescriptions = [
  {
    date: "2025-04-02",
    medication: "Lisinopril",
    dosage: "10mg",
    frequency: "Once daily",
    duration: "30 days",
    doctor: "Dr. Sarah Johnson",
    status: "Active",
  },
  {
    date: "2025-04-02",
    medication: "Atorvastatin",
    dosage: "20mg",
    frequency: "Once daily at bedtime",
    duration: "30 days",
    doctor: "Dr. Sarah Johnson",
    status: "Active",
  },
  {
    date: "2025-03-15",
    medication: "Amoxicillin",
    dosage: "500mg",
    frequency: "Three times daily",
    duration: "10 days",
    doctor: "Dr. Michael Brown",
    status: "Completed",
  },
];

// Mock upcoming appointments
const upcomingAppointments = [
  {
    date: "2025-04-15",
    time: "10:30 AM",
    doctor: "Dr. Sarah Johnson",
    department: "Cardiology",
    reason: "Follow-up for hypertension",
  },
  {
    date: "2025-05-03",
    time: "02:15 PM",
    doctor: "Dr. David Lee",
    department: "Orthopedics",
    reason: "Ankle injury follow-up",
  },
];

const EHR = () => {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Electronic Health Records</h1>
          <p className="text-muted-foreground">
            Comprehensive patient medical records
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="relative">
            <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search patients..."
              className="pl-8 w-64"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Patient Information */}
        <Card className="md:col-span-1">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Patient Information</CardTitle>
            <CardDescription>Basic patient details</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex flex-col items-center space-y-2 pb-4 border-b">
                <div className="h-24 w-24 bg-gray-200 rounded-full flex items-center justify-center">
                  <span className="text-gray-500 text-2xl font-bold">
                    {patientData.name.split(" ").map(n => n[0]).join("")}
                  </span>
                </div>
                <h3 className="font-bold text-lg">{patientData.name}</h3>
                <Badge variant="outline" className="bg-blue-100 text-blue-800 hover:bg-blue-100">
                  {patientData.status}
                </Badge>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Patient ID:</span>
                  <span className="font-medium">{patientData.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Gender:</span>
                  <span>{patientData.gender}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Date of Birth:</span>
                  <span>{patientData.dob}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Age:</span>
                  <span>{patientData.age} years</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Blood Type:</span>
                  <span className="font-medium">{patientData.bloodType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Contact:</span>
                  <span>{patientData.contact}</span>
                </div>
              </div>

              <div className="pt-2 border-t">
                <h4 className="font-medium mb-2">Allergies</h4>
                <div className="flex flex-wrap gap-1">
                  {patientData.allergies.map((allergy, index) => (
                    <Badge key={index} variant="destructive">{allergy}</Badge>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Medical Records */}
        <Card className="md:col-span-2">
          <CardHeader className="pb-0">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">Medical Records</CardTitle>
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm">
                  <Printer className="mr-2 h-4 w-4" /> Print
                </Button>
                <Button variant="outline" size="sm">
                  <Download className="mr-2 h-4 w-4" /> Export
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <Tabs defaultValue="history" className="mt-4">
              <TabsList className="grid grid-cols-5 mb-4">
                <TabsTrigger value="history" className="text-xs md:text-sm">
                  <FileText className="h-4 w-4 md:mr-2" />
                  <span className="hidden md:inline">History</span>
                </TabsTrigger>
                <TabsTrigger value="vitals" className="text-xs md:text-sm">
                  <Activity className="h-4 w-4 md:mr-2" />
                  <span className="hidden md:inline">Vitals</span>
                </TabsTrigger>
                <TabsTrigger value="labs" className="text-xs md:text-sm">
                  <TestTube className="h-4 w-4 md:mr-2" />
                  <span className="hidden md:inline">Lab Results</span>
                </TabsTrigger>
                <TabsTrigger value="prescriptions" className="text-xs md:text-sm">
                  <Clipboard className="h-4 w-4 md:mr-2" />
                  <span className="hidden md:inline">Prescriptions</span>
                </TabsTrigger>
                <TabsTrigger value="appointments" className="text-xs md:text-sm">
                  <Calendar className="h-4 w-4 md:mr-2" />
                  <span className="hidden md:inline">Appointments</span>
                </TabsTrigger>
              </TabsList>

              {/* Medical History Tab */}
              <TabsContent value="history">
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Date</TableHead>
                        <TableHead>Diagnosis</TableHead>
                        <TableHead>Doctor</TableHead>
                        <TableHead>Department</TableHead>
                        <TableHead>Notes</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {medicalHistory.map((entry, index) => (
                        <TableRow key={index}>
                          <TableCell>{entry.date}</TableCell>
                          <TableCell>{entry.diagnosis}</TableCell>
                          <TableCell>{entry.doctor}</TableCell>
                          <TableCell>{entry.department}</TableCell>
                          <TableCell className="max-w-xs truncate" title={entry.notes}>
                            {entry.notes}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </TabsContent>

              {/* Vitals Tab */}
              <TabsContent value="vitals">
                <div className="space-y-4">
                  <div className="grid grid-cols-3 gap-4">
                    <div className="p-4 bg-muted rounded-md">
                      <div className="text-muted-foreground text-sm">Height</div>
                      <div className="text-xl font-bold">{patientData.height}</div>
                    </div>
                    <div className="p-4 bg-muted rounded-md">
                      <div className="text-muted-foreground text-sm">Weight</div>
                      <div className="text-xl font-bold">{patientData.weight}</div>
                    </div>
                    <div className="p-4 bg-muted rounded-md">
                      <div className="text-muted-foreground text-sm">BMI</div>
                      <div className="text-xl font-bold">{patientData.bmi}</div>
                    </div>
                  </div>
                  
                  <div className="border rounded-md p-4">
                    <h3 className="text-lg font-medium mb-4">Vital Signs History</h3>
                    
                    <div className="flex items-center justify-center h-48 border border-dashed rounded-md">
                      <p className="text-muted-foreground">Vital signs chart visualization would appear here</p>
                    </div>
                  </div>
                </div>
              </TabsContent>

              {/* Lab Results Tab */}
              <TabsContent value="labs">
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Date</TableHead>
                        <TableHead>Test</TableHead>
                        <TableHead>Result</TableHead>
                        <TableHead>Reference Range</TableHead>
                        <TableHead>Requested By</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {laboratoryResults.map((lab, index) => (
                        <TableRow key={index}>
                          <TableCell>{lab.date}</TableCell>
                          <TableCell>{lab.test}</TableCell>
                          <TableCell>{lab.result}</TableCell>
                          <TableCell>{lab.referenceRange}</TableCell>
                          <TableCell>{lab.doctor}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
                <div className="mt-4 flex justify-end">
                  <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Order New Test
                  </Button>
                </div>
              </TabsContent>

              {/* Prescriptions Tab */}
              <TabsContent value="prescriptions">
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Date</TableHead>
                        <TableHead>Medication</TableHead>
                        <TableHead>Dosage</TableHead>
                        <TableHead>Frequency</TableHead>
                        <TableHead>Duration</TableHead>
                        <TableHead>Prescribed By</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {prescriptions.map((prescription, index) => (
                        <TableRow key={index}>
                          <TableCell>{prescription.date}</TableCell>
                          <TableCell className="font-medium">{prescription.medication}</TableCell>
                          <TableCell>{prescription.dosage}</TableCell>
                          <TableCell>{prescription.frequency}</TableCell>
                          <TableCell>{prescription.duration}</TableCell>
                          <TableCell>{prescription.doctor}</TableCell>
                          <TableCell>
                            <Badge
                              variant="outline"
                              className={
                                prescription.status === "Active"
                                  ? "bg-green-100 text-green-800 hover:bg-green-100"
                                  : "bg-gray-100 text-gray-800 hover:bg-gray-100"
                              }
                            >
                              {prescription.status}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
                <div className="mt-4 flex justify-end">
                  <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Add Prescription
                  </Button>
                </div>
              </TabsContent>

              {/* Appointments Tab */}
              <TabsContent value="appointments">
                <div className="space-y-4">
                  <h3 className="font-medium">Upcoming Appointments</h3>
                  {upcomingAppointments.length > 0 ? (
                    <div className="space-y-3">
                      {upcomingAppointments.map((appointment, index) => (
                        <div key={index} className="flex justify-between items-center p-4 border rounded-md">
                          <div className="flex space-x-4 items-center">
                            <div className="bg-primary/10 text-primary h-16 w-16 rounded-md flex flex-col items-center justify-center">
                              <span className="text-xs">{appointment.date.split('-')[1]}/{appointment.date.split('-')[2]}</span>
                              <span className="font-bold">{appointment.time}</span>
                            </div>
                            <div>
                              <p className="font-medium">{appointment.doctor}</p>
                              <p className="text-sm text-muted-foreground">{appointment.department} • {appointment.reason}</p>
                            </div>
                          </div>
                          <div className="flex space-x-2">
                            <Button variant="outline" size="sm">Reschedule</Button>
                            <Button variant="outline" size="sm">Cancel</Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-center text-muted-foreground py-4">No upcoming appointments</p>
                  )}
                  <div className="pt-4 flex justify-end">
                    <Button>
                      <Plus className="mr-2 h-4 w-4" />
                      Schedule Appointment
                    </Button>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default EHR;
