
import React, { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { 
  Plus, 
  Search, 
  Filter, 
  MoreHorizontal, 
  FileText, 
  Calendar, 
  Settings 
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

// Mock patient data
const PATIENTS = [
  {
    id: "P-001",
    name: "John Smith",
    age: 45,
    gender: "Male",
    phone: "(555) 123-4567",
    status: "Admitted",
    lastVisit: "2025-04-02",
  },
  {
    id: "P-002",
    name: "Maria Garcia",
    age: 34,
    gender: "Female",
    phone: "(555) 987-6543",
    status: "Outpatient",
    lastVisit: "2025-04-03",
  },
  {
    id: "P-003",
    name: "Robert Wilson",
    age: 67,
    gender: "Male",
    phone: "(555) 456-7890",
    status: "Discharged",
    lastVisit: "2025-03-28",
  },
  {
    id: "P-004",
    name: "Emma Thompson",
    age: 8,
    gender: "Female",
    phone: "(555) 234-5678",
    status: "Outpatient",
    lastVisit: "2025-04-01",
  },
  {
    id: "P-005",
    name: "Michael Brown",
    age: 52,
    gender: "Male",
    phone: "(555) 876-5432",
    status: "Admitted",
    lastVisit: "2025-03-30",
  },
  {
    id: "P-006",
    name: "Sofia Martinez",
    age: 29,
    gender: "Female",
    phone: "(555) 345-6789",
    status: "Emergency",
    lastVisit: "2025-04-04",
  },
];

const PatientForm = () => (
  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
    <div className="space-y-2">
      <label className="text-sm font-medium" htmlFor="firstName">First Name</label>
      <Input id="firstName" placeholder="Enter first name" />
    </div>
    <div className="space-y-2">
      <label className="text-sm font-medium" htmlFor="lastName">Last Name</label>
      <Input id="lastName" placeholder="Enter last name" />
    </div>
    <div className="space-y-2">
      <label className="text-sm font-medium" htmlFor="dob">Date of Birth</label>
      <Input id="dob" type="date" />
    </div>
    <div className="space-y-2">
      <label className="text-sm font-medium" htmlFor="gender">Gender</label>
      <select id="gender" className="w-full rounded-md border border-input bg-background px-3 py-2">
        <option value="">Select gender</option>
        <option value="male">Male</option>
        <option value="female">Female</option>
        <option value="other">Other</option>
      </select>
    </div>
    <div className="space-y-2">
      <label className="text-sm font-medium" htmlFor="phone">Phone Number</label>
      <Input id="phone" placeholder="(555) 123-4567" />
    </div>
    <div className="space-y-2">
      <label className="text-sm font-medium" htmlFor="email">Email</label>
      <Input id="email" type="email" placeholder="patient@example.com" />
    </div>
    <div className="space-y-2 md:col-span-2">
      <label className="text-sm font-medium" htmlFor="address">Address</label>
      <Input id="address" placeholder="123 Main St, City, State, ZIP" />
    </div>
    <div className="space-y-2 md:col-span-2">
      <label className="text-sm font-medium" htmlFor="medicalHistory">Medical History</label>
      <textarea 
        id="medicalHistory" 
        className="w-full h-24 rounded-md border border-input bg-background px-3 py-2"
        placeholder="Brief medical history..."
      ></textarea>
    </div>
    <div className="md:col-span-2 flex justify-end space-x-2">
      <Button variant="outline">Cancel</Button>
      <Button>Save Patient</Button>
    </div>
  </div>
);

const Patients = () => {
  const [searchTerm, setSearchTerm] = useState("");
  
  // Filter patients based on search term
  const filteredPatients = PATIENTS.filter((patient) =>
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Patient Management</h1>
          <p className="text-muted-foreground">
            Manage patient records and information
          </p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" /> Add Patient
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Add New Patient</DialogTitle>
              <DialogDescription>
                Enter the patient's details below to create a new patient record.
              </DialogDescription>
            </DialogHeader>
            <PatientForm />
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex items-center space-x-2">
        <div className="relative flex-1">
          <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search patients by name or ID..."
            className="pl-8"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Button variant="outline" size="icon">
          <Filter className="h-4 w-4" />
        </Button>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Patient ID</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Age</TableHead>
              <TableHead>Gender</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Last Visit</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredPatients.length > 0 ? (
              filteredPatients.map((patient) => (
                <TableRow key={patient.id}>
                  <TableCell className="font-medium">{patient.id}</TableCell>
                  <TableCell>{patient.name}</TableCell>
                  <TableCell>{patient.age}</TableCell>
                  <TableCell>{patient.gender}</TableCell>
                  <TableCell>{patient.phone}</TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={
                        patient.status === "Admitted"
                          ? "bg-blue-100 text-blue-800 hover:bg-blue-100"
                          : patient.status === "Emergency"
                          ? "bg-red-100 text-red-800 hover:bg-red-100"
                          : patient.status === "Discharged"
                          ? "bg-green-100 text-green-800 hover:bg-green-100"
                          : "bg-gray-100 text-gray-800 hover:bg-gray-100"
                      }
                    >
                      {patient.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{patient.lastVisit}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Open menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem className="cursor-pointer">
                          <FileText className="mr-2 h-4 w-4" /> View Record
                        </DropdownMenuItem>
                        <DropdownMenuItem className="cursor-pointer">
                          <Calendar className="mr-2 h-4 w-4" /> Schedule Appointment
                        </DropdownMenuItem>
                        <DropdownMenuItem className="cursor-pointer">
                          <Settings className="mr-2 h-4 w-4" /> Edit Patient
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={8} className="text-center">
                  No patients found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default Patients;
