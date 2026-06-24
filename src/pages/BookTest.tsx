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
import { Checkbox } from "@/components/ui/checkbox";
import {
  Search,
  MapPin,
  Clock,
  Calendar,
  TestTube,
  Heart,
  Droplet,
  Eye,
  Zap,
  Shield,
  Activity,
  CheckCircle,
  Info,
} from "lucide-react";

export default function BookTest() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedLocation, setSelectedLocation] = useState("all");
  const [selectedTests, setSelectedTests] = useState<number[]>([]);

  const testCategories = [
    { id: "blood", name: "Blood Tests", icon: Droplet, count: 15 },
    { id: "cardiac", name: "Cardiac Tests", icon: Heart, count: 8 },
    { id: "imaging", name: "Imaging", icon: Eye, count: 12 },
    { id: "metabolic", name: "Metabolic Panel", icon: Activity, count: 10 },
    { id: "hormone", name: "Hormone Tests", icon: Zap, count: 6 },
    { id: "immunity", name: "Immunity Tests", icon: Shield, count: 7 },
  ];

  const medicalTests = [
    {
      id: 1,
      name: "Complete Blood Count (CBC)",
      category: "Blood Tests",
      description:
        "Measures different components of your blood including red and white blood cells",
      price: 450,
      duration: "15 minutes",
      fasting: false,
      preparation: "No special preparation required",
      availableSlots: ["8:00 AM", "9:00 AM", "10:00 AM", "2:00 PM", "3:00 PM"],
      locations: ["Apollo Diagnostics, Delhi", "Fortis Hospital, Mumbai", "Max Clinic, Bangalore"],
      commonUses: [
        "Routine health screening",
        "Anemia diagnosis",
        "Infection detection",
      ],
    },
    {
      id: 2,
      name: "Lipid Profile",
      category: "Blood Tests",
      description:
        "Measures cholesterol and triglyceride levels to assess heart disease risk",
      price: 650,
      duration: "10 minutes",
      fasting: true,
      preparation: "Fast for 12 hours before the test",
      availableSlots: ["7:00 AM", "8:00 AM", "9:00 AM"],
      locations: ["Apollo Diagnostics, Delhi", "Fortis Hospital, Mumbai"],
      commonUses: [
        "Heart disease screening",
        "Cholesterol monitoring",
        "Diabetes management",
      ],
    },
    {
      id: 3,
      name: "Blood Sugar (Glucose)",
      category: "Metabolic Panel",
      description: "Measures blood glucose levels to screen for diabetes",
      price: 250,
      duration: "5 minutes",
      fasting: true,
      preparation: "Fast for 8-12 hours (water is allowed)",
      availableSlots: ["7:00 AM", "8:00 AM", "9:00 AM", "10:00 AM"],
      locations: [
        "Apollo Diagnostics, Delhi",
        "Fortis Hospital, Mumbai",
        "Max Clinic, Bangalore",
        "Lal PathLabs, Chennai",
      ],
      commonUses: [
        "Diabetes screening",
        "Blood sugar monitoring",
        "Prediabetes diagnosis",
      ],
    },
    {
      id: 4,
      name: "Thyroid Function Test (TSH)",
      category: "Hormone Tests",
      description: "Evaluates thyroid gland function by measuring TSH levels",
      price: 550,
      duration: "10 minutes",
      fasting: false,
      preparation: "No special preparation required",
      availableSlots: ["8:00 AM", "10:00 AM", "1:00 PM", "3:00 PM"],
      locations: ["Apollo Diagnostics, Delhi", "Fortis Hospital, Mumbai", "Max Clinic, Bangalore"],
      commonUses: [
        "Thyroid disorder screening",
        "Metabolism evaluation",
        "Fatigue diagnosis",
      ],
    },
    {
      id: 5,
      name: "Electrocardiogram (ECG)",
      category: "Cardiac Tests",
      description:
        "Records electrical activity of the heart to detect heart problems",
      price: 850,
      duration: "20 minutes",
      fasting: false,
      preparation: "Wear comfortable clothing, avoid caffeine 2 hours prior",
      availableSlots: ["9:00 AM", "11:00 AM", "2:00 PM", "4:00 PM"],
      locations: ["Fortis Hospital, Mumbai", "SRL Diagnostics, Hyderabad"],
      commonUses: [
        "Heart rhythm analysis",
        "Heart attack diagnosis",
        "Chest pain evaluation",
      ],
    },
    {
      id: 6,
      name: "Chest X-Ray",
      category: "Imaging",
      description: "X-ray examination of the chest to evaluate lungs and heart",
      price: 1200,
      duration: "15 minutes",
      fasting: false,
      preparation: "Remove jewelry and metal objects from chest area",
      availableSlots: ["8:30 AM", "10:30 AM", "1:30 PM", "3:30 PM"],
      locations: ["Fortis Hospital, Mumbai", "SRL Diagnostics, Hyderabad", "Max Clinic, Bangalore"],
      commonUses: [
        "Lung disease screening",
        "Pneumonia diagnosis",
        "Heart size evaluation",
      ],
    },
    {
      id: 7,
      name: "Vitamin D Test",
      category: "Blood Tests",
      description:
        "Measures vitamin D levels to assess bone health and immunity",
      price: 750,
      duration: "10 minutes",
      fasting: false,
      preparation: "No special preparation required",
      availableSlots: ["8:00 AM", "10:00 AM", "2:00 PM", "4:00 PM"],
      locations: ["Apollo Diagnostics, Delhi", "Fortis Hospital, Mumbai", "Max Clinic, Bangalore"],
      commonUses: [
        "Bone health assessment",
        "Immunity evaluation",
        "Fatigue diagnosis",
      ],
    },
    {
      id: 8,
      name: "Urine Analysis",
      category: "Metabolic Panel",
      description:
        "Comprehensive analysis of urine to detect various health conditions",
      price: 350,
      duration: "5 minutes",
      fasting: false,
      preparation: "Collect midstream urine sample in provided container",
      availableSlots: ["8:00 AM", "9:00 AM", "11:00 AM", "2:00 PM", "4:00 PM"],
      locations: [
        "Apollo Diagnostics, Delhi",
        "Fortis Hospital, Mumbai",
        "Max Clinic, Bangalore",
        "Lal PathLabs, Chennai",
      ],
      commonUses: ["Kidney function", "UTI detection", "Diabetes monitoring"],
    },
  ];

  const filteredTests = medicalTests.filter((test) => {
    const matchesSearch =
      test.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      test.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" ||
      test.category.toLowerCase().includes(selectedCategory);
    const matchesLocation =
      selectedLocation === "all" ||
      test.locations.some((loc) =>
        loc.toLowerCase().includes(selectedLocation),
      );

    return matchesSearch && matchesCategory && matchesLocation;
  });

  const toggleTestSelection = (testId: number) => {
    setSelectedTests((prev) =>
      prev.includes(testId)
        ? prev.filter((id) => id !== testId)
        : [...prev, testId],
    );
  };

  const getSelectedTestsTotal = () => {
    return selectedTests.reduce((total, testId) => {
      const test = medicalTests.find((t) => t.id === testId);
      return total + (test?.price || 0);
    }, 0);
  };

  const handleBookTests = () => {
    if (selectedTests.length === 0) {
      alert("Please select at least one test to book");
      return;
    }

    const testNames = selectedTests
      .map((testId) => {
        const test = medicalTests.find((t) => t.id === testId);
        return test?.name;
      })
      .join(", ");

    alert(
      `Booking ${selectedTests.length} test(s): ${testNames}\nTotal Cost: ₹${getSelectedTestsTotal()}`,
    );
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-health-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-health-secondary/5 rounded-full blur-[120px] pointer-events-none" />
      <Header isAuthenticated={true} userType="patient" userName="John Doe" />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Book Medical Tests
          </h1>
          <p className="text-muted-foreground">
            Schedule your health screenings and diagnostic tests
          </p>
        </div>

        {/* Search and Filters */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search tests..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>

              <Select
                value={selectedCategory}
                onValueChange={setSelectedCategory}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {testCategories.map((category) => (
                    <SelectItem key={category.id} value={category.id}>
                      {category.name}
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
                  <SelectItem value="chennai">Chennai</SelectItem>
                  <SelectItem value="hyderabad">Hyderabad</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {selectedTests.length > 0 && (
              <div className="flex items-center justify-between bg-health-primary/10 p-4 rounded-lg">
                <div>
                  <span className="font-medium">
                    {selectedTests.length} test(s) selected
                  </span>
                  <span className="text-sm text-muted-foreground ml-2">
                    Total: ₹{getSelectedTestsTotal()}
                  </span>
                </div>
                <div className="space-x-2">
                  <Button
                    onClick={() => setSelectedTests([])}
                    variant="outline"
                    size="sm"
                  >
                    Clear All
                  </Button>
                  <Button
                    onClick={handleBookTests}
                    className="bg-health-primary hover:bg-health-primary/90"
                  >
                    Book Selected Tests
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Categories Sidebar */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Test Categories</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {testCategories.map((category) => (
                  <div
                    key={category.id}
                    className={`flex items-center justify-between p-3 rounded-lg cursor-pointer transition-colors ${
                      selectedCategory === category.id
                        ? "bg-health-primary text-white"
                        : "hover:bg-accent"
                    }`}
                    onClick={() => setSelectedCategory(category.id)}
                  >
                    <div className="flex items-center space-x-3">
                      <category.icon className="h-5 w-5" />
                      <span className="font-medium text-sm">
                        {category.name}
                      </span>
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {category.count}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Popular Tests */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Popular Tests</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="text-sm space-y-2">
                  <div className="flex justify-between items-center">
                    <span>Complete Blood Count</span>
                    <span className="text-health-primary font-medium">₹450</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Blood Sugar Test</span>
                    <span className="text-health-primary font-medium">₹250</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Lipid Profile</span>
                    <span className="text-health-primary font-medium">₹650</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Tests List */}
          <div className="lg:col-span-3">
            <div className="flex items-center justify-between mb-6">
              <p className="text-muted-foreground">
                Showing {filteredTests.length} tests
              </p>
              <Select defaultValue="popular">
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="popular">Most Popular</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="duration">Duration</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-6">
              {filteredTests.map((test) => (
                <Card
                  key={test.id}
                  className={`overflow-hidden transition-all ${
                    selectedTests.includes(test.id)
                      ? "ring-2 ring-health-primary bg-health-primary/5"
                      : ""
                  }`}
                >
                  <CardContent className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {/* Test Info */}
                      <div className="md:col-span-2">
                        <div className="flex items-start space-x-4">
                          <div className="flex items-center space-x-3">
                            <Checkbox
                              checked={selectedTests.includes(test.id)}
                              onCheckedChange={() =>
                                toggleTestSelection(test.id)
                              }
                              className="mt-1"
                            />
                            <div className="w-12 h-12 bg-health-primary/10 rounded-lg flex items-center justify-center">
                              <TestTube className="h-6 w-6 text-health-primary" />
                            </div>
                          </div>
                          <div className="flex-1">
                            <h3 className="text-xl font-semibold text-foreground mb-1">
                              {test.name}
                            </h3>
                            <p className="text-health-primary font-medium text-sm mb-2">
                              {test.category}
                            </p>
                            <p className="text-muted-foreground text-sm mb-3">
                              {test.description}
                            </p>

                            <div className="grid grid-cols-2 gap-4 text-sm">
                              <div className="space-y-2">
                                <div className="flex items-center space-x-2">
                                  <Clock className="h-4 w-4 text-muted-foreground" />
                                  <span className="text-muted-foreground">
                                    Duration: {test.duration}
                                  </span>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <MapPin className="h-4 w-4 text-muted-foreground" />
                                  <span className="text-muted-foreground">
                                    {test.locations.length} locations
                                  </span>
                                </div>
                              </div>
                              <div className="space-y-2">
                                <div className="flex items-center space-x-2">
                                  {test.fasting ? (
                                    <Info className="h-4 w-4 text-orange-500" />
                                  ) : (
                                    <CheckCircle className="h-4 w-4 text-green-500" />
                                  )}
                                  <span className="text-muted-foreground">
                                    {test.fasting
                                      ? "Fasting required"
                                      : "No fasting needed"}
                                  </span>
                                </div>
                              </div>
                            </div>

                            {/* Preparation */}
                            <div className="mt-3 p-3 bg-muted/50 rounded-lg border border-border">
                              <p className="text-sm font-medium text-foreground mb-1">
                                Preparation:
                              </p>
                              <p className="text-sm text-muted-foreground">
                                {test.preparation}
                              </p>
                            </div>

                            {/* Common Uses */}
                            <div className="mt-3">
                              <p className="text-sm font-medium text-foreground mb-2">
                                Common uses:
                              </p>
                              <div className="flex flex-wrap gap-1">
                                {test.commonUses.map((use, index) => (
                                  <Badge
                                    key={index}
                                    variant="outline"
                                    className="text-xs"
                                  >
                                    {use}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Booking Section */}
                      <div className="border-l pl-6">
                        <div className="text-center mb-4">
                          <div className="text-3xl font-bold text-health-primary">
                            ₹{test.price}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            Test Price
                          </div>
                        </div>

                        <div className="space-y-4">
                          <div>
                            <p className="text-sm font-medium text-foreground mb-2">
                              Available Today:
                            </p>
                            <div className="grid grid-cols-2 gap-1">
                              {test.availableSlots
                                .slice(0, 4)
                                .map((slot, index) => (
                                  <Button
                                    key={index}
                                    variant="outline"
                                    size="sm"
                                    className="text-xs"
                                  >
                                    {slot}
                                  </Button>
                                ))}
                            </div>
                            {test.availableSlots.length > 4 && (
                              <p className="text-xs text-muted-foreground mt-1">
                                +{test.availableSlots.length - 4} more slots
                              </p>
                            )}
                          </div>

                          <div>
                            <p className="text-sm font-medium text-foreground mb-2">
                              Locations:
                            </p>
                            <div className="space-y-1">
                              {test.locations
                                .slice(0, 2)
                                .map((location, index) => (
                                  <p
                                    key={index}
                                    className="text-xs text-muted-foreground flex items-center"
                                  >
                                    <MapPin className="h-3 w-3 mr-1" />
                                    {location}
                                  </p>
                                ))}
                              {test.locations.length > 2 && (
                                <p className="text-xs text-muted-foreground">
                                  +{test.locations.length - 2} more locations
                                </p>
                              )}
                            </div>
                          </div>

                          <Button
                            className={`w-full ${
                              selectedTests.includes(test.id)
                                ? "bg-green-600 hover:bg-green-700"
                                : "bg-health-primary hover:bg-health-primary/90"
                            }`}
                            onClick={() => toggleTestSelection(test.id)}
                          >
                            {selectedTests.includes(test.id) ? (
                              <>
                                <CheckCircle className="mr-2 h-4 w-4" />
                                Selected
                              </>
                            ) : (
                              <>
                                <Calendar className="mr-2 h-4 w-4" />
                                Select Test
                              </>
                            )}
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredTests.length === 0 && (
              <div className="text-center py-12">
                <TestTube className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium text-foreground mb-2">
                  No tests found
                </h3>
                <p className="text-muted-foreground">
                  Try adjusting your search criteria or filters
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
