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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import {
  Calendar,
  Clock,
  Users,
  FileText,
  Activity,
  Heart,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Plus,
  Bell,
  User,
  Stethoscope,
  ClipboardList,
} from "lucide-react";

export default function DoctorDashboard() {
  const [todayAppointments] = useState([
    {
      id: 1,
      patient: "Rahul Sharma",
      time: "9:00 AM",
      type: "Follow-up",
      status: "confirmed",
      condition: "Hypertension",
    },
    {
      id: 2,
      patient: "Anjali Verma",
      time: "10:30 AM",
      type: "Consultation",
      status: "in-progress",
      condition: "Diabetes",
    },
    {
      id: 3,
      patient: "Vikram Singh",
      time: "2:00 PM",
      type: "Check-up",
      status: "upcoming",
      condition: "Routine",
    },
    {
      id: 4,
      patient: "Priya Patel",
      time: "3:30 PM",
      type: "Follow-up",
      status: "upcoming",
      condition: "Cardiology",
    },
  ]);

  const [recentPatients] = useState([
    {
      id: 1,
      name: "Rahul Sharma",
      lastVisit: "2024-01-10",
      condition: "Hypertension",
      status: "stable",
      nextAppointment: "2024-01-15",
    },
    {
      id: 2,
      name: "Anjali Verma",
      lastVisit: "2024-01-08",
      condition: "Type 2 Diabetes",
      status: "monitoring",
      nextAppointment: "2024-01-18",
    },
    {
      id: 3,
      name: "Vikram Singh",
      lastVisit: "2024-01-05",
      condition: "High Cholesterol",
      status: "stable",
      nextAppointment: "2024-01-20",
    },
  ]);

  const [pendingTasks] = useState([
    {
      id: 1,
      type: "prescription",
      patient: "Rahul Sharma",
      description: "Review prescription renewal for Lisinopril",
      priority: "high",
      dueDate: "2024-01-15",
    },
    {
      id: 2,
      type: "results",
      patient: "Anjali Verma",
      description: "Review lab results and follow up",
      priority: "medium",
      dueDate: "2024-01-16",
    },
    {
      id: 3,
      type: "report",
      patient: "Vikram Singh",
      description: "Complete discharge summary",
      priority: "low",
      dueDate: "2024-01-18",
    },
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-green-500";
      case "in-progress":
        return "bg-blue-500";
      case "upcoming":
        return "bg-yellow-500";
      case "completed":
        return "bg-gray-500";
      default:
        return "bg-gray-500";
    }
  };

  const getPatientStatusColor = (status: string) => {
    switch (status) {
      case "stable":
        return "text-green-600 bg-green-100";
      case "monitoring":
        return "text-yellow-600 bg-yellow-100";
      case "critical":
        return "text-red-600 bg-red-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "border-red-500 bg-red-50";
      case "medium":
        return "border-yellow-500 bg-yellow-50";
      case "low":
        return "border-green-500 bg-green-50";
      default:
        return "border-gray-500 bg-gray-50";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        isAuthenticated={true}
        userType="doctor"
        userName="Dr. Sunita Sharma"
      />

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Good morning, Dr. Sharma!
          </h1>
          <p className="text-gray-600">
            You have 4 appointments scheduled for today
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">
                    Today's Appointments
                  </p>
                  <p className="text-3xl font-bold text-health-primary">4</p>
                </div>
                <div className="p-3 bg-health-primary/10 rounded-lg">
                  <Calendar className="h-6 w-6 text-health-primary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">
                    Active Patients
                  </p>
                  <p className="text-3xl font-bold text-blue-600">127</p>
                </div>
                <div className="p-3 bg-blue-100 rounded-lg">
                  <Users className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">
                    Pending Tasks
                  </p>
                  <p className="text-3xl font-bold text-orange-600">3</p>
                </div>
                <div className="p-3 bg-orange-100 rounded-lg">
                  <ClipboardList className="h-6 w-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">This Week</p>
                  <p className="text-3xl font-bold text-green-600">28</p>
                </div>
                <div className="p-3 bg-green-100 rounded-lg">
                  <TrendingUp className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Today's Schedule */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-health-primary" />
                    Today's Schedule
                  </CardTitle>
                  <CardDescription>Your appointments for today</CardDescription>
                </div>
                <Button asChild>
                  <Link to="/schedule">View Full Schedule</Link>
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {todayAppointments.map((appointment) => (
                    <div
                      key={appointment.id}
                      className="flex items-center justify-between p-4 border rounded-lg"
                    >
                      <div className="flex items-center space-x-4">
                        <div
                          className={`w-3 h-3 rounded-full ${getStatusColor(appointment.status)}`}
                        ></div>
                        <div>
                          <h4 className="font-medium">{appointment.patient}</h4>
                          <p className="text-sm text-gray-600">
                            {appointment.type} - {appointment.condition}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">{appointment.time}</p>
                        <Badge variant="outline" className="capitalize">
                          {appointment.status.replace("-", " ")}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Patient Management */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-health-primary" />
                  Patient Management
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="recent" className="w-full">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="recent">Recent Patients</TabsTrigger>
                    <TabsTrigger value="critical">Critical Cases</TabsTrigger>
                    <TabsTrigger value="follow-up">Follow-ups</TabsTrigger>
                  </TabsList>

                  <TabsContent value="recent" className="space-y-4">
                    {recentPatients.map((patient) => (
                      <div
                        key={patient.id}
                        className="flex items-center justify-between p-4 border rounded-lg"
                      >
                        <div className="flex items-center space-x-4">
                          <div className="p-2 bg-health-primary/10 rounded-lg">
                            <User className="h-5 w-5 text-health-primary" />
                          </div>
                          <div>
                            <h4 className="font-medium">{patient.name}</h4>
                            <p className="text-sm text-gray-600">
                              {patient.condition}
                            </p>
                            <p className="text-xs text-gray-500">
                              Last visit: {patient.lastVisit}
                            </p>
                          </div>
                        </div>
                        <div className="text-right space-y-2">
                          <Badge
                            className={getPatientStatusColor(patient.status)}
                          >
                            {patient.status}
                          </Badge>
                          <p className="text-xs text-gray-500">
                            Next: {patient.nextAppointment}
                          </p>
                        </div>
                      </div>
                    ))}
                  </TabsContent>

                  <TabsContent value="critical" className="space-y-4">
                    <div className="text-center py-8 text-gray-500">
                      <AlertCircle className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                      <p>No critical cases at the moment</p>
                    </div>
                  </TabsContent>

                  <TabsContent value="follow-up" className="space-y-4">
                    <div className="text-center py-8 text-gray-500">
                      <Clock className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                      <p>2 patients require follow-up calls this week</p>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Pending Tasks */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ClipboardList className="h-5 w-5 text-health-primary" />
                  Pending Tasks
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {pendingTasks.map((task) => (
                  <div
                    key={task.id}
                    className={`p-3 border-l-4 rounded ${getPriorityColor(task.priority)}`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-medium uppercase tracking-wide text-gray-600">
                        {task.type}
                      </span>
                      <Badge
                        variant="outline"
                        className={`text-xs ${
                          task.priority === "high"
                            ? "border-red-500 text-red-600"
                            : task.priority === "medium"
                              ? "border-yellow-500 text-yellow-600"
                              : "border-green-500 text-green-600"
                        }`}
                      >
                        {task.priority}
                      </Badge>
                    </div>
                    <p className="text-sm font-medium text-gray-900">
                      {task.patient}
                    </p>
                    <p className="text-xs text-gray-600">{task.description}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      Due: {task.dueDate}
                    </p>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full justify-start" variant="outline">
                  <Plus className="mr-2 h-4 w-4" />
                  Add New Patient
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <Calendar className="mr-2 h-4 w-4" />
                  Schedule Appointment
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <FileText className="mr-2 h-4 w-4" />
                  Write Prescription
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <Stethoscope className="mr-2 h-4 w-4" />
                  View Lab Results
                </Button>
              </CardContent>
            </Card>

            {/* Recent Notifications */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5 text-health-primary" />
                  Notifications
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start space-x-3">
                  <AlertCircle className="h-4 w-4 text-red-500 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Urgent Lab Results</p>
                    <p className="text-xs text-gray-600">
                      Rahul Sharma's blood work shows abnormal values
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Appointment Confirmed</p>
                    <p className="text-xs text-gray-600">
                      Anjali Verma confirmed 10:30 AM slot
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Clock className="h-4 w-4 text-blue-500 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Prescription Renewal</p>
                    <p className="text-xs text-gray-600">
                      3 prescriptions require renewal this week
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
