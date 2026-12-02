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
      <Header
        isAuthenticated={true}
        userType="patient"
        userName="Rahul Sharma"
      />

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, Rahul!
          </h1>
          <p className="text-gray-600">Here's your health overview for today</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Medications Due
                  </p>
                  <p className="text-3xl font-semibold text-red-600">
                    2
                  </p>
                </div>
                <div className="rounded-lg bg-red-100 p-3 dark:bg-red-900/30">
                  <Pill className="h-6 w-6 text-red-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Adherence Rate
                  </p>
                  <p className="text-3xl font-semibold text-green-600">
                    92%
                  </p>
                </div>
                <div className="rounded-lg bg-green-100 p-3 dark:bg-green-900/30">
                  <TrendingUp className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Daily Steps
                  </p>
                  <p className="text-3xl font-semibold text-health-primary">
                    {healthMetrics.steps.value.toLocaleString()}
                  </p>
                </div>
                <div className="rounded-lg bg-health-primary/10 p-3">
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
