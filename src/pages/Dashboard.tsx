import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingActionButton } from "@/components/ui/FloatingActionButton";
import {
  Calendar,
  Clock,
  Pill,
  FileText,
  Activity,
  Heart,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Plus,
  Bell,
  User,
  TestTube,
} from "lucide-react";

export default function Dashboard() {
  const [medications] = useState([
    {
      id: 1,
      name: "Lisinopril",
      dosage: "10mg",
      nextDose: "2:00 PM",
      status: "due",
      adherence: 95,
    },
    {
      id: 2,
      name: "Metformin",
      dosage: "500mg",
      nextDose: "6:00 PM",
      status: "upcoming",
      adherence: 88,
    },
    {
      id: 3,
      name: "Atorvastatin",
      dosage: "20mg",
      nextDose: "9:00 PM",
      status: "taken",
      adherence: 92,
    },
  ]);

  const [appointments] = useState([
    {
      id: 1,
      doctor: "Dr. Sunita Sharma",
      specialty: "Cardiologist",
      date: "2024-01-15",
      time: "10:00 AM",
      type: "Follow-up",
    },
    {
      id: 2,
      doctor: "Dr. Arvind Desai",
      specialty: "General Physician",
      date: "2024-01-22",
      time: "2:30 PM",
      type: "Check-up",
    },
  ]);

  const [healthMetrics] = useState({
    bloodPressure: { systolic: 120, diastolic: 80, trend: "stable" },
    heartRate: { value: 72, trend: "normal" },
    weight: { value: 165, trend: "decreasing" },
    steps: { value: 8542, goal: 10000 },
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "due":
        return "bg-red-500";
      case "upcoming":
        return "bg-yellow-500";
      case "taken":
        return "bg-green-500";
      default:
        return "bg-gray-500";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "due":
        return "Due Now";
      case "upcoming":
        return "Upcoming";
      case "taken":
        return "Taken";
      default:
        return "Unknown";
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header isAuthenticated={true} userType="patient" userName="Rahul Sharma" />

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, Rahul!
          </h1>
          <p className="text-gray-600">Here's your health overview for today</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="hover-lift glass-morphism border-health-primary/20 hover:border-red-500/50 transition-all duration-500 animate-scale-in">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Medications Due
                  </p>
                  <p className="text-3xl font-bold text-red-600 glow-secondary">
                    2
                  </p>
                </div>
                <div className="p-3 bg-red-100 dark:bg-red-900/30 rounded-lg group-hover:scale-110 transition-transform duration-300 pulse-glow">
                  <Pill className="h-6 w-6 text-red-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="hover-lift glass-morphism border-health-primary/20 hover:border-blue-500/50 transition-all duration-500 animate-scale-in animate-delay-100">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Next Appointment
                  </p>
                  <p className="text-lg font-semibold text-foreground">
                    Jan 15
                  </p>
                </div>
                <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg hover:scale-110 transition-transform duration-300">
                  <Calendar className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover-lift glass-morphism border-health-primary/20 hover:border-green-500/50 transition-all duration-500 animate-scale-in animate-delay-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Adherence Rate
                  </p>
                  <p className="text-3xl font-bold text-green-600 glow-secondary">
                    92%
                  </p>
                </div>
                <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-lg hover:scale-110 transition-transform duration-300">
                  <TrendingUp className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover-lift glass-morphism border-health-primary/20 hover:border-health-primary/50 transition-all duration-500 animate-scale-in animate-delay-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Daily Steps
                  </p>
                  <p className="text-3xl font-bold text-health-primary glow-primary">
                    {healthMetrics.steps.value.toLocaleString()}
                  </p>
                </div>
                <div className="p-3 bg-health-primary/10 rounded-lg hover:scale-110 transition-transform duration-300 pulse-glow">
                  <Activity className="h-6 w-6 text-health-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Medications */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Pill className="h-5 w-5 text-health-primary" />
                    Today's Medications
                  </CardTitle>
                  <CardDescription>
                    Manage your medication schedule
                  </CardDescription>
                </div>
                <Button asChild>
                  <Link to="/medications">View All</Link>
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {medications.map((med) => (
                    <div
                      key={med.id}
                      className="flex items-center justify-between p-4 border rounded-lg"
                    >
                      <div className="flex items-center space-x-4">
                        <div
                          className={`w-3 h-3 rounded-full ${getStatusColor(med.status)}`}
                        ></div>
                        <div>
                          <h4 className="font-medium">{med.name}</h4>
                          <p className="text-sm text-gray-600">
                            {med.dosage} - Next: {med.nextDose}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Badge
                          variant={
                            med.status === "due"
                              ? "destructive"
                              : med.status === "taken"
                                ? "default"
                                : "secondary"
                          }
                        >
                          {getStatusText(med.status)}
                        </Badge>
                        <span className="text-sm text-gray-500">
                          {med.adherence}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Upcoming Appointments */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-health-primary" />
                    Upcoming Appointments
                  </CardTitle>
                  <CardDescription>
                    Your scheduled healthcare appointments
                  </CardDescription>
                </div>
                <Button asChild>
                  <Link to="/book-doctor">Book New</Link>
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {appointments.map((appointment) => (
                    <div
                      key={appointment.id}
                      className="flex items-center justify-between p-4 border rounded-lg"
                    >
                      <div className="flex items-center space-x-4">
                        <div className="p-2 bg-health-primary/10 rounded-lg">
                          <User className="h-5 w-5 text-health-primary" />
                        </div>
                        <div>
                          <h4 className="font-medium">{appointment.doctor}</h4>
                          <p className="text-sm text-gray-600">
                            {appointment.specialty}
                          </p>
                          <p className="text-sm text-gray-500">
                            {appointment.type}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">{appointment.date}</p>
                        <p className="text-sm text-gray-600">
                          {appointment.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Health Metrics */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="h-5 w-5 text-health-primary" />
                  Health Metrics
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium">Blood Pressure</span>
                    <span className="text-sm text-gray-600">
                      {healthMetrics.bloodPressure.systolic}/
                      {healthMetrics.bloodPressure.diastolic}
                    </span>
                  </div>
                  <Badge
                    variant="outline"
                    className="text-green-600 border-green-600"
                  >
                    Normal
                  </Badge>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium">Heart Rate</span>
                    <span className="text-sm text-gray-600">
                      {healthMetrics.heartRate.value} bpm
                    </span>
                  </div>
                  <Badge
                    variant="outline"
                    className="text-green-600 border-green-600"
                  >
                    Normal
                  </Badge>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium">Daily Steps</span>
                    <span className="text-sm text-gray-600">
                      {healthMetrics.steps.value.toLocaleString()}
                    </span>
                  </div>
                  <Progress
                    value={
                      (healthMetrics.steps.value / healthMetrics.steps.goal) *
                      100
                    }
                    className="h-2"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    {healthMetrics.steps.goal - healthMetrics.steps.value} steps
                    to goal
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button
                  asChild
                  className="w-full justify-start"
                  variant="outline"
                >
                  <Link to="/medications">
                    <Plus className="mr-2 h-4 w-4" />
                    Add Medication
                  </Link>
                </Button>
                <Button
                  asChild
                  className="w-full justify-start"
                  variant="outline"
                >
                  <Link to="/book-doctor">
                    <Calendar className="mr-2 h-4 w-4" />
                    Book Appointment
                  </Link>
                </Button>
                <Button
                  asChild
                  className="w-full justify-start"
                  variant="outline"
                >
                  <Link to="/book-test">
                    <TestTube className="mr-2 h-4 w-4" />
                    Schedule Test
                  </Link>
                </Button>
                <Button
                  asChild
                  className="w-full justify-start"
                  variant="outline"
                >
                  <Link to="/chatbot">
                    <Bell className="mr-2 h-4 w-4" />
                    Health Assistant
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Recent Alerts */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5 text-health-primary" />
                  Recent Alerts
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start space-x-3">
                  <AlertCircle className="h-4 w-4 text-red-500 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Medication Due</p>
                    <p className="text-xs text-gray-600">
                      Lisinopril 10mg due in 30 minutes
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Test Results Ready</p>
                    <p className="text-xs text-gray-600">
                      Blood work results are now available
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Calendar className="h-4 w-4 text-blue-500 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Appointment Reminder</p>
                    <p className="text-xs text-gray-600">
                      Dr. Sharma tomorrow at 10:00 AM
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
      <FloatingActionButton />
    </div>
  );
}
