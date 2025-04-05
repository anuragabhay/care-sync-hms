
import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Search, Clipboard, Calendar, User, ArrowRight, Bed } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { supabase } from "@/integrations/supabase/client";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useQuery } from "@tanstack/react-query";
import { toast } from "sonner";

// Mock data for doctors availability
const DOCTORS = [
  { id: "d1", name: "Dr. Sarah Johnson", specialty: "Cardiology", status: "Available", nextAvailable: "Now" },
  { id: "d2", name: "Dr. David Lee", specialty: "Neurology", status: "Available", nextAvailable: "Now" },
  { id: "d3", name: "Dr. Emily Chen", specialty: "Pediatrics", status: "Busy", nextAvailable: "2:30 PM" },
  { id: "d4", name: "Dr. Michael Brown", specialty: "Orthopedics", status: "Away", nextAvailable: "Tomorrow" },
  { id: "d5", name: "Dr. Lisa Wong", specialty: "Dermatology", status: "Available", nextAvailable: "Now" },
];

// Mock data for waiting patients
const WAITING_PATIENTS = [
  { id: "p1", name: "John Smith", age: 45, reason: "Chest pain", urgency: "High", waitTime: "10 min" },
  { id: "p2", name: "Maria Garcia", age: 34, reason: "Headache", urgency: "Medium", waitTime: "15 min" },
  { id: "p3", name: "Robert Wilson", age: 67, reason: "Joint pain", urgency: "Low", waitTime: "25 min" },
  { id: "p4", name: "Emma Thompson", age: 8, reason: "Fever", urgency: "Medium", waitTime: "20 min" },
];

// Mock data for rooms
const ROOMS = [
  { id: "101", type: "Examination", status: "Available" },
  { id: "102", type: "Examination", status: "Occupied" },
  { id: "103", type: "Treatment", status: "Available" },
  { id: "104", type: "Consultation", status: "Available" },
  { id: "105", type: "Examination", status: "Cleaning" },
  { id: "201", type: "Procedure", status: "Available" },
];

const PatientCheckInForm = ({ onSuccess }: { onSuccess: () => void }) => {
  const [patientInfo, setPatientInfo] = useState({
    firstName: "",
    lastName: "",
    dateOfBirth: "",
    reason: "",
    urgency: "Medium",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setPatientInfo(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // Here we would typically save to Supabase
      // const { data, error } = await supabase.from('patients').insert([patientInfo]);
      
      // For now we'll just simulate success
      toast.success("Patient checked in successfully");
      onSuccess();
    } catch (error) {
      toast.error("Failed to check in patient");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium" htmlFor="firstName">First Name</label>
          <Input 
            id="firstName" 
            name="firstName" 
            value={patientInfo.firstName}
            onChange={handleChange}
            required
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium" htmlFor="lastName">Last Name</label>
          <Input 
            id="lastName" 
            name="lastName" 
            value={patientInfo.lastName}
            onChange={handleChange}
            required
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium" htmlFor="dateOfBirth">Date of Birth</label>
          <Input 
            id="dateOfBirth" 
            name="dateOfBirth" 
            type="date"
            value={patientInfo.dateOfBirth}
            onChange={handleChange}
            required
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium" htmlFor="urgency">Urgency</label>
          <select 
            id="urgency" 
            name="urgency" 
            value={patientInfo.urgency}
            onChange={handleChange}
            className="w-full rounded-md border border-input bg-background px-3 py-2"
            required
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </div>
        <div className="space-y-2 col-span-2">
          <label className="text-sm font-medium" htmlFor="reason">Reason for Visit</label>
          <Input 
            id="reason" 
            name="reason" 
            value={patientInfo.reason}
            onChange={handleChange}
            required
          />
        </div>
      </div>
      <div className="flex justify-end space-x-2">
        <Button type="submit">Check In Patient</Button>
      </div>
    </form>
  );
};

const RoomAssignmentForm = ({ patient, onSuccess }: { patient: any, onSuccess: () => void }) => {
  const [selectedRoom, setSelectedRoom] = useState("");
  const [selectedDoctor, setSelectedDoctor] = useState("");

  const handleAssign = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // Here we would typically save to Supabase
      // const { data, error } = await supabase.from('room_assignments').insert([{
      //   patient_id: patient.id,
      //   room_id: selectedRoom,
      //   doctor_id: selectedDoctor,
      //   status: 'Assigned'
      // }]);
      
      toast.success(`${patient.name} assigned to Room ${selectedRoom}`);
      onSuccess();
    } catch (error) {
      toast.error("Failed to assign room");
    }
  };

  return (
    <form onSubmit={handleAssign} className="space-y-4">
      <div className="p-4 bg-gray-50 rounded-md">
        <h3 className="font-medium">Patient: {patient.name}</h3>
        <p className="text-sm text-gray-500">Reason: {patient.reason}</p>
        <p className="text-sm text-gray-500">Urgency: {patient.urgency}</p>
      </div>
      
      <div className="space-y-2">
        <label className="text-sm font-medium">Select Room</label>
        <select
          value={selectedRoom}
          onChange={(e) => setSelectedRoom(e.target.value)}
          className="w-full rounded-md border border-input bg-background px-3 py-2"
          required
        >
          <option value="">Select a room...</option>
          {ROOMS.filter(room => room.status === "Available").map(room => (
            <option key={room.id} value={room.id}>Room {room.id} ({room.type})</option>
          ))}
        </select>
      </div>
      
      <div className="space-y-2">
        <label className="text-sm font-medium">Assign Doctor</label>
        <select
          value={selectedDoctor}
          onChange={(e) => setSelectedDoctor(e.target.value)}
          className="w-full rounded-md border border-input bg-background px-3 py-2"
          required
        >
          <option value="">Select a doctor...</option>
          {DOCTORS.filter(doc => doc.status === "Available").map(doctor => (
            <option key={doctor.id} value={doctor.id}>{doctor.name} ({doctor.specialty})</option>
          ))}
        </select>
      </div>
      
      <div className="flex justify-end space-x-2">
        <Button type="submit">Confirm Assignment</Button>
      </div>
    </form>
  );
};

const Reception: React.FC = () => {
  const [searchDoctors, setSearchDoctors] = useState("");
  const [searchPatients, setSearchPatients] = useState("");
  const [selectedPatient, setSelectedPatient] = useState<any>(null);
  const [isAssigning, setIsAssigning] = useState(false);
  const [isCheckingIn, setIsCheckingIn] = useState(false);

  // Filtering based on search terms
  const filteredDoctors = DOCTORS.filter(doctor => 
    doctor.name.toLowerCase().includes(searchDoctors.toLowerCase()) ||
    doctor.specialty.toLowerCase().includes(searchDoctors.toLowerCase())
  );

  const filteredPatients = WAITING_PATIENTS.filter(patient => 
    patient.name.toLowerCase().includes(searchPatients.toLowerCase()) ||
    patient.reason.toLowerCase().includes(searchPatients.toLowerCase())
  );

  // This would be a real query to fetch patients in a production app
  /*
  const { data: patients, isLoading, error } = useQuery({
    queryKey: ['waiting-patients'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('patients')
        .select('*')
        .eq('status', 'waiting')
        .order('created_at', { ascending: true });
      
      if (error) throw error;
      return data;
    }
  });
  */

  const handleCheckInSuccess = () => {
    setIsCheckingIn(false);
    // In a real app, we would refetch the patients query
  };

  const handleAssignmentSuccess = () => {
    setIsAssigning(false);
    setSelectedPatient(null);
    // In a real app, we would refetch the patients query
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Reception</h1>
          <p className="text-muted-foreground">
            Manage patient check-ins and room assignments
          </p>
        </div>
        <Dialog open={isCheckingIn} onOpenChange={setIsCheckingIn}>
          <DialogTrigger asChild>
            <Button><User className="mr-2 h-4 w-4" /> Check In Patient</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[550px]">
            <DialogHeader>
              <DialogTitle>New Patient Check-In</DialogTitle>
            </DialogHeader>
            <PatientCheckInForm onSuccess={handleCheckInSuccess} />
          </DialogContent>
        </Dialog>
      </div>

      <Tabs defaultValue="doctors" className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="doctors">Available Doctors</TabsTrigger>
          <TabsTrigger value="patients">Waiting Patients</TabsTrigger>
          <TabsTrigger value="rooms">Room Status</TabsTrigger>
        </TabsList>

        <TabsContent value="doctors" className="space-y-4">
          <div className="relative">
            <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search doctors by name or specialty..."
              className="pl-8"
              value={searchDoctors}
              onChange={(e) => setSearchDoctors(e.target.value)}
            />
          </div>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-xl flex items-center">
                <Clipboard className="mr-2 h-5 w-5 text-primary" /> Doctor Availability
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Doctor</TableHead>
                    <TableHead>Specialty</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Next Available</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredDoctors.map((doctor) => (
                    <TableRow key={doctor.id}>
                      <TableCell>{doctor.name}</TableCell>
                      <TableCell>{doctor.specialty}</TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={
                            doctor.status === "Available"
                              ? "bg-green-100 text-green-800 hover:bg-green-100"
                              : doctor.status === "Busy"
                                ? "bg-yellow-100 text-yellow-800 hover:bg-yellow-100"
                                : "bg-gray-100 text-gray-800 hover:bg-gray-100"
                          }
                        >
                          {doctor.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{doctor.nextAvailable}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="patients" className="space-y-4">
          <div className="relative">
            <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search waiting patients..."
              className="pl-8"
              value={searchPatients}
              onChange={(e) => setSearchPatients(e.target.value)}
            />
          </div>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-xl flex items-center">
                <Calendar className="mr-2 h-5 w-5 text-primary" /> Waiting Patients
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Patient</TableHead>
                    <TableHead>Age</TableHead>
                    <TableHead>Reason</TableHead>
                    <TableHead>Urgency</TableHead>
                    <TableHead>Waiting Time</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredPatients.map((patient) => (
                    <TableRow key={patient.id}>
                      <TableCell>{patient.name}</TableCell>
                      <TableCell>{patient.age}</TableCell>
                      <TableCell>{patient.reason}</TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={
                            patient.urgency === "High"
                              ? "bg-red-100 text-red-800 hover:bg-red-100"
                              : patient.urgency === "Medium"
                                ? "bg-yellow-100 text-yellow-800 hover:bg-yellow-100"
                                : "bg-green-100 text-green-800 hover:bg-green-100"
                          }
                        >
                          {patient.urgency}
                        </Badge>
                      </TableCell>
                      <TableCell>{patient.waitTime}</TableCell>
                      <TableCell className="text-right">
                        <Button
                          size="sm"
                          onClick={() => {
                            setSelectedPatient(patient);
                            setIsAssigning(true);
                          }}
                        >
                          <ArrowRight className="mr-1 h-4 w-4" /> Assign Room
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Dialog open={isAssigning} onOpenChange={setIsAssigning}>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle>Assign Room & Doctor</DialogTitle>
              </DialogHeader>
              {selectedPatient && <RoomAssignmentForm patient={selectedPatient} onSuccess={handleAssignmentSuccess} />}
            </DialogContent>
          </Dialog>
        </TabsContent>

        <TabsContent value="rooms" className="space-y-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-xl flex items-center">
                <Bed className="mr-2 h-5 w-5 text-primary" /> Room Status
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {ROOMS.map((room) => (
                  <div 
                    key={room.id}
                    className={`p-4 rounded-lg border ${
                      room.status === "Available" ? "border-green-200 bg-green-50" :
                      room.status === "Occupied" ? "border-red-200 bg-red-50" :
                      "border-yellow-200 bg-yellow-50"
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <h3 className="font-medium">Room {room.id}</h3>
                      <Badge
                        variant="outline"
                        className={
                          room.status === "Available"
                            ? "bg-green-100 text-green-800"
                            : room.status === "Occupied"
                              ? "bg-red-100 text-red-800"
                              : "bg-yellow-100 text-yellow-800"
                        }
                      >
                        {room.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-500 mt-1">{room.type} Room</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Reception;
