import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Search,
  MapPin,
  Star,
  Clock,
  Calendar,
  Filter,
  Heart,
  Brain,
  Eye,
  Bone,
  Stethoscope,
  Baby,
  User,
  CheckCircle,
  Users,
  Timer,
  BookOpen,
  Phone,
} from "lucide-react";

export default function BookDoctor() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSpecialty, setSelectedSpecialty] = useState("all");
  const [selectedLocation, setSelectedLocation] = useState("all");
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0],
  );
  const [isBookingDialogOpen, setIsBookingDialogOpen] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState<any>(null);
  const [selectedSlot, setSelectedSlot] = useState<any>(null);
  const [patientDetails, setPatientDetails] = useState({
    name: "",
    phone: "",
    email: "",
    reason: "",
    emergencyContact: "",
  });

  const specialties = [
    { id: "cardiology", name: "Cardiology", icon: Heart, count: 12 },
    { id: "neurology", name: "Neurology", icon: Brain, count: 8 },
    { id: "ophthalmology", name: "Ophthalmology", icon: Eye, count: 6 },
    { id: "orthopedics", name: "Orthopedics", icon: Bone, count: 10 },
    { id: "general", name: "General Medicine", icon: Stethoscope, count: 15 },
    { id: "pediatrics", name: "Pediatrics", icon: Baby, count: 7 },
  ];

  const doctors = [
    {
      id: 1,
      name: "Dr. Anjali Sharma",
      specialty: "Cardiology",
      rating: 4.9,
      reviews: 127,
      experience: "15+ years",
      location: "Apollo Hospitals, Delhi",
      availableSlots: [
        { time: "9:00 AM", available: 5, total: 10, waitingTime: "15 min" },
        { time: "11:00 AM", available: 3, total: 8, waitingTime: "20 min" },
        { time: "2:00 PM", available: 7, total: 12, waitingTime: "10 min" },
        { time: "4:00 PM", available: 2, total: 6, waitingTime: "25 min" },
      ],
      nextAvailable: "2024-01-15",
      consultationFee: "₹1500",
      image: "/placeholder.svg",
      qualifications: ["MD Cardiology", "DM Cardiology"],
      languages: ["English", "Hindi"],
      onlineConsultation: true,
      maxPatientsPerSlot: 12,
      averageConsultationTime: "20 min",
    },
    {
      id: 2,
      name: "Dr. Rajesh Kumar",
      specialty: "General Medicine",
      rating: 4.8,
      reviews: 89,
      experience: "12+ years",
      location: "Fortis Hospital, Mumbai",
      availableSlots: [
        { time: "10:00 AM", available: 4, total: 8, waitingTime: "18 min" },
        { time: "1:00 PM", available: 6, total: 10, waitingTime: "12 min" },
        { time: "3:00 PM", available: 1, total: 6, waitingTime: "30 min" },
      ],
      nextAvailable: "2024-01-16",
      consultationFee: "₹1200",
      image: "/placeholder.svg",
      qualifications: ["MD Internal Medicine", "MRCP"],
      languages: ["English", "Marathi", "Hindi"],
      onlineConsultation: true,
      maxPatientsPerSlot: 10,
      averageConsultationTime: "25 min",
    },
    {
      id: 3,
      name: "Dr. Priya Patel",
      specialty: "Pediatrics",
      rating: 4.9,
      reviews: 156,
      experience: "10+ years",
      location: "Rainbow Children's Hospital, Bangalore",
      availableSlots: ["9:30 AM", "11:30 AM", "2:30 PM"],
      nextAvailable: "2024-01-17",
      consultationFee: "₹1000",
      image: "/placeholder.svg",
      qualifications: ["MD Pediatrics", "DNB Pediatrics"],
      languages: ["English", "Kannada", "Hindi"],
    },
    {
      id: 4,
      name: "Dr. Vikram Singh",
      specialty: "Orthopedics",
      rating: 4.7,
      reviews: 94,
      experience: "18+ years",
      location: "Max Super Speciality Hospital, Delhi",
      availableSlots: ["8:00 AM", "10:00 AM", "3:00 PM"],
      nextAvailable: "2024-01-18",
      consultationFee: "₹2000",
      image: "/placeholder.svg",
      qualifications: ["MS Orthopedics", "Fellowship Joint Replacement"],
      languages: ["English", "Hindi", "Punjabi"],
    },
    {
      id: 5,
      name: "Dr. Meera Reddy",
      specialty: "Neurology",
      rating: 4.9,
      reviews: 78,
      experience: "14+ years",
      location: "KIMS Hospital, Hyderabad",
      availableSlots: ["9:00 AM", "1:00 PM", "4:00 PM"],
      nextAvailable: "2024-01-19",
      consultationFee: "₹2500",
      image: "/placeholder.svg",
      qualifications: ["DM Neurology", "MD General Medicine"],
      languages: ["English", "Telugu", "Hindi"],
    },
    {
      id: 6,
      name: "Dr. Amit Desai",
      specialty: "Ophthalmology",
      rating: 4.8,
      reviews: 112,
      experience: "16+ years",
      location: "Sankara Nethralaya, Chennai",
      availableSlots: ["8:30 AM", "11:00 AM", "2:00 PM"],
      nextAvailable: "2024-01-20",
      consultationFee: "₹1800",
      image: "/placeholder.svg",
      qualifications: ["MS Ophthalmology", "FRCS"],
      languages: ["English", "Tamil", "Hindi"],
    },
  ];

  const filteredDoctors = doctors.filter((doctor) => {
    const matchesSearch =
      doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpecialty =
      selectedSpecialty === "all" ||
      doctor.specialty.toLowerCase().includes(selectedSpecialty);
    const matchesLocation =
      selectedLocation === "all" ||
      doctor.location.toLowerCase().includes(selectedLocation);

    return matchesSearch && matchesSpecialty && matchesLocation;
  });

  const handleBookAppointment = (doctor: any, slot: string) => {
    console.log("Booking appointment with:", doctor.name, "at", slot);
    // In a real app, this would make an API call
    alert(
      `Appointment booked with ${doctor.name} at ${slot} on ${doctor.nextAvailable}`,
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <Header isAuthenticated={true} userType="patient" userName="John Doe" />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Find & Book Doctors
          </h1>
          <p className="text-muted-foreground">
            Connect with qualified healthcare professionals
          </p>
        </div>

        {/* Search and Filters */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search doctors or specialties..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>

              <Select
                value={selectedSpecialty}
                onValueChange={setSelectedSpecialty}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select Specialty" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Specialties</SelectItem>
                  {specialties.map((specialty) => (
                    <SelectItem key={specialty.id} value={specialty.id}>
                      {specialty.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select
                value={selectedLocation}
                onValueChange={setSelectedLocation}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select Location" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Locations</SelectItem>
                  <SelectItem value="delhi">Delhi</SelectItem>
                  <SelectItem value="mumbai">Mumbai</SelectItem>
                  <SelectItem value="bangalore">Bangalore</SelectItem>
                  <SelectItem value="hyderabad">Hyderabad</SelectItem>
                  <SelectItem value="chennai">Chennai</SelectItem>
                </SelectContent>
              </Select>

              <Button variant="outline" className="flex items-center gap-2">
                <Filter className="h-4 w-4" />
                More Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Specialties Sidebar */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Browse by Specialty</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {specialties.map((specialty) => (
                  <div
                    key={specialty.id}
                    className={`flex items-center justify-between p-3 rounded-lg cursor-pointer transition-colors ${
                      selectedSpecialty === specialty.id
                        ? "bg-health-primary text-white"
                        : "hover:bg-accent"
                    }`}
                    onClick={() => setSelectedSpecialty(specialty.id)}
                  >
                    <div className="flex items-center space-x-3">
                      <specialty.icon className="h-5 w-5" />
                      <span className="font-medium">{specialty.name}</span>
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {specialty.count}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Doctors List */}
          <div className="lg:col-span-3">
            <div className="flex items-center justify-between mb-6">
              <p className="text-muted-foreground">
                Showing {filteredDoctors.length} doctors
              </p>
              <Select defaultValue="rating">
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="rating">Highest Rated</SelectItem>
                  <SelectItem value="experience">Most Experienced</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="availability">
                    Earliest Available
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-6">
              {filteredDoctors.map((doctor) => (
                <Card key={doctor.id} className="overflow-hidden">
                  <CardContent className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {/* Doctor Info */}
                      <div className="md:col-span-2">
                        <div className="flex items-start space-x-4">
                          <div className="w-20 h-20 bg-health-primary/10 rounded-full flex items-center justify-center">
                            <User className="h-10 w-10 text-health-primary" />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-xl font-semibold text-foreground">
                              {doctor.name}
                            </h3>
                            <p className="text-health-primary font-medium">
                              {doctor.specialty}
                            </p>
                            <div className="flex items-center space-x-4 mt-2 text-sm text-muted-foreground">
                              <div className="flex items-center space-x-1">
                                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                                <span>{doctor.rating}</span>
                                <span>({doctor.reviews} reviews)</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <Clock className="h-4 w-4" />
                                <span>{doctor.experience}</span>
                              </div>
                            </div>
                            <div className="flex items-center space-x-1 mt-1 text-sm text-muted-foreground">
                              <MapPin className="h-4 w-4" />
                              <span>{doctor.location}</span>
                            </div>

                            {/* Qualifications */}
                            <div className="flex flex-wrap gap-1 mt-3">
                              {doctor.qualifications.map((qual, index) => (
                                <Badge
                                  key={index}
                                  variant="outline"
                                  className="text-xs"
                                >
                                  {qual}
                                </Badge>
                              ))}
                            </div>

                            {/* Languages */}
                            <div className="mt-2">
                              <span className="text-sm text-muted-foreground">
                                Languages:{" "}
                              </span>
                              <span className="text-sm text-foreground">
                                {doctor.languages.join(", ")}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Enhanced Booking Section */}
                      <div className="border-l pl-6">
                        <div className="text-center mb-4">
                          <div className="text-2xl font-bold text-health-primary">
                            {doctor.consultationFee}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            Consultation Fee
                          </div>
                          {doctor.onlineConsultation && (
                            <Badge className="mt-1 bg-green-100 text-green-800">
                              Online Available
                            </Badge>
                          )}
                        </div>

                        <div className="space-y-4">
                          <div>
                            <p className="text-sm font-medium text-foreground mb-2">
                              Next Available:
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {doctor.nextAvailable}
                            </p>
                          </div>

                          <div>
                            <p className="text-sm font-medium text-foreground mb-2">
                              Today's Slots:
                            </p>
                            <div className="space-y-2">
                              {doctor.availableSlots
                                .slice(0, 3)
                                .map((slot, index) => (
                                  <div
                                    key={index}
                                    className="flex items-center justify-between p-2 border rounded-lg hover:bg-muted/50 transition-colors"
                                  >
                                    <div className="flex-1">
                                      <div className="font-medium text-sm">
                                        {slot.time}
                                      </div>
                                      <div className="text-xs text-muted-foreground">
                                        {slot.available}/{slot.total} slots •
                                        Wait: {slot.waitingTime}
                                      </div>
                                    </div>
                                    <Button
                                      size="sm"
                                      variant={
                                        slot.available > 0
                                          ? "default"
                                          : "secondary"
                                      }
                                      disabled={slot.available === 0}
                                      onClick={() => {
                                        setSelectedDoctor(doctor);
                                        setSelectedSlot(slot);
                                        setIsBookingDialogOpen(true);
                                      }}
                                      className="ml-2"
                                    >
                                      {slot.available > 0 ? "Book" : "Full"}
                                    </Button>
                                  </div>
                                ))}
                            </div>
                          </div>

                          <div className="text-xs text-muted-foreground space-y-1">
                            <div className="flex items-center gap-1">
                              <Timer className="h-3 w-3" />
                              <span>
                                Avg. consultation:{" "}
                                {doctor.averageConsultationTime}
                              </span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Users className="h-3 w-3" />
                              <span>
                                Max {doctor.maxPatientsPerSlot} patients per
                                slot
                              </span>
                            </div>
                          </div>

                          <Button variant="outline" className="w-full">
                            <BookOpen className="mr-2 h-4 w-4" />
                            View Full Schedule
                          </Button>

                          <Button variant="outline" className="w-full">
                            View Profile
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredDoctors.length === 0 && (
              <div className="text-center py-12">
                <User className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium text-foreground mb-2">
                  No doctors found
                </h3>
                <p className="text-muted-foreground">
                  Try adjusting your search criteria or filters
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Enhanced Booking Dialog */}
      <Dialog open={isBookingDialogOpen} onOpenChange={setIsBookingDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Book Appointment</DialogTitle>
            <DialogDescription>
              Booking with {selectedDoctor?.name} at {selectedSlot?.time}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            {/* Slot Information */}
            <div className="p-4 bg-muted rounded-lg">
              <div className="flex justify-between items-center mb-2">
                <span className="font-medium">Selected Slot</span>
                <Badge variant="outline">
                  {selectedSlot?.available}/{selectedSlot?.total} available
                </Badge>
              </div>
              <div className="text-sm text-muted-foreground space-y-1">
                <p>🕐 Time: {selectedSlot?.time}</p>
                <p>📅 Date: {selectedDate}</p>
                <p>⏱️ Expected wait: {selectedSlot?.waitingTime}</p>
                <p>💰 Fee: {selectedDoctor?.consultationFee}</p>
              </div>
            </div>

            {/* Patient Details Form */}
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    value={patientDetails.name}
                    onChange={(e) =>
                      setPatientDetails((prev) => ({
                        ...prev,
                        name: e.target.value,
                      }))
                    }
                    placeholder="Enter your full name"
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={patientDetails.phone}
                    onChange={(e) =>
                      setPatientDetails((prev) => ({
                        ...prev,
                        phone: e.target.value,
                      }))
                    }
                    placeholder="Enter phone number"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  value={patientDetails.email}
                  onChange={(e) =>
                    setPatientDetails((prev) => ({
                      ...prev,
                      email: e.target.value,
                    }))
                  }
                  placeholder="Enter email address"
                />
              </div>

              <div>
                <Label htmlFor="reason">Reason for Visit *</Label>
                <Textarea
                  id="reason"
                  value={patientDetails.reason}
                  onChange={(e) =>
                    setPatientDetails((prev) => ({
                      ...prev,
                      reason: e.target.value,
                    }))
                  }
                  placeholder="Brief description of your symptoms or reason for consultation"
                  rows={3}
                />
              </div>

              <div>
                <Label htmlFor="emergency">Emergency Contact</Label>
                <Input
                  id="emergency"
                  value={patientDetails.emergencyContact}
                  onChange={(e) =>
                    setPatientDetails((prev) => ({
                      ...prev,
                      emergencyContact: e.target.value,
                    }))
                  }
                  placeholder="Emergency contact number"
                />
              </div>
            </div>

            {/* Consultation Type */}
            <div className="space-y-2">
              <Label>Consultation Type</Label>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="flex-1">
                  🏥 In-Person
                </Button>
                {selectedDoctor?.onlineConsultation && (
                  <Button variant="outline" size="sm" className="flex-1">
                    💻 Online
                  </Button>
                )}
              </div>
            </div>
          </div>

          <div className="flex justify-end space-x-2">
            <Button
              variant="outline"
              onClick={() => setIsBookingDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button
              onClick={() => {
                // Handle booking confirmation
                console.log("Booking confirmed:", {
                  selectedDoctor,
                  selectedSlot,
                  patientDetails,
                });
                alert(
                  `Appointment booked successfully!\n\nPatient Number: #${Math.floor(Math.random() * 1000) + 1}\nExpected wait time: ${selectedSlot?.waitingTime}\n\nYou will receive SMS/Email confirmation shortly.`,
                );
                setIsBookingDialogOpen(false);
              }}
              className="bg-health-primary hover:bg-health-primary/90"
            >
              Confirm Booking
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
}
