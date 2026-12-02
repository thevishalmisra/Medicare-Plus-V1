import { useState, useEffect } from "react";
import { PrescriptionScanner } from "@/components/ui/PrescriptionScanner";
import { api, errorMessage } from "@/lib/api";
import { patientProfile } from "@/data/patientProfile";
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

export default function MyMedications() {
  const [showVideoCall, setShowVideoCall] = useState(false);
  const [selectedMedication, setSelectedMedication] =
    useState<Medication | null>(null);
  const [activeTab, setActiveTab] = useState("medications");

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newMed, setNewMed] = useState({
    name: "",
    dosage: "",
    frequency: "",
    purpose: "",
    type: "tablet" as any,
  });

  const handleManualAdd = async () => {
    if (loadingMedications || !newMed.name.trim()) return;
    try {
      const medication = await api<Medication>("/medications", "POST", newMed);
      setMedications((previous) => [...previous, medication]);
      setIsAddModalOpen(false);
      setNewMed({
        name: "",
        dosage: "",
        frequency: "",
        purpose: "",
        type: "tablet",
      });
    } catch (error) {
      alert(errorMessage(error));
    }
  };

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

  const [medications, setMedications] = useState<Medication[]>([]);
  const [loadingMedications, setLoadingMedications] = useState(true);
  useEffect(() => {
    let active = true;
    api<Medication[]>("/medications").then(
      (result) => {
        if (active) {
          setMedications(result);
          setLoadingMedications(false);
        }
      },
      (error) => {
        if (active) alert(errorMessage(error));
      },
    );
    return () => {
      active = false;
    };
  }, []);

  const removeMedication = async (id: string) => {
    try {
      await api("/medications/" + encodeURIComponent(id), "DELETE");
      setMedications((previous) =>
        previous.filter((medication) => medication.id !== id),
      );
    } catch (error) {
      alert(errorMessage(error));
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
      <Header
        isAuthenticated={true}
        userType="patient"
        userName="Rahul Sharma"
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden py-6 sm:py-10">
        <div className="absolute inset-0 bg-primary/5" />
        <div className="page-container relative">
          <div>
            <h1 className="text-2xl font-semibold sm:text-3xl">Medications</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Manage your medication list and scan prescriptions.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-5 sm:py-8">
        <div className="page-container">
          <Tabs
            value={activeTab}
            onValueChange={setActiveTab}
            className="min-w-0 space-y-5"
          >
            <TabsList className="grid h-auto w-full grid-cols-2 gap-1 sm:grid-cols-3 xl:grid-cols-5">
              <TabsTrigger
                className="min-h-11 whitespace-normal px-2"
                value="medications"
              >
                Medications
              </TabsTrigger>
              <TabsTrigger
                className="min-h-11 whitespace-normal px-2"
                value="profile"
              >
                Health Profile
              </TabsTrigger>
              <TabsTrigger
                className="min-h-11 whitespace-normal px-2"
                value="conditions"
              >
                Conditions
              </TabsTrigger>
              <TabsTrigger
                className="min-h-11 whitespace-normal px-2"
                value="metrics"
              >
                Health Metrics
              </TabsTrigger>
              <TabsTrigger
                className="min-h-11 whitespace-normal px-2"
                value="prescription"
              >
                Scan prescription
              </TabsTrigger>
            </TabsList>

            {/* Medications Tab */}
            <TabsContent value="medications" className="space-y-6">
              {/* Quick Actions */}
              <div className="mb-6 grid grid-cols-2 gap-3 xl:grid-cols-4">
                <Card
                  className="glass-morphism hover-lift cursor-pointer"
                  onClick={() => setShowVideoCall(true)}
                >
                  <CardContent className="p-3 text-center sm:p-6">
                    <Video className="h-8 w-8 mx-auto mb-3 text-health-primary" />
                    <h3 className="font-semibold mb-1">Video Consultation</h3>
                    <p className="text-sm text-gray-600 ">
                      Talk to your doctor
                    </p>
                  </CardContent>
                </Card>
                <Button
                  variant="outline"
                  className="h-full min-h-20 whitespace-normal"
                  onClick={() => setActiveTab("prescription")}
                >
                  <Upload /> Scan prescription
                </Button>
              </div>

              {/* Medication List */}
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-2xl font-bold text-gray-900 ">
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
                {!loadingMedications &&
                  medications.map((medication) => (
                    <Card
                      key={medication.id}
                      className="glass-morphism hover-lift"
                    >
                      <CardContent className="p-6">
                        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                          <div className="flex min-w-0 items-center gap-3 break-words">
                            <div className="hidden w-12 h-12 shrink-0 sm:flex bg-health-primary/10 rounded-xl items-center justify-center">
                              <Pill className="h-6 w-6 text-health-primary" />
                            </div>
                            <div>
                              <h3 className="text-xl font-bold text-gray-900 ">
                                {medication.name}
                              </h3>
                              <p className="text-gray-600 ">
                                {medication.dosage} • {medication.frequency}
                              </p>
                              <div className="mt-1 flex flex-wrap items-center gap-2">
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
                              className="text-red-500 hover:text-red-700 hover:bg-red-100 mb-2 h-8 w-8"
                              onClick={() => removeMedication(medication.id)}
                              aria-label={`Remove ${medication.name}`}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                            <div className="text-sm text-gray-500 mb-1">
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
                            <h4 className="font-semibold mb-2 text-gray-900 ">
                              Daily Schedule
                            </h4>
                            <div className="space-y-2">
                              {medication.timeSlots.map((time, index) => (
                                <div
                                  key={index}
                                  className="flex items-center justify-between p-2 bg-gray-50 rounded-lg"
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
                            <h4 className="font-semibold mb-2 text-gray-900 ">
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
                        <div className="mt-4 flex flex-wrap gap-3">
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
                      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <h3 className="text-xl font-bold text-gray-900 mb-2">
                            {condition.name}
                          </h3>
                          <div className="flex min-w-0 items-center gap-3 break-words">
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
                          <h4 className="font-semibold mb-3 text-gray-900 ">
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
                          <h4 className="font-semibold mb-3 text-gray-900 ">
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
                          <h4 className="font-semibold mb-3 text-gray-900 ">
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
                        <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                          <h4 className="font-semibold mb-2 text-gray-900 ">
                            Notes
                          </h4>
                          <p className="text-sm text-gray-600 ">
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
                          <div className="h-20 bg-gray-100 rounded-lg flex items-center justify-center">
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
                          <div className="h-20 bg-gray-100 rounded-lg flex items-center justify-center">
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
                          <div className="h-20 bg-gray-100 rounded-lg flex items-center justify-center">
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
                          <div className="h-20 bg-gray-100 rounded-lg flex items-center justify-center">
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
                          <div className="h-20 bg-gray-100 rounded-lg flex items-center justify-center">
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
                          <div className="h-20 bg-gray-100 rounded-lg flex items-center justify-center">
                            <Activity className="h-8 w-8 text-gray-400" />
                          </div>
                        </div>
                      );
                    })()}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="prescription">
              <Card>
                <CardHeader>
                  <CardTitle>Scan a prescription</CardTitle>
                  <CardDescription>
                    Turn a photo into editable text.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <PrescriptionScanner />
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Add Medication Modal */}
      <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
        <DialogContent className="max-h-[90dvh] w-[calc(100%-2rem)] overflow-y-auto rounded-xl sm:max-w-[425px]">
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
