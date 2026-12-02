import { useState, useRef } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { VideoCall } from "@/components/ui/VideoCall";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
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
  Plus,
  Trash2,
  Upload,
  Camera,
  Calendar,
  Clock,
  Bell,
  AlertTriangle,
  CheckCircle,
  User,
  Heart,
  Activity,
  Thermometer,
  Scale,
  Ruler,
  FileText,
  Video,
  Phone,
  MessageSquare,
  Pill,
  Syringe,
  Target,
  TrendingUp,
  BarChart3,
  Download,
  Share,
  Settings,
  Search,
} from "lucide-react";

interface Medication {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  startDate: string;
  endDate?: string;
  timeSlots: string[];
  taken: boolean[];
  sideEffects: string[];
  prescribedBy: string;
  purpose: string;
  instructions: string;
  refillDate?: string;
  remainingPills?: number;
  type: "tablet" | "capsule" | "liquid" | "injection" | "cream";
  color: string;
  shape?: string;
  interactions: string[];
}

interface HealthCondition {
  id: string;
  name: string;
  diagnosed: string;
  severity: "mild" | "moderate" | "severe";
  status: "active" | "resolved" | "chronic";
  symptoms: string[];
  triggers: string[];
  medications: string[];
  notes: string;
}

interface HealthMetrics {
  bloodPressure: { systolic: number; diastolic: number; date: string }[];
  heartRate: { value: number; date: string }[];
  weight: { value: number; date: string }[];
  height: number;
  bloodSugar: { value: number; date: string }[];
  temperature: { value: number; date: string }[];
  oxygenSaturation: { value: number; date: string }[];
}

interface PatientProfile {
  id: string;
  name: string;
  age: number;
  gender: string;
  bloodType: string;
  allergies: string[];
  emergencyContact: {
    name: string;
    relation: string;
    phone: string;
  };
  insurance: {
    provider: string;
    policyNumber: string;
  };
  primaryDoctor: {
    name: string;
    specialty: string;
    phone: string;
  };
}

export default function MyMedications() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [extractedData, setExtractedData] = useState<any>(null);
  const [showVideoCall, setShowVideoCall] = useState(false);
  const [selectedMedication, setSelectedMedication] =
    useState<Medication | null>(null);
  const [activeTab, setActiveTab] = useState("medications");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newMed, setNewMed] = useState({
    name: "",
    dosage: "",
    frequency: "",
    purpose: "",
    type: "tablet" as any,
  });

  const handleManualAdd = () => {
    if (!newMed.name) return;
    const medication: Medication = {
      id: `manual-${Date.now()}`,
      name: newMed.name,
      dosage: newMed.dosage,
      frequency: newMed.frequency,
      purpose: newMed.purpose,
      type: newMed.type,
      startDate: new Date().toISOString().split("T")[0],
      timeSlots: ["09:00"],
      taken: [],
      sideEffects: [],
      prescribedBy: "Self",
      instructions: "",
      color: "white",
      interactions: [],
    };
    setMedications([...medications, medication]);
    setIsAddModalOpen(false);
    setNewMed({
      name: "",
      dosage: "",
      frequency: "",
      purpose: "",
      type: "tablet",
    });
  };

  const [patientProfile] = useState<PatientProfile>({
    id: "1",
    name: "Rahul Sharma",
    age: 45,
    gender: "Male",
    bloodType: "A+",
    allergies: ["Penicillin", "Shellfish", "Latex"],
    emergencyContact: {
      name: "Priya Sharma",
      relation: "Spouse",
      phone: "+91 98765 43210",
    },
    insurance: {
      provider: "Star Health Insurance",
      policyNumber: "SH123456789",
    },
    primaryDoctor: {
      name: "Dr. Sunita Sharma",
      specialty: "Internal Medicine",
      phone: "+91 91234 56789",
    },
  });

  const [healthConditions] = useState<HealthCondition[]>([
    {
      id: "1",
      name: "Hypertension",
      diagnosed: "2020-03-15",
      severity: "moderate",
      status: "chronic",
      symptoms: ["Headaches", "Dizziness", "Chest pain"],
      triggers: ["Stress", "High sodium diet", "Lack of exercise"],
      medications: ["Lisinopril", "Amlodipine"],
      notes:
        "Blood pressure has been well controlled with current medication regimen.",
    },
    {
      id: "2",
      name: "Type 2 Diabetes",
      diagnosed: "2019-11-20",
      severity: "mild",
      status: "active",
      symptoms: ["Increased thirst", "Frequent urination", "Fatigue"],
      triggers: ["High carb meals", "Stress", "Inactivity"],
      medications: ["Metformin", "Insulin"],
      notes: "HbA1c levels improving with lifestyle changes and medication.",
    },
  ]);

  const [healthMetrics] = useState<HealthMetrics>({
    bloodPressure: [
      { systolic: 130, diastolic: 85, date: "2024-01-15" },
      { systolic: 125, diastolic: 80, date: "2024-01-10" },
      { systolic: 135, diastolic: 90, date: "2024-01-05" },
    ],
    heartRate: [
      { value: 72, date: "2024-01-15" },
      { value: 68, date: "2024-01-10" },
      { value: 75, date: "2024-01-05" },
    ],
    weight: [
      { value: 180, date: "2024-01-15" },
      { value: 182, date: "2024-01-10" },
      { value: 185, date: "2024-01-05" },
    ],
    height: 70, // inches
    bloodSugar: [
      { value: 120, date: "2024-01-15" },
      { value: 115, date: "2024-01-10" },
      { value: 135, date: "2024-01-05" },
    ],
    temperature: [
      { value: 98.6, date: "2024-01-15" },
      { value: 98.4, date: "2024-01-10" },
    ],
    oxygenSaturation: [
      { value: 98, date: "2024-01-15" },
      { value: 97, date: "2024-01-10" },
    ],
  });

  const [medications, setMedications] = useState<Medication[]>([
    {
      id: "1",
      name: "Lisinopril",
      dosage: "10mg",
      frequency: "Once daily",
      startDate: "2024-01-01",
      timeSlots: ["09:00"],
      taken: [true, false, true, true, false, true, true],
      sideEffects: ["Dry cough", "Dizziness"],
      prescribedBy: "Dr. Sunita Sharma",
      purpose: "Blood pressure control",
      instructions:
        "Take with or without food. Monitor blood pressure regularly.",
      refillDate: "2024-02-01",
      remainingPills: 15,
      type: "tablet",
      color: "white",
      shape: "round",
      interactions: ["Potassium supplements", "NSAIDs"],
    },
    {
      id: "2",
      name: "Metformin",
      dosage: "500mg",
      frequency: "Twice daily",
      startDate: "2024-01-01",
      timeSlots: ["08:00", "20:00"],
      taken: [true, true, false, true, true, false, true],
      sideEffects: ["Nausea", "Stomach upset"],
      prescribedBy: "Dr. Sunita Sharma",
      purpose: "Diabetes management",
      instructions: "Take with meals to reduce stomach upset.",
      refillDate: "2024-01-25",
      remainingPills: 8,
      type: "tablet",
      color: "white",
      shape: "oval",
      interactions: ["Alcohol", "Contrast dyes"],
    },
    {
      id: "3",
      name: "Amlodipine",
      dosage: "5mg",
      frequency: "Once daily",
      startDate: "2024-01-05",
      timeSlots: ["21:00"],
      taken: [true, true, true, false, true, true, true],
      sideEffects: ["Swelling in ankles", "Fatigue"],
      prescribedBy: "Dr. Sunita Sharma",
      purpose: "Blood pressure control",
      instructions:
        "Take at the same time each day, preferably in the evening.",
      refillDate: "2024-02-05",
      remainingPills: 22,
      type: "tablet",
      color: "white",
      shape: "round",
      interactions: ["Grapefruit juice"],
    },
  ]);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      processPrescription(file);
    }
  };

  const processPrescription = async (file: File) => {
    setIsProcessing(true);

    // Simulate OCR processing
    setTimeout(() => {
      const mockExtractedData = {
        doctorName: "Dr. Sunita Sharma",
        date: "2024-01-15",
        patientName: "Rahul Sharma",
        medications: [
          {
            name: "Amoxicillin",
            dosage: "500mg",
            frequency: "Three times daily",
            duration: "7 days",
            instructions: "Take with food",
            purpose: "Bacterial infection treatment",
          },
          {
            name: "Ibuprofen",
            dosage: "400mg",
            frequency: "As needed",
            duration: "5 days",
            instructions: "Take with food. Do not exceed 3 doses per day",
            purpose: "Pain and inflammation relief",
          },
        ],
      };

      setExtractedData(mockExtractedData);
      setIsProcessing(false);
    }, 3000);
  };

  const addMedicationsFromPrescription = () => {
    if (extractedData) {
      const newMedications = extractedData.medications.map(
        (med: any, index: number) => ({
          id: `new-${Date.now()}-${index}`,
          name: med.name,
          dosage: med.dosage,
          frequency: med.frequency,
          startDate: new Date().toISOString().split("T")[0],
          endDate: med.duration
            ? new Date(
                Date.now() + parseInt(med.duration) * 24 * 60 * 60 * 1000,
              )
                .toISOString()
                .split("T")[0]
            : undefined,
          timeSlots: med.frequency.includes("three")
            ? ["08:00", "14:00", "20:00"]
            : med.frequency.includes("twice")
              ? ["08:00", "20:00"]
              : ["09:00"],
          taken: [],
          sideEffects: [],
          prescribedBy: extractedData.doctorName,
          purpose: med.purpose,
          instructions: med.instructions,
          type: "tablet" as const,
          color: "white",
          interactions: [],
        }),
      );

      setMedications((prev) => [...prev, ...newMedications]);
      setExtractedData(null);
      setSelectedFile(null);
    }
  };

  const calculateAdherence = (medication: Medication) => {
    if (medication.taken.length === 0) return 0;
    const takenCount = medication.taken.filter(Boolean).length;
    return Math.round((takenCount / medication.taken.length) * 100);
  };

  const getLatestMetric = (metrics: { value: number; date: string }[]) => {
    return metrics.length > 0 ? metrics[0] : null;
  };

  const formatBloodPressure = (bp: { systolic: number; diastolic: number }) => {
    return `${bp.systolic}/${bp.diastolic} mmHg`;
  };

  const getBPCategory = (systolic: number, diastolic: number) => {
    if (systolic < 120 && diastolic < 80)
      return { category: "Normal", color: "text-green-600" };
    if (systolic < 130 && diastolic < 80)
      return { category: "Elevated", color: "text-yellow-600" };
    if (systolic < 140 || diastolic < 90)
      return { category: "High Stage 1", color: "text-orange-600" };
    return { category: "High Stage 2", color: "text-red-600" };
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-20 pb-12 overflow-hidden">
        <div className="absolute inset-0 bg-primary/5" />
        <div className="container mx-auto px-6 relative">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-health-primary/10 rounded-2xl mb-6 animate-float">
              <Pill className="h-8 w-8 text-health-primary" />
            </div>
            <h1 className="mb-4 text-3xl font-semibold md:text-4xl">
              Smart Health Management
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Comprehensive medication tracking, health monitoring, and
              AI-powered prescription management
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="container mx-auto px-6">
          <Tabs
            value={activeTab}
            onValueChange={setActiveTab}
            className="space-y-8"
          >
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="medications">Medications</TabsTrigger>
              <TabsTrigger value="profile">Health Profile</TabsTrigger>
              <TabsTrigger value="conditions">Conditions</TabsTrigger>
              <TabsTrigger value="metrics">Health Metrics</TabsTrigger>
              <TabsTrigger value="prescription">
                Upload Prescription
              </TabsTrigger>
            </TabsList>

            {/* Medications Tab */}
            <TabsContent value="medications" className="space-y-6">
              {/* Quick Actions */}
              <div className="grid md:grid-cols-4 gap-4 mb-8">
                <Card
                  className="glass-morphism hover-lift cursor-pointer"
                  onClick={() => setShowVideoCall(true)}
                >
                  <CardContent className="p-6 text-center">
                    <Video className="h-8 w-8 mx-auto mb-3 text-health-primary" />
                    <h3 className="font-semibold mb-1">Video Consultation</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      Talk to your doctor
                    </p>
                  </CardContent>
                </Card>
                <Card className="glass-morphism hover-lift cursor-pointer">
                  <CardContent className="p-6 text-center">
                    <Phone className="h-8 w-8 mx-auto mb-3 text-health-secondary" />
                    <h3 className="font-semibold mb-1">Call Doctor</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      Quick phone call
                    </p>
                  </CardContent>
                </Card>
                <Card className="glass-morphism hover-lift cursor-pointer">
                  <CardContent className="p-6 text-center">
                    <MessageSquare className="h-8 w-8 mx-auto mb-3 text-blue-600" />
                    <h3 className="font-semibold mb-1">Message Doctor</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      Send a message
                    </p>
                  </CardContent>
                </Card>
                <Card className="glass-morphism hover-lift cursor-pointer">
                  <CardContent className="p-6 text-center">
                    <Upload className="h-8 w-8 mx-auto mb-3 text-purple-600" />
                    <h3 className="font-semibold mb-1">Upload Prescription</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      Add new medications
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* Medication List */}
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Your Medications
                </h2>
                <Button
                  onClick={() => setIsAddModalOpen(true)}
                  className="bg-health-primary hover:bg-health-primary/90"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Medication
                </Button>
              </div>
              <div className="grid gap-6">
                {medications.map((medication) => (
                  <Card
                    key={medication.id}
                    className="glass-morphism hover-lift"
                  >
                    <CardContent className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-health-primary/10 rounded-xl flex items-center justify-center">
                            <Pill className="h-6 w-6 text-health-primary" />
                          </div>
                          <div>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                              {medication.name}
                            </h3>
                            <p className="text-gray-600 dark:text-gray-300">
                              {medication.dosage} • {medication.frequency}
                            </p>
                            <div className="flex items-center space-x-2 mt-1">
                              <Badge variant="outline" className="text-xs">
                                {medication.type}
                              </Badge>
                              <Badge variant="secondary" className="text-xs">
                                {medication.purpose}
                              </Badge>
                            </div>
                          </div>
                        </div>
                        <div className="text-right flex flex-col items-end">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-red-500 hover:text-red-700 hover:bg-red-100 dark:hover:bg-red-900/20 mb-2 h-8 w-8"
                            onClick={() =>
                              setMedications(
                                medications.filter(
                                  (m) => m.id !== medication.id,
                                ),
                              )
                            }
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                          <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                            Adherence
                          </div>
                          <div className="text-2xl font-bold text-health-primary">
                            {calculateAdherence(medication)}%
                          </div>
                        </div>
                      </div>

                      {/* Progress Bar */}
                      <div className="mb-4">
                        <div className="flex justify-between text-sm mb-2">
                          <span>Weekly Adherence</span>
                          <span>{calculateAdherence(medication)}%</span>
                        </div>
                        <Progress
                          value={calculateAdherence(medication)}
                          className="h-2"
                        />
                      </div>

                      {/* Schedule */}
                      <div className="grid md:grid-cols-2 gap-4 mb-4">
                        <div>
                          <h4 className="font-semibold mb-2 text-gray-900 dark:text-white">
                            Daily Schedule
                          </h4>
                          <div className="space-y-2">
                            {medication.timeSlots.map((time, index) => (
                              <div
                                key={index}
                                className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-800 rounded-lg"
                              >
                                <div className="flex items-center space-x-2">
                                  <Clock className="h-4 w-4 text-gray-400" />
                                  <span className="text-sm">{time}</span>
                                </div>
                                <CheckCircle className="h-4 w-4 text-green-600" />
                              </div>
                            ))}
                          </div>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2 text-gray-900 dark:text-white">
                            Prescription Details
                          </h4>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span>Prescribed by:</span>
                              <span className="font-medium">
                                {medication.prescribedBy}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span>Remaining pills:</span>
                              <span className="font-medium">
                                {medication.remainingPills}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span>Refill date:</span>
                              <span className="font-medium">
                                {medication.refillDate}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Instructions and Side Effects */}
                      <div className="space-y-3">
                        {medication.instructions && (
                          <Alert>
                            <FileText className="h-4 w-4" />
                            <AlertTitle>Instructions</AlertTitle>
                            <AlertDescription>
                              {medication.instructions}
                            </AlertDescription>
                          </Alert>
                        )}

                        {medication.sideEffects.length > 0 && (
                          <Alert>
                            <AlertTriangle className="h-4 w-4" />
                            <AlertTitle>Possible Side Effects</AlertTitle>
                            <AlertDescription>
                              {medication.sideEffects.join(", ")}
                            </AlertDescription>
                          </Alert>
                        )}

                        {medication.interactions.length > 0 && (
                          <Alert variant="destructive">
                            <AlertTriangle className="h-4 w-4" />
                            <AlertTitle>Drug Interactions</AlertTitle>
                            <AlertDescription>
                              Avoid: {medication.interactions.join(", ")}
                            </AlertDescription>
                          </Alert>
                        )}
                      </div>

                      {/* Actions */}
                      <div className="flex gap-3 mt-4">
                        <Button
                          onClick={() => setSelectedMedication(medication)}
                          className="bg-health-primary hover:bg-health-primary/90"
                        >
                          <Settings className="h-4 w-4 mr-2" />
                          Manage
                        </Button>
                        <Button variant="outline">
                          <Bell className="h-4 w-4 mr-2" />
                          Set Reminder
                        </Button>
                        <Button variant="outline">
                          <Share className="h-4 w-4 mr-2" />
                          Share with Doctor
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Health Profile Tab */}
            <TabsContent value="profile" className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="glass-morphism">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <User className="h-5 w-5 mr-2 text-health-primary" />
                      Personal Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label className="text-sm font-medium">Full Name</Label>
                        <p className="text-lg font-semibold">
                          {patientProfile.name}
                        </p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium">Age</Label>
                        <p className="text-lg font-semibold">
                          {patientProfile.age} years
                        </p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium">Gender</Label>
                        <p className="text-lg font-semibold">
                          {patientProfile.gender}
                        </p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium">
                          Blood Type
                        </Label>
                        <p className="text-lg font-semibold">
                          {patientProfile.bloodType}
                        </p>
                      </div>
                    </div>

                    <div>
                      <Label className="text-sm font-medium">Allergies</Label>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {patientProfile.allergies.map((allergy) => (
                          <Badge
                            key={allergy}
                            variant="destructive"
                            className="text-xs"
                          >
                            <AlertTriangle className="h-3 w-3 mr-1" />
                            {allergy}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="glass-morphism">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Phone className="h-5 w-5 mr-2 text-health-primary" />
                      Emergency Contact
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label className="text-sm font-medium">Name</Label>
                      <p className="text-lg font-semibold">
                        {patientProfile.emergencyContact.name}
                      </p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium">Relation</Label>
                      <p className="text-lg font-semibold">
                        {patientProfile.emergencyContact.relation}
                      </p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium">Phone</Label>
                      <p className="text-lg font-semibold">
                        {patientProfile.emergencyContact.phone}
                      </p>
                    </div>
                    <Button className="w-full bg-red-600 hover:bg-red-700">
                      <Phone className="h-4 w-4 mr-2" />
                      Emergency Call
                    </Button>
                  </CardContent>
                </Card>

                <Card className="glass-morphism">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Heart className="h-5 w-5 mr-2 text-health-primary" />
                      Primary Doctor
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label className="text-sm font-medium">Doctor Name</Label>
                      <p className="text-lg font-semibold">
                        {patientProfile.primaryDoctor.name}
                      </p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium">Specialty</Label>
                      <p className="text-lg font-semibold">
                        {patientProfile.primaryDoctor.specialty}
                      </p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium">Phone</Label>
                      <p className="text-lg font-semibold">
                        {patientProfile.primaryDoctor.phone}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        onClick={() => setShowVideoCall(true)}
                        className="flex-1 bg-health-primary hover:bg-health-primary/90"
                      >
                        <Video className="h-4 w-4 mr-2" />
                        Video Call
                      </Button>
                      <Button variant="outline" className="flex-1">
                        <Phone className="h-4 w-4 mr-2" />
                        Call
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card className="glass-morphism">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <FileText className="h-5 w-5 mr-2 text-health-primary" />
                      Insurance Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label className="text-sm font-medium">Provider</Label>
                      <p className="text-lg font-semibold">
                        {patientProfile.insurance.provider}
                      </p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium">
                        Policy Number
                      </Label>
                      <p className="text-lg font-semibold">
                        {patientProfile.insurance.policyNumber}
                      </p>
                    </div>
                    <Button variant="outline" className="w-full">
                      <Download className="h-4 w-4 mr-2" />
                      Download Insurance Card
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Health Conditions Tab */}
            <TabsContent value="conditions" className="space-y-6">
              <div className="grid gap-6">
                {healthConditions.map((condition) => (
                  <Card key={condition.id} className="glass-morphism">
                    <CardContent className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                            {condition.name}
                          </h3>
                          <div className="flex items-center space-x-4">
                            <Badge
                              variant={
                                condition.severity === "mild"
                                  ? "secondary"
                                  : condition.severity === "moderate"
                                    ? "default"
                                    : "destructive"
                              }
                            >
                              {condition.severity}
                            </Badge>
                            <Badge variant="outline">{condition.status}</Badge>
                            <span className="text-sm text-gray-500">
                              Diagnosed:{" "}
                              {new Date(
                                condition.diagnosed,
                              ).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="grid md:grid-cols-3 gap-6">
                        <div>
                          <h4 className="font-semibold mb-3 text-gray-900 dark:text-white">
                            Symptoms
                          </h4>
                          <div className="space-y-2">
                            {condition.symptoms.map((symptom, index) => (
                              <div
                                key={index}
                                className="flex items-center space-x-2"
                              >
                                <Activity className="h-4 w-4 text-red-500" />
                                <span className="text-sm">{symptom}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h4 className="font-semibold mb-3 text-gray-900 dark:text-white">
                            Triggers
                          </h4>
                          <div className="space-y-2">
                            {condition.triggers.map((trigger, index) => (
                              <div
                                key={index}
                                className="flex items-center space-x-2"
                              >
                                <AlertTriangle className="h-4 w-4 text-orange-500" />
                                <span className="text-sm">{trigger}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h4 className="font-semibold mb-3 text-gray-900 dark:text-white">
                            Medications
                          </h4>
                          <div className="space-y-2">
                            {condition.medications.map((medication, index) => (
                              <div
                                key={index}
                                className="flex items-center space-x-2"
                              >
                                <Pill className="h-4 w-4 text-health-primary" />
                                <span className="text-sm">{medication}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {condition.notes && (
                        <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                          <h4 className="font-semibold mb-2 text-gray-900 dark:text-white">
                            Notes
                          </h4>
                          <p className="text-sm text-gray-600 dark:text-gray-300">
                            {condition.notes}
                          </p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Health Metrics Tab */}
            <TabsContent value="metrics" className="space-y-6">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Blood Pressure */}
                <Card className="glass-morphism">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Heart className="h-5 w-5 mr-2 text-red-500" />
                      Blood Pressure
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {(() => {
                      const latest = getLatestMetric(
                        healthMetrics.bloodPressure,
                      );
                      if (!latest) return <p>No data available</p>;
                      const category = getBPCategory(
                        latest.systolic,
                        latest.diastolic,
                      );
                      return (
                        <div className="space-y-3">
                          <div className="text-center">
                            <div className="text-3xl font-bold">
                              {formatBloodPressure(latest)}
                            </div>
                            <div
                              className={`text-sm font-medium ${category.color}`}
                            >
                              {category.category}
                            </div>
                            <div className="text-xs text-gray-500">
                              {latest.date}
                            </div>
                          </div>
                          <div className="h-20 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
                            <BarChart3 className="h-8 w-8 text-gray-400" />
                          </div>
                        </div>
                      );
                    })()}
                  </CardContent>
                </Card>

                {/* Heart Rate */}
                <Card className="glass-morphism">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Activity className="h-5 w-5 mr-2 text-pink-500" />
                      Heart Rate
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {(() => {
                      const latest = getLatestMetric(healthMetrics.heartRate);
                      if (!latest) return <p>No data available</p>;
                      return (
                        <div className="space-y-3">
                          <div className="text-center">
                            <div className="text-3xl font-bold">
                              {latest.value} bpm
                            </div>
                            <div className="text-sm text-green-600 font-medium">
                              Normal
                            </div>
                            <div className="text-xs text-gray-500">
                              {latest.date}
                            </div>
                          </div>
                          <div className="h-20 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
                            <TrendingUp className="h-8 w-8 text-gray-400" />
                          </div>
                        </div>
                      );
                    })()}
                  </CardContent>
                </Card>

                {/* Weight */}
                <Card className="glass-morphism">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Scale className="h-5 w-5 mr-2 text-blue-500" />
                      Weight
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {(() => {
                      const latest = getLatestMetric(healthMetrics.weight);
                      if (!latest) return <p>No data available</p>;
                      return (
                        <div className="space-y-3">
                          <div className="text-center">
                            <div className="text-3xl font-bold">
                              {latest.value} lbs
                            </div>
                            <div className="text-sm text-blue-600 font-medium">
                              Trending Down
                            </div>
                            <div className="text-xs text-gray-500">
                              {latest.date}
                            </div>
                          </div>
                          <div className="h-20 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
                            <TrendingUp className="h-8 w-8 text-gray-400" />
                          </div>
                        </div>
                      );
                    })()}
                  </CardContent>
                </Card>

                {/* Blood Sugar */}
                <Card className="glass-morphism">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Target className="h-5 w-5 mr-2 text-orange-500" />
                      Blood Sugar
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {(() => {
                      const latest = getLatestMetric(healthMetrics.bloodSugar);
                      if (!latest) return <p>No data available</p>;
                      return (
                        <div className="space-y-3">
                          <div className="text-center">
                            <div className="text-3xl font-bold">
                              {latest.value} mg/dL
                            </div>
                            <div className="text-sm text-green-600 font-medium">
                              Normal
                            </div>
                            <div className="text-xs text-gray-500">
                              {latest.date}
                            </div>
                          </div>
                          <div className="h-20 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
                            <BarChart3 className="h-8 w-8 text-gray-400" />
                          </div>
                        </div>
                      );
                    })()}
                  </CardContent>
                </Card>

                {/* Temperature */}
                <Card className="glass-morphism">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Thermometer className="h-5 w-5 mr-2 text-yellow-500" />
                      Temperature
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {(() => {
                      const latest = getLatestMetric(healthMetrics.temperature);
                      if (!latest) return <p>No data available</p>;
                      return (
                        <div className="space-y-3">
                          <div className="text-center">
                            <div className="text-3xl font-bold">
                              {latest.value}°F
                            </div>
                            <div className="text-sm text-green-600 font-medium">
                              Normal
                            </div>
                            <div className="text-xs text-gray-500">
                              {latest.date}
                            </div>
                          </div>
                          <div className="h-20 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
                            <Thermometer className="h-8 w-8 text-gray-400" />
                          </div>
                        </div>
                      );
                    })()}
                  </CardContent>
                </Card>

                {/* Oxygen Saturation */}
                <Card className="glass-morphism">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Activity className="h-5 w-5 mr-2 text-cyan-500" />
                      Oxygen Saturation
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {(() => {
                      const latest = getLatestMetric(
                        healthMetrics.oxygenSaturation,
                      );
                      if (!latest) return <p>No data available</p>;
                      return (
                        <div className="space-y-3">
                          <div className="text-center">
                            <div className="text-3xl font-bold">
                              {latest.value}%
                            </div>
                            <div className="text-sm text-green-600 font-medium">
                              Excellent
                            </div>
                            <div className="text-xs text-gray-500">
                              {latest.date}
                            </div>
                          </div>
                          <div className="h-20 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
                            <Activity className="h-8 w-8 text-gray-400" />
                          </div>
                        </div>
                      );
                    })()}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Upload Prescription Tab */}
            <TabsContent value="prescription" className="space-y-6">
              <Card className="glass-morphism">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Upload className="h-5 w-5 mr-2 text-health-primary" />
                    AI Prescription Processing
                  </CardTitle>
                  <CardDescription>
                    Upload your prescription and our AI will automatically
                    extract medication information
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {!selectedFile && !extractedData && (
                    <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl p-12 text-center">
                      <div className="space-y-4">
                        <div className="flex justify-center space-x-4">
                          <Button
                            onClick={() => fileInputRef.current?.click()}
                            className="bg-health-primary hover:bg-health-primary/90"
                          >
                            <Upload className="h-4 w-4 mr-2" />
                            Upload File
                          </Button>
                          <Button variant="outline">
                            <Camera className="h-4 w-4 mr-2" />
                            Take Photo
                          </Button>
                        </div>
                        <p className="text-gray-600 dark:text-gray-300">
                          Supported formats: PDF, JPG, PNG, HEIC
                        </p>
                      </div>
                    </div>
                  )}

                  {isProcessing && (
                    <div className="text-center py-12">
                      <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-health-primary mx-auto mb-4"></div>
                      <h3 className="text-lg font-semibold mb-2">
                        Processing Prescription...
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300">
                        Our AI is reading and extracting medication information
                      </p>
                    </div>
                  )}

                  {extractedData && (
                    <div className="space-y-6">
                      <Alert>
                        <CheckCircle className="h-4 w-4" />
                        <AlertTitle>
                          Prescription Processed Successfully!
                        </AlertTitle>
                        <AlertDescription>
                          Review the extracted information below and add to your
                          medications.
                        </AlertDescription>
                      </Alert>

                      <Card>
                        <CardHeader>
                          <CardTitle>Extracted Prescription Details</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="grid md:grid-cols-3 gap-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                            <div>
                              <Label className="text-sm font-medium">
                                Doctor
                              </Label>
                              <p className="font-semibold">
                                {extractedData.doctorName}
                              </p>
                            </div>
                            <div>
                              <Label className="text-sm font-medium">
                                Date
                              </Label>
                              <p className="font-semibold">
                                {extractedData.date}
                              </p>
                            </div>
                            <div>
                              <Label className="text-sm font-medium">
                                Patient
                              </Label>
                              <p className="font-semibold">
                                {extractedData.patientName}
                              </p>
                            </div>
                          </div>

                          <div>
                            <h3 className="font-semibold mb-3">
                              Medications Found:
                            </h3>
                            <div className="space-y-3">
                              {extractedData.medications.map(
                                (med: any, index: number) => (
                                  <div
                                    key={index}
                                    className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg"
                                  >
                                    <div className="grid md:grid-cols-2 gap-4">
                                      <div>
                                        <h4 className="font-semibold text-lg">
                                          {med.name}
                                        </h4>
                                        <p className="text-sm text-gray-600 dark:text-gray-300">
                                          {med.dosage} • {med.frequency}
                                        </p>
                                        <p className="text-sm text-gray-600 dark:text-gray-300">
                                          Duration: {med.duration}
                                        </p>
                                      </div>
                                      <div>
                                        <div className="text-sm space-y-1">
                                          <div>
                                            <strong>Purpose:</strong>{" "}
                                            {med.purpose}
                                          </div>
                                          <div>
                                            <strong>Instructions:</strong>{" "}
                                            {med.instructions}
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                ),
                              )}
                            </div>
                          </div>

                          <div className="flex gap-3">
                            <Button
                              onClick={addMedicationsFromPrescription}
                              className="bg-health-primary hover:bg-health-primary/90"
                            >
                              <Plus className="h-4 w-4 mr-2" />
                              Add to My Medications
                            </Button>
                            <Button
                              variant="outline"
                              onClick={() => {
                                setExtractedData(null);
                                setSelectedFile(null);
                              }}
                            >
                              Cancel
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  )}

                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileUpload}
                    accept=".pdf,.jpg,.jpeg,.png,.heic"
                    className="hidden"
                  />
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Add Medication Modal */}
      <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Add New Medication</DialogTitle>
            <DialogDescription>
              Enter the details of your medication below to track it manually.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Medication Name</Label>
              <Input
                id="name"
                value={newMed.name}
                onChange={(e) => setNewMed({ ...newMed, name: e.target.value })}
                placeholder="e.g. Amoxicillin"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="dosage">Dosage</Label>
              <Input
                id="dosage"
                value={newMed.dosage}
                onChange={(e) =>
                  setNewMed({ ...newMed, dosage: e.target.value })
                }
                placeholder="e.g. 500mg"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="frequency">Frequency</Label>
              <Input
                id="frequency"
                value={newMed.frequency}
                onChange={(e) =>
                  setNewMed({ ...newMed, frequency: e.target.value })
                }
                placeholder="e.g. Twice daily"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="purpose">Purpose</Label>
              <Input
                id="purpose"
                value={newMed.purpose}
                onChange={(e) =>
                  setNewMed({ ...newMed, purpose: e.target.value })
                }
                placeholder="e.g. Infection"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="type">Type</Label>
              <Select
                value={newMed.type}
                onValueChange={(val: any) =>
                  setNewMed({ ...newMed, type: val })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="tablet">Tablet</SelectItem>
                  <SelectItem value="capsule">Capsule</SelectItem>
                  <SelectItem value="liquid">Liquid</SelectItem>
                  <SelectItem value="injection">Injection</SelectItem>
                  <SelectItem value="cream">Cream</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setIsAddModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleManualAdd}>Add Medication</Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Video Call Component */}
      <VideoCall
        isOpen={showVideoCall}
        onClose={() => setShowVideoCall(false)}
        doctorName={patientProfile.primaryDoctor.name}
        doctorSpecialty={patientProfile.primaryDoctor.specialty}
        appointmentTime="10:30 AM"
        patientName={patientProfile.name}
      />

      <Footer />
    </div>
  );
}
