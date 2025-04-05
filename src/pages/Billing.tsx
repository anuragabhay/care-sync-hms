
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
import { DollarSign, Search, Filter, FileText, CreditCard, CheckCircle, XCircle } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";

// Mock data for billing records
const BILLS = [
  {
    id: "B-001",
    patientId: "P-001",
    patientName: "John Smith",
    amount: 250.00,
    items: [
      { description: "Consultation", amount: 100.00 },
      { description: "Blood Test", amount: 150.00 }
    ],
    status: "Unpaid",
    date: "2025-04-02",
  },
  {
    id: "B-002",
    patientId: "P-002",
    patientName: "Maria Garcia",
    amount: 175.50,
    items: [
      { description: "Consultation", amount: 100.00 },
      { description: "X-Ray", amount: 75.50 }
    ],
    status: "Paid",
    date: "2025-04-03",
  },
  {
    id: "B-003",
    patientId: "P-003",
    patientName: "Robert Wilson",
    amount: 1200.75,
    items: [
      { description: "Surgery", amount: 950.00 },
      { description: "Medication", amount: 150.75 },
      { description: "Follow-up", amount: 100.00 }
    ],
    status: "Partially Paid",
    date: "2025-03-28",
  },
  {
    id: "B-004",
    patientId: "P-004",
    patientName: "Emma Thompson",
    amount: 80.00,
    items: [
      { description: "Pediatric Consultation", amount: 80.00 }
    ],
    status: "Unpaid",
    date: "2025-04-04",
  },
];

// Component for viewing bill details
const BillDetails = ({ bill }: { bill: any }) => {
  const [paymentAmount, setPaymentAmount] = useState(bill.amount.toString());
  
  const handlePayment = () => {
    toast.success(`Payment of $${paymentAmount} processed for ${bill.patientName}`);
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="font-medium text-lg">{bill.patientName}</h3>
          <p className="text-sm text-gray-500">Bill ID: {bill.id}</p>
          <p className="text-sm text-gray-500">Date: {bill.date}</p>
        </div>
        <Badge
          variant="outline"
          className={
            bill.status === "Paid"
              ? "bg-green-100 text-green-800"
              : bill.status === "Unpaid"
                ? "bg-red-100 text-red-800"
                : "bg-yellow-100 text-yellow-800"
          }
        >
          {bill.status}
        </Badge>
      </div>
      
      <div className="border rounded-md">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Description</TableHead>
              <TableHead className="text-right">Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {bill.items.map((item: any, index: number) => (
              <TableRow key={index}>
                <TableCell>{item.description}</TableCell>
                <TableCell className="text-right">${item.amount.toFixed(2)}</TableCell>
              </TableRow>
            ))}
            <TableRow>
              <TableCell className="font-bold">Total</TableCell>
              <TableCell className="text-right font-bold">${bill.amount.toFixed(2)}</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
      
      {bill.status !== "Paid" && (
        <div className="space-y-3 pt-2 border-t">
          <h4 className="font-medium">Process Payment</h4>
          <div className="flex items-center gap-2">
            <Input 
              type="number" 
              min="0" 
              step="0.01" 
              value={paymentAmount} 
              onChange={(e) => setPaymentAmount(e.target.value)} 
            />
            <Button onClick={handlePayment}>
              <CreditCard className="mr-2 h-4 w-4" /> Pay
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

// Component for creating a new bill
const NewBillForm = ({ onSuccess }: { onSuccess: () => void }) => {
  const [patientId, setPatientId] = useState("");
  const [items, setItems] = useState([{ description: "", amount: "" }]);

  const handleAddItem = () => {
    setItems([...items, { description: "", amount: "" }]);
  };

  const handleRemoveItem = (index: number) => {
    const newItems = [...items];
    newItems.splice(index, 1);
    setItems(newItems);
  };

  const handleItemChange = (index: number, field: string, value: string) => {
    const newItems = [...items];
    newItems[index] = { ...newItems[index], [field]: value };
    setItems(newItems);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Bill created successfully");
    onSuccess();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <label className="text-sm font-medium">Patient ID</label>
        <Input 
          value={patientId}
          onChange={(e) => setPatientId(e.target.value)}
          placeholder="Enter patient ID"
          required
        />
      </div>
      
      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <label className="text-sm font-medium">Bill Items</label>
          <Button type="button" variant="outline" size="sm" onClick={handleAddItem}>
            Add Item
          </Button>
        </div>
        
        {items.map((item, index) => (
          <div key={index} className="flex gap-2 items-center">
            <Input
              placeholder="Description"
              value={item.description}
              onChange={(e) => handleItemChange(index, "description", e.target.value)}
              className="flex-grow"
              required
            />
            <Input
              type="number"
              min="0"
              step="0.01"
              placeholder="Amount"
              value={item.amount}
              onChange={(e) => handleItemChange(index, "amount", e.target.value)}
              className="w-24"
              required
            />
            {items.length > 1 && (
              <Button 
                type="button" 
                variant="ghost" 
                size="icon"
                onClick={() => handleRemoveItem(index)}
              >
                <XCircle className="h-4 w-4 text-red-500" />
              </Button>
            )}
          </div>
        ))}
      </div>
      
      <div className="flex justify-end space-x-2">
        <Button type="submit">Create Bill</Button>
      </div>
    </form>
  );
};

const Billing: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBill, setSelectedBill] = useState<any>(null);
  const [isViewingBill, setIsViewingBill] = useState(false);
  const [isCreatingBill, setIsCreatingBill] = useState(false);

  // Filter bills based on search term
  const filteredBills = BILLS.filter(bill => 
    bill.patientName.toLowerCase().includes(searchTerm.toLowerCase()) || 
    bill.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
    bill.patientId.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleBillCreationSuccess = () => {
    setIsCreatingBill(false);
    // In a real app, we would refetch bills
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Billing Management</h1>
          <p className="text-muted-foreground">
            Process payments and manage billing records
          </p>
        </div>
        <Dialog open={isCreatingBill} onOpenChange={setIsCreatingBill}>
          <DialogTrigger asChild>
            <Button>
              <DollarSign className="mr-2 h-4 w-4" /> Create New Bill
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[550px]">
            <DialogHeader>
              <DialogTitle>Create New Bill</DialogTitle>
            </DialogHeader>
            <NewBillForm onSuccess={handleBillCreationSuccess} />
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex items-center space-x-2">
        <div className="relative flex-1">
          <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search bills by ID or patient name..."
            className="pl-8"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Button variant="outline" size="icon">
          <Filter className="h-4 w-4" />
        </Button>
      </div>

      <Tabs defaultValue="all" className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="all">All Bills</TabsTrigger>
          <TabsTrigger value="unpaid">Unpaid</TabsTrigger>
          <TabsTrigger value="paid">Paid</TabsTrigger>
          <TabsTrigger value="partial">Partially Paid</TabsTrigger>
        </TabsList>

        <TabsContent value="all">
          <BillingTable 
            bills={filteredBills} 
            onViewBill={(bill) => {
              setSelectedBill(bill);
              setIsViewingBill(true);
            }} 
          />
        </TabsContent>
        
        <TabsContent value="unpaid">
          <BillingTable 
            bills={filteredBills.filter(bill => bill.status === "Unpaid")} 
            onViewBill={(bill) => {
              setSelectedBill(bill);
              setIsViewingBill(true);
            }} 
          />
        </TabsContent>
        
        <TabsContent value="paid">
          <BillingTable 
            bills={filteredBills.filter(bill => bill.status === "Paid")} 
            onViewBill={(bill) => {
              setSelectedBill(bill);
              setIsViewingBill(true);
            }} 
          />
        </TabsContent>
        
        <TabsContent value="partial">
          <BillingTable 
            bills={filteredBills.filter(bill => bill.status === "Partially Paid")} 
            onViewBill={(bill) => {
              setSelectedBill(bill);
              setIsViewingBill(true);
            }} 
          />
        </TabsContent>
      </Tabs>

      <Dialog open={isViewingBill} onOpenChange={setIsViewingBill}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Bill Details</DialogTitle>
          </DialogHeader>
          {selectedBill && <BillDetails bill={selectedBill} />}
        </DialogContent>
      </Dialog>
    </div>
  );
};

// Billing Table Component
const BillingTable = ({ bills, onViewBill }: { bills: any[], onViewBill: (bill: any) => void }) => {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-xl flex items-center">
          <FileText className="mr-2 h-5 w-5 text-primary" /> Billing Records
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Bill ID</TableHead>
              <TableHead>Patient</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {bills.length > 0 ? (
              bills.map((bill) => (
                <TableRow key={bill.id}>
                  <TableCell>{bill.id}</TableCell>
                  <TableCell>{bill.patientName}</TableCell>
                  <TableCell>{bill.date}</TableCell>
                  <TableCell>${bill.amount.toFixed(2)}</TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={
                        bill.status === "Paid"
                          ? "bg-green-100 text-green-800 hover:bg-green-100"
                          : bill.status === "Unpaid"
                            ? "bg-red-100 text-red-800 hover:bg-red-100"
                            : "bg-yellow-100 text-yellow-800 hover:bg-yellow-100"
                      }
                    >
                      {bill.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => onViewBill(bill)}
                    >
                      View
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-8">No billing records found</TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
};

export default Billing;
