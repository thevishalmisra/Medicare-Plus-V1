import { useState } from "react";
import { api, errorMessage } from "@/lib/api";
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
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Search,
  MapPin,
  Star,
  Clock,
  Phone,
  Heart,
  User,
  Users,
  Shield,
  Award,
  Calendar,
  DollarSign,
  MessageSquare,
  CheckCircle,
  Filter,
  Stethoscope,
  Home,
  Hospital,
  Baby,
  UserCheck,
} from "lucide-react";

export default function HireNurse() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState("all");
  const [selectedLocation, setSelectedLocation] = useState("all");
  const [selectedAvailability, setSelectedAvailability] = useState("all");
  const [isContactDialogOpen, setIsContactDialogOpen] = useState(false);
  const [selectedCaregiver, setSelectedCaregiver] = useState<any>(null);
  const [contactDetails, setContactDetails] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    requirements: "",
    duration: "",
    urgency: "",
  });

  const caregiverTypes = [
    { id: "nurse", name: "Registered Nurses", icon: Stethoscope, count: 24 },
    {
      id: "assistant",
      name: "Healthcare Assistants",
      icon: UserCheck,
      count: 18,
    },
    { id: "home-care", name: "Home Care Aides", icon: Home, count: 32 },
    {
      id: "elderly-care",
      name: "Elderly Care Specialists",
      icon: Heart,
      count: 15,
    },
    { id: "pediatric", name: "Pediatric Nurses", icon: Baby, count: 12 },
    { id: "therapy", name: "Physical Therapists", icon: Users, count: 9 },
  ];

  const caregivers = [
    {
      id: 1,
      name: "Priya Sharma, RN",
      type: "Registered Nurse",
      specialty: "ICU & Critical Care",
      rating: 4.9,
      reviews: 156,
      experience: "8+ years",
      location: "South Delhi",
      hourlyRate: "₹450-650",
      availability: "Full-time",
      verified: true,
      languages: ["English", "Hindi"],
      certifications: ["BLS", "ACLS", "ICU Certified"],
      services: [
        "Medication Management",
        "Wound Care",
        "IV Therapy",
        "Patient Monitoring",
      ],
      image: "/placeholder.svg",
      responseTime: "< 2 hours",
      totalHours: "2,400+",
      backgroundCheck: true,
    },
    {
      id: 2,
      name: "Rahul Verma, CNA",
      type: "Healthcare Assistant",
      specialty: "Elderly Care & Mobility",
      rating: 4.8,
      reviews: 89,
      experience: "5+ years",
      location: "Andheri, Mumbai",
      hourlyRate: "₹250-350",
      availability: "Part-time",
      verified: true,
      languages: ["English", "Hindi", "Marathi"],
      certifications: ["CNA", "CPR Certified"],
      services: [
        "Personal Care",
        "Mobility Assistance",
        "Companionship",
        "Light Housekeeping",
      ],
      image: "/placeholder.svg",
      responseTime: "< 4 hours",
      totalHours: "1,800+",
      backgroundCheck: true,
    },
    {
      id: 3,
      name: "Anjali Gupta, LPN",
      type: "Licensed Practical Nurse",
      specialty: "Home Healthcare & Recovery",
      rating: 4.9,
      reviews: 124,
      experience: "6+ years",
      location: "Koramangala, Bangalore",
      hourlyRate: "₹350-500",
      availability: "Full-time",
      verified: true,
      languages: ["English", "Hindi", "Kannada"],
      certifications: ["LPN License", "Home Health Certified", "Wound Care"],
      services: [
        "Post-Surgery Care",
        "Chronic Disease Management",
        "Medication Administration",
        "Health Monitoring",
      ],
      image: "/placeholder.svg",
      responseTime: "< 1 hour",
      totalHours: "3,200+",
      backgroundCheck: true,
    },
    {
      id: 4,
      name: "Ramesh Iyer, PTA",
      type: "Physical Therapist Assistant",
      specialty: "Rehabilitation & Mobility",
      rating: 4.7,
      reviews: 67,
      experience: "4+ years",
      location: "T Nagar, Chennai",
      hourlyRate: "₹400-550",
      availability: "Part-time",
      verified: true,
      languages: ["English", "Tamil"],
      certifications: [
        "PTA License",
        "Manual Therapy",
        "Sports Rehabilitation",
      ],
      services: [
        "Physical Therapy",
        "Exercise Programs",
        "Pain Management",
        "Mobility Training",
      ],
      image: "/placeholder.svg",
      responseTime: "< 3 hours",
      totalHours: "1,600+",
      backgroundCheck: true,
    },
    {
      id: 5,
      name: "Neha Patel, RN",
      type: "Pediatric Nurse",
      specialty: "Child Care & Development",
      rating: 4.9,
      reviews: 98,
      experience: "7+ years",
      location: "Banjara Hills, Hyderabad",
      hourlyRate: "₹500-700",
      availability: "Full-time",
      verified: true,
      languages: ["English", "Hindi", "Telugu"],
      certifications: ["Pediatric Advanced Life Support", "NICU Certified"],
      services: [
        "Pediatric Care",
        "Newborn Care",
        "Developmental Support",
        "Family Education",
      ],
      image: "/placeholder.svg",
      responseTime: "< 2 hours",
      totalHours: "2,800+",
      backgroundCheck: true,
    },
    {
      id: 6,
      name: "Vikram Singh, HHA",
      type: "Home Health Aide",
      specialty: "Daily Living Assistance",
      rating: 4.6,
      reviews: 45,
      experience: "3+ years",
      location: "Vasant Kunj, Delhi",
      hourlyRate: "₹200-300",
      availability: "Full-time",
      verified: true,
      languages: ["English", "Hindi", "Punjabi"],
      certifications: ["HHA Certification", "First Aid", "CPR"],
      services: [
        "Personal Hygiene",
        "Meal Preparation",
        "Transportation",
        "Light Housekeeping",
      ],
      image: "/placeholder.svg",
      responseTime: "< 6 hours",
      totalHours: "1,200+",
      backgroundCheck: true,
    },
  ];

  const filteredCaregivers = caregivers.filter((caregiver) => {
    const matchesSearch =
      caregiver.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      caregiver.specialty.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType =
      selectedType === "all" ||
      caregiver.type.toLowerCase().includes(selectedType);
    const matchesLocation =
      selectedLocation === "all" ||
      caregiver.location.toLowerCase().includes(selectedLocation);
    const matchesAvailability =
      selectedAvailability === "all" ||
      caregiver.availability.toLowerCase().includes(selectedAvailability);

    return (
      matchesSearch && matchesType && matchesLocation && matchesAvailability
    );
  });

  const handleContactCaregiver = (caregiver: any) => {
    setSelectedCaregiver(caregiver);
    setIsContactDialogOpen(true);
  };

  const handleSendMessage = async () => {
    if (!selectedCaregiver) return;
    try {
      const request = await api<{ id: string }>("/caregiver-requests", "POST", {
        ...contactDetails,
        caregiver: selectedCaregiver.name,
      });
      alert(`Request recorded for this session. Reference: ${request.id}. No message was sent to the caregiver.`);
    } catch (error) {
      alert(errorMessage(error));
      return;
    }
    setIsContactDialogOpen(false);
    setContactDetails({
      name: "",
      phone: "",
      email: "",
      address: "",
      requirements: "",
      duration: "",
      urgency: "",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Find Caregiver Support
          </h1>
          <p className="text-muted-foreground">
            Find qualified healthcare professionals for home care and assistance
          </p>
        </div>

        {/* Search and Filters */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search caregivers..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>

              <Select value={selectedType} onValueChange={setSelectedType}>
                <SelectTrigger>
                  <SelectValue placeholder="Caregiver Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="nurse">Nurses</SelectItem>
                  <SelectItem value="assistant">
                    Healthcare Assistants
                  </SelectItem>
                  <SelectItem value="home-care">Home Care Aides</SelectItem>
                  <SelectItem value="therapy">Therapists</SelectItem>
                </SelectContent>
              </Select>

              <Select
                value={selectedLocation}
                onValueChange={setSelectedLocation}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Location" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Areas</SelectItem>
                  <SelectItem value="delhi">Delhi</SelectItem>
                  <SelectItem value="mumbai">Mumbai</SelectItem>
                  <SelectItem value="bangalore">Bangalore</SelectItem>
                  <SelectItem value="chennai">Chennai</SelectItem>
                  <SelectItem value="hyderabad">Hyderabad</SelectItem>
                </SelectContent>
              </Select>

              <Select
                value={selectedAvailability}
                onValueChange={setSelectedAvailability}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Availability" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Any Availability</SelectItem>
                  <SelectItem value="full-time">Full-time</SelectItem>
                  <SelectItem value="part-time">Part-time</SelectItem>
                  <SelectItem value="on-call">On-call</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Types Sidebar */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Caregiver Types</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {caregiverTypes.map((type) => (
                  <div
                    key={type.id}
                    className={`flex items-center justify-between p-3 rounded-lg cursor-pointer transition-colors hover-lift ${
                      selectedType === type.id
                        ? "bg-health-primary text-white"
                        : "hover:bg-muted"
                    }`}
                    onClick={() => setSelectedType(type.id)}
                  >
                    <div className="flex items-center space-x-3">
                      <type.icon className="h-5 w-5" />
                      <span className="font-medium text-sm">{type.name}</span>
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {type.count}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Platform Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Verified Caregivers</span>
                  <span className="font-semibold">110+</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Average Response Time</span>
                  <span className="font-semibold">&lt; 3 hours</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Background Checked</span>
                  <span className="font-semibold">100%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Satisfaction Rate</span>
                  <span className="font-semibold text-green-600">98.5%</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Caregivers List */}
          <div className="lg:col-span-3">
            <div className="flex items-center justify-between mb-6">
              <p className="text-muted-foreground">
                Showing {filteredCaregivers.length} caregivers
              </p>
              <Select defaultValue="rating">
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="rating">Highest Rated</SelectItem>
                  <SelectItem value="experience">Most Experienced</SelectItem>
                  <SelectItem value="response">Fastest Response</SelectItem>
                  <SelectItem value="rate-low">Rate: Low to High</SelectItem>
                  <SelectItem value="rate-high">Rate: High to Low</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-6">
              {filteredCaregivers.map((caregiver) => (
                <Card
                  key={caregiver.id}
                  className="overflow-hidden hover-lift glass-morphism"
                >
                  <CardContent className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {/* Caregiver Info */}
                      <div className="md:col-span-2">
                        <div className="flex items-start space-x-4">
                          <div className="w-16 h-16 bg-health-primary/10 rounded-full flex items-center justify-center">
                            <User className="h-8 w-8 text-health-primary" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="text-xl font-semibold text-foreground">
                                {caregiver.name}
                              </h3>
                              {caregiver.verified && (
                                <CheckCircle className="h-5 w-5 text-green-500" />
                              )}
                            </div>
                            <p className="text-health-primary font-medium">
                              {caregiver.type}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {caregiver.specialty}
                            </p>

                            <div className="flex items-center space-x-4 mt-2 text-sm text-muted-foreground">
                              <div className="flex items-center space-x-1">
                                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                                <span>{caregiver.rating}</span>
                                <span>({caregiver.reviews} reviews)</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <Clock className="h-4 w-4" />
                                <span>{caregiver.experience}</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <MapPin className="h-4 w-4" />
                                <span>{caregiver.location}</span>
                              </div>
                            </div>

                            {/* Certifications */}
                            <div className="flex flex-wrap gap-1 mt-3">
                              {caregiver.certifications.map((cert, index) => (
                                <Badge
                                  key={index}
                                  variant="outline"
                                  className="text-xs"
                                >
                                  {cert}
                                </Badge>
                              ))}
                            </div>

                            {/* Services */}
                            <div className="mt-3">
                              <p className="text-sm font-medium text-foreground mb-2">
                                Services:
                              </p>
                              <div className="flex flex-wrap gap-1">
                                {caregiver.services
                                  .slice(0, 4)
                                  .map((service, index) => (
                                    <Badge
                                      key={index}
                                      variant="secondary"
                                      className="text-xs"
                                    >
                                      {service}
                                    </Badge>
                                  ))}
                              </div>
                            </div>

                            {/* Additional Info */}
                            <div className="mt-3 text-xs text-muted-foreground space-y-1">
                              <div>
                                Languages: {caregiver.languages.join(", ")}
                              </div>
                              <div>
                                Total hours worked: {caregiver.totalHours}
                              </div>
                              <div className="flex items-center gap-1">
                                <Shield className="h-3 w-3" />
                                Background checked & verified
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Contact Section */}
                      <div className="border-l pl-6">
                        <div className="text-center mb-4">
                          <div className="text-2xl font-bold text-health-primary">
                            {caregiver.hourlyRate}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            per hour
                          </div>
                          <Badge
                            className={`mt-1 ${
                              caregiver.availability === "Full-time"
                                ? "bg-green-100 text-green-800"
                                : "bg-yellow-100 text-yellow-800"
                            }`}
                          >
                            {caregiver.availability}
                          </Badge>
                        </div>

                        <div className="space-y-3">
                          <div className="text-center">
                            <p className="text-sm font-medium text-foreground">
                              Response Time
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {caregiver.responseTime}
                            </p>
                          </div>

                          <Button
                            className="w-full bg-health-primary hover:bg-health-primary/90"
                            onClick={() => handleContactCaregiver(caregiver)}
                          >
                            <MessageSquare className="mr-2 h-4 w-4" />
                            Contact Now
                          </Button>

                          <Button variant="outline" className="w-full">
                            <Phone className="mr-2 h-4 w-4" />
                            Quick Call
                          </Button>

                          <Button variant="outline" className="w-full">
                            View Full Profile
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredCaregivers.length === 0 && (
              <div className="text-center py-12">
                <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium text-foreground mb-2">
                  No caregivers found
                </h3>
                <p className="text-muted-foreground">
                  Try adjusting your search criteria or filters
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Contact Dialog */}
      <Dialog open={isContactDialogOpen} onOpenChange={setIsContactDialogOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Contact Caregiver</DialogTitle>
            <DialogDescription>
              Send a message to {selectedCaregiver?.name} about your care needs
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            {/* Caregiver Summary */}
            <div className="p-4 bg-muted rounded-lg">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-health-primary/10 rounded-full flex items-center justify-center">
                  <User className="h-6 w-6 text-health-primary" />
                </div>
                <div>
                  <p className="font-medium">{selectedCaregiver?.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {selectedCaregiver?.type} • {selectedCaregiver?.hourlyRate}
                    /hr
                  </p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">
                Response time: {selectedCaregiver?.responseTime}
              </p>
            </div>

            {/* Contact Form */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="contact-name">Your Name *</Label>
                <Input
                  id="contact-name"
                  value={contactDetails.name}
                  onChange={(e) =>
                    setContactDetails((prev) => ({
                      ...prev,
                      name: e.target.value,
                    }))
                  }
                  placeholder="Enter your name"
                />
              </div>
              <div>
                <Label htmlFor="contact-phone">Phone Number *</Label>
                <Input
                  id="contact-phone"
                  value={contactDetails.phone}
                  onChange={(e) =>
                    setContactDetails((prev) => ({
                      ...prev,
                      phone: e.target.value,
                    }))
                  }
                  placeholder="Enter phone number"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="contact-email">Email Address</Label>
              <Input
                id="contact-email"
                type="email"
                value={contactDetails.email}
                onChange={(e) =>
                  setContactDetails((prev) => ({
                    ...prev,
                    email: e.target.value,
                  }))
                }
                placeholder="Enter email address"
              />
            </div>

            <div>
              <Label htmlFor="contact-address">Service Address *</Label>
              <Input
                id="contact-address"
                value={contactDetails.address}
                onChange={(e) =>
                  setContactDetails((prev) => ({
                    ...prev,
                    address: e.target.value,
                  }))
                }
                placeholder="Where will the care be provided?"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="duration">Duration Needed</Label>
                <Select
                  value={contactDetails.duration}
                  onValueChange={(value) =>
                    setContactDetails((prev) => ({ ...prev, duration: value }))
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select duration" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1-week">1 week</SelectItem>
                    <SelectItem value="2-4-weeks">2-4 weeks</SelectItem>
                    <SelectItem value="1-3-months">1-3 months</SelectItem>
                    <SelectItem value="6-months">6+ months</SelectItem>
                    <SelectItem value="ongoing">Ongoing</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="urgency">Urgency</Label>
                <Select
                  value={contactDetails.urgency}
                  onValueChange={(value) =>
                    setContactDetails((prev) => ({ ...prev, urgency: value }))
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select urgency" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="immediate">Immediate (24hrs)</SelectItem>
                    <SelectItem value="urgent">Urgent (2-3 days)</SelectItem>
                    <SelectItem value="soon">Soon (1 week)</SelectItem>
                    <SelectItem value="flexible">Flexible</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label htmlFor="requirements">Care Requirements *</Label>
              <Textarea
                id="requirements"
                value={contactDetails.requirements}
                onChange={(e) =>
                  setContactDetails((prev) => ({
                    ...prev,
                    requirements: e.target.value,
                  }))
                }
                placeholder="Describe the type of care needed, patient condition, specific requirements, etc."
                rows={4}
              />
            </div>
          </div>

          <div className="flex justify-end space-x-2">
            <Button
              variant="outline"
              onClick={() => setIsContactDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button
              onClick={handleSendMessage}
              className="bg-health-primary hover:bg-health-primary/90"
            >
              Send Message
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
}
