import { useState, useEffect } from "react";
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
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  Search,
  MapPin,
  Star,
  Phone,
  Clock,
  Navigation,
  Hospital,
  Ambulance,
  Heart,
  Brain,
  Eye,
  Bone,
  Baby,
  Shield,
  Users,
  Car,
  Wifi,
  Coffee,
  Camera,
  Activity,
  CheckCircle,
} from "lucide-react";

interface Hospital {
  id: string;
  name: string;
  address: string;
  distance: number;
  rating: number;
  reviews: number;
  phone: string;
  emergency: boolean;
  image: string;
  services: string[];
  specialties: string[];
  facilities: string[];
  doctors: number;
  beds: number;
  established: number;
  accreditation: string[];
  coordinates: { lat: number; lng: number };
  operatingHours: {
    weekdays: string;
    weekends: string;
    emergency: string;
  };
  insurance: string[];
  languages: string[];
}

export default function Hospitals() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedHospital, setSelectedHospital] = useState<Hospital | null>(
    null,
  );

  const [sortBy, setSortBy] = useState("distance");
  const [filterByService, setFilterByService] = useState("all");

  const hospitals: Hospital[] = [
    {
      id: "1",
      name: "Apollo Hospitals",
      address: "Indraprastha Estate, New Delhi",
      distance: 0.8,
      rating: 4.8,
      reviews: 2847,
      phone: "+91 11 2692 5858",
      emergency: true,
      image: "https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&q=80&w=800",
      services: [
        "Emergency Care",
        "Surgery",
        "ICU",
        "Maternity",
        "Pediatrics",
        "Cardiology",
        "Neurology",
        "Oncology",
        "Radiology",
        "Laboratory",
      ],
      specialties: [
        "Cardiac Surgery",
        "Neurosurgery",
        "Trauma Care",
        "Cancer Treatment",
        "Pediatric Care",
        "Women's Health",
      ],
      facilities: [
        "24/7 Emergency",
        "Parking Available",
        "WiFi",
        "Cafeteria",
        "Pharmacy",
        "MRI/CT Scan",
        "Blood Bank",
        "Ambulance Service",
      ],
      doctors: 156,
      beds: 320,
      established: 1987,
      accreditation: ["JCI", "NABH", "ISO 9001"],
      coordinates: { lat: 28.6139, lng: 77.2090 },
      operatingHours: {
        weekdays: "24/7",
        weekends: "24/7",
        emergency: "24/7",
      },
      insurance: ["Medicare", "Medicaid", "Blue Cross", "Aetna", "Cigna"],
      languages: ["English", "Spanish", "Mandarin", "Hindi"],
    },
    {
      id: "2",
      name: "Fortis Hospital",
      address: "Mulund West, Mumbai",
      distance: 1.2,
      rating: 4.6,
      reviews: 1923,
      phone: "+91 22 4365 4365",
      emergency: true,
      image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800",
      services: [
        "Emergency Care",
        "Surgery",
        "Orthopedics",
        "Rehabilitation",
        "Dermatology",
        "Psychiatry",
        "Endocrinology",
        "Gastroenterology",
      ],
      specialties: [
        "Orthopedic Surgery",
        "Sports Medicine",
        "Mental Health",
        "Diabetes Care",
        "Digestive Health",
      ],
      facilities: [
        "24/7 Emergency",
        "Valet Parking",
        "WiFi",
        "Chapel",
        "Gift Shop",
        "Physical Therapy",
        "Dialysis Center",
      ],
      doctors: 89,
      beds: 210,
      established: 1963,
      accreditation: ["JCI", "NABH"],
      coordinates: { lat: 19.0760, lng: 72.8777 },
      operatingHours: {
        weekdays: "6:00 AM - 10:00 PM",
        weekends: "8:00 AM - 8:00 PM",
        emergency: "24/7",
      },
      insurance: ["Medicare", "Blue Cross", "UnitedHealth", "Humana"],
      languages: ["English", "Spanish", "French"],
    },
    {
      id: "3",
      name: "Rainbow Children's Hospital",
      address: "Marathahalli, Bangalore",
      distance: 2.1,
      rating: 4.9,
      reviews: 1456,
      phone: "+91 80 2520 8888",
      emergency: true,
      image: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&q=80&w=800",
      services: [
        "Pediatric Emergency",
        "NICU",
        "Pediatric Surgery",
        "Child Psychology",
        "Vaccination",
        "Growth & Development",
      ],
      specialties: [
        "Pediatric Cardiology",
        "Pediatric Neurology",
        "Child Cancer Care",
        "Neonatal Care",
        "Pediatric Surgery",
      ],
      facilities: [
        "24/7 Pediatric Emergency",
        "Family Rooms",
        "Play Areas",
        "Ronald McDonald House",
        "Special Needs Support",
        "Child Life Services",
      ],
      doctors: 67,
      beds: 180,
      established: 1975,
      accreditation: ["JCI", "Magnet", "Baby-Friendly"],
      coordinates: { lat: 12.9716, lng: 77.5946 },
      operatingHours: {
        weekdays: "24/7",
        weekends: "24/7",
        emergency: "24/7",
      },
      insurance: ["Medicare", "Medicaid", "All Major Insurance"],
      languages: ["English", "Spanish", "ASL"],
    },
  ];



  const filteredAndSortedHospitals = hospitals
    .filter((hospital) => {
      const matchesSearch =
        hospital.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        hospital.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
        hospital.services.some((service) =>
          service.toLowerCase().includes(searchTerm.toLowerCase()),
        );

      const matchesService =
        filterByService === "all" ||
        hospital.services.some((service) =>
          service.toLowerCase().includes(filterByService.toLowerCase()),
        );

      return matchesSearch && matchesService;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "distance":
          return a.distance - b.distance;
        case "rating":
          return b.rating - a.rating;
        case "name":
          return a.name.localeCompare(b.name);
        default:
          return 0;
      }
    });

  const openDirections = (hospital: Hospital) => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${hospital.coordinates.lat},${hospital.coordinates.lng}`;
    window.open(url, "_blank");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-health-light via-white to-health-secondary/10 dark:from-gray-900 dark:via-gray-800 dark:to-health-primary/5">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-20 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-health-primary/10 via-transparent to-health-secondary/10" />
        <div className="container mx-auto px-6 relative">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-health-primary/10 rounded-2xl mb-6 animate-float">
              <Hospital className="h-8 w-8 text-health-primary" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-health-primary via-blue-600 to-health-secondary bg-clip-text text-transparent">
              Find Nearby Hospitals
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Discover quality healthcare facilities near you with detailed
              information about services, doctors, and facilities.
            </p>
          </div>

          {/* Search and Filters */}
          <div className="max-w-4xl mx-auto mb-8">
            <div className="glass-morphism p-6 rounded-2xl">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                  <Input
                    type="text"
                    placeholder="Search hospitals, services, or locations..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 h-12"
                  />
                </div>
                <Select
                  value={filterByService}
                  onValueChange={setFilterByService}
                >
                  <SelectTrigger className="w-full md:w-48 h-12">
                    <SelectValue placeholder="Filter by Service" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Services</SelectItem>
                    <SelectItem value="emergency">Emergency Care</SelectItem>
                    <SelectItem value="surgery">Surgery</SelectItem>
                    <SelectItem value="cardiology">Cardiology</SelectItem>
                    <SelectItem value="pediatrics">Pediatrics</SelectItem>
                    <SelectItem value="maternity">Maternity</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-full md:w-48 h-12">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="distance">Distance</SelectItem>
                    <SelectItem value="rating">Rating</SelectItem>
                    <SelectItem value="name">Name</SelectItem>
                  </SelectContent>
                </Select>

              </div>
            </div>
          </div>
        </div>
      </section>



      {/* Interactive Map Section */}
      <section className="py-8">
        <div className="container mx-auto px-6">
          <div className="rounded-2xl overflow-hidden shadow-lg border border-border/50 h-[400px] relative glass-morphism">
            <iframe
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(searchTerm || "Hospitals in India")}&t=&z=12&ie=UTF8&iwloc=&output=embed`}
            ></iframe>
          </div>
        </div>
      </section>

      {/* Hospital Listings */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="grid gap-8">
            {filteredAndSortedHospitals.map((hospital) => (
              <Card
                key={hospital.id}
                className="glass-morphism hover-lift overflow-hidden"
              >
                <div className="flex flex-col lg:flex-row">
                  {/* Hospital Image */}
                  <div className="lg:w-1/3 overflow-hidden">
                    {hospital.image.startsWith("http") ? (
                      <img
                        src={hospital.image}
                        alt={hospital.name}
                        className="w-full h-64 lg:h-full object-cover transition-transform duration-500 hover:scale-110"
                      />
                    ) : (
                      <div className="h-64 lg:h-full bg-gradient-to-br from-health-primary/20 to-health-secondary/20 flex items-center justify-center">
                        <Hospital className="h-16 w-16 text-health-primary/40" />
                      </div>
                    )}
                  </div>

                  {/* Hospital Details */}
                  <div className="lg:w-2/3 p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                            {hospital.name}
                          </h3>
                          {hospital.emergency && (
                            <Badge
                              variant="destructive"
                              className="animate-pulse"
                            >
                              <Ambulance className="h-3 w-3 mr-1" />
                              24/7 Emergency
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-center text-gray-600 dark:text-gray-300 mb-2">
                          <MapPin className="h-4 w-4 mr-2" />
                          {hospital.address}
                        </div>
                        <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                          <span className="flex items-center">
                            <Navigation className="h-4 w-4 mr-1" />
                            {hospital.distance} miles away
                          </span>
                          <span className="flex items-center">
                            <Star className="h-4 w-4 mr-1 fill-yellow-400 text-yellow-400" />
                            {hospital.rating} ({hospital.reviews} reviews)
                          </span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() =>
                            window.open(`tel:${hospital.phone}`, "_self")
                          }
                        >
                          <Phone className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => openDirections(hospital)}
                        >
                          <Navigation className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    {/* Services */}
                    <div className="mb-4">
                      <h4 className="font-semibold mb-2 text-gray-900 dark:text-white">
                        Key Services
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {hospital.services.slice(0, 6).map((service) => (
                          <Badge
                            key={service}
                            variant="secondary"
                            className="text-xs"
                          >
                            {service}
                          </Badge>
                        ))}
                        {hospital.services.length > 6 && (
                          <Badge variant="outline" className="text-xs">
                            +{hospital.services.length - 6} more
                          </Badge>
                        )}
                      </div>
                    </div>

                    {/* Quick Stats */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                      <div className="text-center p-2 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <Users className="h-5 w-5 mx-auto mb-1 text-health-primary" />
                        <div className="text-sm font-semibold">
                          {hospital.doctors}
                        </div>
                        <div className="text-xs text-gray-500">Doctors</div>
                      </div>
                      <div className="text-center p-2 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <Hospital className="h-5 w-5 mx-auto mb-1 text-health-primary" />
                        <div className="text-sm font-semibold">
                          {hospital.beds}
                        </div>
                        <div className="text-xs text-gray-500">Beds</div>
                      </div>
                      <div className="text-center p-2 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <Shield className="h-5 w-5 mx-auto mb-1 text-health-primary" />
                        <div className="text-sm font-semibold">
                          {hospital.accreditation.length}
                        </div>
                        <div className="text-xs text-gray-500">
                          Accreditations
                        </div>
                      </div>
                      <div className="text-center p-2 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <Clock className="h-5 w-5 mx-auto mb-1 text-health-primary" />
                        <div className="text-sm font-semibold">
                          {new Date().getFullYear() - hospital.established}
                        </div>
                        <div className="text-xs text-gray-500">Years</div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-3">
                      <Button
                        onClick={() => setSelectedHospital(hospital)}
                        className="bg-health-primary hover:bg-health-primary/90"
                      >
                        View Details
                      </Button>
                      <Button variant="outline">Book Appointment</Button>
                      <Button variant="outline">
                        <Phone className="h-4 w-4 mr-2" />
                        Call Now
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Hospital Details Dialog */}
      <Dialog
        open={!!selectedHospital}
        onOpenChange={() => setSelectedHospital(null)}
      >
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          {selectedHospital && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl flex items-center gap-2">
                  <Hospital className="h-6 w-6 text-health-primary" />
                  {selectedHospital.name}
                </DialogTitle>
                <DialogDescription>
                  Complete information about {selectedHospital.name}
                </DialogDescription>
              </DialogHeader>

              <Tabs defaultValue="overview" className="mt-6">
                <TabsList className="grid w-full grid-cols-5">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="services">Services</TabsTrigger>
                  <TabsTrigger value="facilities">Facilities</TabsTrigger>
                  <TabsTrigger value="doctors">Doctors</TabsTrigger>
                  <TabsTrigger value="contact">Contact</TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="font-semibold mb-3">
                        Hospital Information
                      </h3>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Established:</span>
                          <span>{selectedHospital.established}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Total Beds:</span>
                          <span>{selectedHospital.beds}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Total Doctors:</span>
                          <span>{selectedHospital.doctors}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Rating:</span>
                          <span className="flex items-center">
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 mr-1" />
                            {selectedHospital.rating} (
                            {selectedHospital.reviews} reviews)
                          </span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-3">Accreditations</h3>
                      <div className="flex flex-wrap gap-2">
                        {selectedHospital.accreditation.map((acc) => (
                          <Badge
                            key={acc}
                            className="bg-green-100 text-green-800"
                          >
                            <CheckCircle className="h-3 w-3 mr-1" />
                            {acc}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-3">Operating Hours</h3>
                    <div className="grid md:grid-cols-3 gap-4 text-sm">
                      <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <div className="font-medium">Weekdays</div>
                        <div className="text-gray-600 dark:text-gray-300">
                          {selectedHospital.operatingHours.weekdays}
                        </div>
                      </div>
                      <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <div className="font-medium">Weekends</div>
                        <div className="text-gray-600 dark:text-gray-300">
                          {selectedHospital.operatingHours.weekends}
                        </div>
                      </div>
                      <div className="p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
                        <div className="font-medium text-red-700 dark:text-red-400">
                          Emergency
                        </div>
                        <div className="text-red-600 dark:text-red-300">
                          {selectedHospital.operatingHours.emergency}
                        </div>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="services" className="space-y-4">
                  <div>
                    <h3 className="font-semibold mb-3">All Services</h3>
                    <div className="grid md:grid-cols-2 gap-3">
                      {selectedHospital.services.map((service) => (
                        <div
                          key={service}
                          className="flex items-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg"
                        >
                          <Activity className="h-4 w-4 text-health-primary mr-3" />
                          {service}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-3">Specialties</h3>
                    <div className="grid md:grid-cols-2 gap-3">
                      {selectedHospital.specialties.map((specialty) => (
                        <div
                          key={specialty}
                          className="flex items-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg"
                        >
                          <Heart className="h-4 w-4 text-blue-600 mr-3" />
                          {specialty}
                        </div>
                      ))}
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="facilities" className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-3">
                    {selectedHospital.facilities.map((facility) => (
                      <div
                        key={facility}
                        className="flex items-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg"
                      >
                        <CheckCircle className="h-4 w-4 text-green-600 mr-3" />
                        {facility}
                      </div>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="doctors" className="space-y-4">
                  <div className="text-center py-8">
                    <Users className="h-16 w-16 mx-auto mb-4 text-health-primary" />
                    <h3 className="text-xl font-semibold mb-2">
                      {selectedHospital.doctors} Qualified Doctors
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      Our hospital has a team of experienced and qualified
                      doctors across various specialties.
                    </p>
                    <Button className="bg-health-primary hover:bg-health-primary/90">
                      View Doctor Directory
                    </Button>
                  </div>
                </TabsContent>

                <TabsContent value="contact" className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="font-semibold mb-3">
                        Contact Information
                      </h3>
                      <div className="space-y-3">
                        <div className="flex items-center">
                          <Phone className="h-4 w-4 mr-3 text-health-primary" />
                          <div>
                            <div className="font-medium">Phone</div>
                            <div className="text-sm text-gray-600 dark:text-gray-300">
                              {selectedHospital.phone}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center">
                          <MapPin className="h-4 w-4 mr-3 text-health-primary" />
                          <div>
                            <div className="font-medium">Address</div>
                            <div className="text-sm text-gray-600 dark:text-gray-300">
                              {selectedHospital.address}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center">
                          <Navigation className="h-4 w-4 mr-3 text-health-primary" />
                          <div>
                            <div className="font-medium">Distance</div>
                            <div className="text-sm text-gray-600 dark:text-gray-300">
                              {selectedHospital.distance} miles from your
                              location
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-3">
                        Insurance & Languages
                      </h3>
                      <div className="space-y-3">
                        <div>
                          <div className="font-medium mb-2">
                            Accepted Insurance
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {selectedHospital.insurance.map((ins) => (
                              <Badge
                                key={ins}
                                variant="outline"
                                className="text-xs"
                              >
                                {ins}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <div>
                          <div className="font-medium mb-2">
                            Languages Spoken
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {selectedHospital.languages.map((lang) => (
                              <Badge
                                key={lang}
                                variant="secondary"
                                className="text-xs"
                              >
                                {lang}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-3 pt-4 border-t">
                    <Button
                      onClick={() => openDirections(selectedHospital)}
                      className="bg-health-primary hover:bg-health-primary/90"
                    >
                      <Navigation className="h-4 w-4 mr-2" />
                      Get Directions
                    </Button>
                    <Button variant="outline">
                      <Phone className="h-4 w-4 mr-2" />
                      Call Hospital
                    </Button>
                    <Button variant="outline">Book Appointment</Button>
                  </div>
                </TabsContent>
              </Tabs>
            </>
          )}
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
}
