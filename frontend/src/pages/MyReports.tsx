import { useRef, useState, type ChangeEvent } from "react";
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
  FileText,
  Download,
  Eye,
  Calendar,
  Search,
  Filter,
  TrendingUp,
  TrendingDown,
  Activity,
  Heart,
  Droplet,
  TestTube,
  Stethoscope,
  Share,
  Upload,
} from "lucide-react";

interface HealthReport {
  id: number;
  title: string;
  type: "lab" | "imaging" | "consultation" | "prescription" | "vital";
  date: string;
  doctor: string;
  facility: string;
  status: "normal" | "abnormal" | "critical" | "pending";
  summary: string;
  keyFindings: string[];
  values?: {
    parameter: string;
    value: string;
    range: string;
    status: "normal" | "high" | "low";
  }[];
  fileUrl?: string;
  category: string;
}

export default function MyReports() {
  const [selectedTab, setSelectedTab] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("date");
  const input = useRef<HTMLInputElement>(null);
  const nextAttachmentId = useRef(0);
  const [attachments, setAttachments] = useState<{ id: string; file: File }[]>(
    [],
  );
  const [uploadError, setUploadError] = useState("");

  function addReport(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    if (
      !["application/pdf", "image/jpeg", "image/png"].includes(file.type) ||
      !file.size ||
      file.size > 10 * 1024 * 1024
    ) {
      setUploadError("Choose a PDF, JPEG, or PNG file up to 10 MB.");
      return;
    }
    setUploadError("");
    const id = String(nextAttachmentId.current++);
    setAttachments((previous) => [{ id, file }, ...previous]);
  }

  function downloadReport(file: File) {
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    link.download = file.name;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  const reports: HealthReport[] = [
    {
      id: 1,
      title: "Complete Blood Count (CBC)",
      type: "lab",
      date: "2024-01-12",
      doctor: "Dr. Sunita Sharma",
      facility: "Apollo Diagnostics, Delhi",
      status: "normal",
      summary:
        "All blood count parameters are within normal ranges. No signs of anemia or infection.",
      keyFindings: [
        "White blood cell count normal",
        "Red blood cell count normal",
        "Platelet count adequate",
      ],
      values: [
        {
          parameter: "Hemoglobin",
          value: "14.2 g/dL",
          range: "12.0-16.0",
          status: "normal",
        },
        {
          parameter: "White Blood Cells",
          value: "6,800 /μL",
          range: "4,500-11,000",
          status: "normal",
        },
        {
          parameter: "Platelets",
          value: "280,000 /μL",
          range: "150,000-450,000",
          status: "normal",
        },
        {
          parameter: "Hematocrit",
          value: "42.1%",
          range: "36-46%",
          status: "normal",
        },
      ],
      fileUrl: "/reports/cbc-2024-01-12.pdf",
      category: "Blood Work",
    },
    {
      id: 2,
      title: "Lipid Profile",
      type: "lab",
      date: "2024-01-10",
      doctor: "Dr. Arvind Desai",
      facility: "Lal PathLabs, Mumbai",
      status: "abnormal",
      summary:
        "Cholesterol levels are elevated. Dietary modifications and possible medication adjustment recommended.",
      keyFindings: [
        "LDL cholesterol elevated",
        "HDL cholesterol within range",
        "Triglycerides slightly elevated",
      ],
      values: [
        {
          parameter: "Total Cholesterol",
          value: "245 mg/dL",
          range: "<200",
          status: "high",
        },
        {
          parameter: "LDL Cholesterol",
          value: "165 mg/dL",
          range: "<100",
          status: "high",
        },
        {
          parameter: "HDL Cholesterol",
          value: "45 mg/dL",
          range: ">40",
          status: "normal",
        },
        {
          parameter: "Triglycerides",
          value: "180 mg/dL",
          range: "<150",
          status: "high",
        },
      ],
      fileUrl: "/reports/lipid-2024-01-10.pdf",
      category: "Blood Work",
    },
    {
      id: 3,
      title: "Chest X-Ray",
      type: "imaging",
      date: "2024-01-08",
      doctor: "Dr. Priya Patel",
      facility: "Max Super Speciality Imaging",
      status: "normal",
      summary:
        "Clear lung fields. No acute cardiopulmonary abnormalities detected.",
      keyFindings: ["Lungs clear", "Heart size normal", "No pleural effusion"],
      fileUrl: "/reports/chest-xray-2024-01-08.pdf",
      category: "Imaging",
    },
    {
      id: 4,
      title: "Annual Physical Consultation",
      type: "consultation",
      date: "2024-01-05",
      doctor: "Dr. Sunita Sharma",
      facility: "AIIMS Delhi",
      status: "normal",
      summary:
        "Routine annual physical examination. Patient in good overall health with well-controlled hypertension.",
      keyFindings: [
        "Blood pressure well controlled",
        "Heart rate regular",
        "No concerning symptoms",
      ],
      category: "Consultation",
    },
    {
      id: 5,
      title: "Blood Pressure Monitoring",
      type: "vital",
      date: "2024-01-15",
      doctor: "Dr. Sunita Sharma",
      facility: "Home Monitoring",
      status: "normal",
      summary:
        "Blood pressure readings from home monitoring device. Good control with current medication.",
      keyFindings: [
        "Average BP: 125/78 mmHg",
        "Consistent readings",
        "No significant variations",
      ],
      values: [
        {
          parameter: "Systolic BP (avg)",
          value: "125 mmHg",
          range: "<130",
          status: "normal",
        },
        {
          parameter: "Diastolic BP (avg)",
          value: "78 mmHg",
          range: "<80",
          status: "normal",
        },
        {
          parameter: "Heart Rate (avg)",
          value: "72 bpm",
          range: "60-100",
          status: "normal",
        },
      ],
      category: "Vital Signs",
    },
    {
      id: 6,
      title: "Prescription Renewal",
      type: "prescription",
      date: "2024-01-03",
      doctor: "Dr. Sunita Sharma",
      facility: "AIIMS Delhi",
      status: "normal",
      summary:
        "Prescription renewed for Lisinopril 10mg daily. Continue current regimen for blood pressure control.",
      keyFindings: [
        "Medication well tolerated",
        "Blood pressure stable",
        "No side effects reported",
      ],
      category: "Prescription",
    },
  ];

  const filteredReports = reports.filter((report) => {
    const matchesSearch =
      report.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.doctor.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTab = selectedTab === "all" || report.type === selectedTab;
    return matchesSearch && matchesTab;
  });

  const sortedReports = [...filteredReports].sort((a, b) => {
    switch (sortBy) {
      case "date":
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      case "type":
        return a.type.localeCompare(b.type);
      case "status":
        return a.status.localeCompare(b.status);
      default:
        return 0;
    }
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "normal":
        return "text-green-600 bg-green-100 border-green-200";
      case "abnormal":
        return "text-yellow-600 bg-yellow-100 border-yellow-200";
      case "critical":
        return "text-red-600 bg-red-100 border-red-200";
      case "pending":
        return "text-blue-600 bg-blue-100 border-blue-200";
      default:
        return "text-gray-600 bg-gray-100 border-gray-200";
    }
  };

  const getValueStatusIcon = (status: string) => {
    switch (status) {
      case "high":
        return <TrendingUp className="h-4 w-4 text-red-500" />;
      case "low":
        return <TrendingDown className="h-4 w-4 text-blue-500" />;
      case "normal":
        return <Activity className="h-4 w-4 text-green-500" />;
      default:
        return null;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "lab":
        return <TestTube className="h-5 w-5 text-blue-500" />;
      case "imaging":
        return <Eye className="h-5 w-5 text-purple-500" />;
      case "consultation":
        return <Stethoscope className="h-5 w-5 text-green-500" />;
      case "prescription":
        return <FileText className="h-5 w-5 text-orange-500" />;
      case "vital":
        return <Heart className="h-5 w-5 text-red-500" />;
      default:
        return <FileText className="h-5 w-5 text-gray-500" />;
    }
  };

  const recentReports = reports.filter((report) => {
    const reportDate = new Date(report.date);
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    return reportDate >= thirtyDaysAgo;
  });

  const abnormalReports = reports.filter(
    (report) => report.status === "abnormal" || report.status === "critical",
  );

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header
        isAuthenticated={true}
        userType="patient"
        userName="Rahul Sharma"
      />

      <div className="container mx-auto px-4 py-8">
        <input
          ref={input}
          type="file"
          accept=".pdf,.jpg,.jpeg,.png"
          onChange={addReport}
          hidden
        />
        {/* Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              My Health Reports
            </h1>
            <p className="text-gray-600">
              View and manage your medical reports and test results
            </p>
          </div>

          <div className="flex space-x-2">
            <Button variant="outline" onClick={() => input.current?.click()}>
              <Upload className="mr-2 h-4 w-4" />
              Upload Report
            </Button>
            <Button className="bg-health-primary hover:bg-health-primary/90">
              <Download className="mr-2 h-4 w-4" />
              Download All
            </Button>
          </div>
        </div>
        {uploadError && (
          <p role="alert" className="mb-4 text-sm text-destructive">
            {uploadError}
          </p>
        )}
        {attachments.length > 0 && (
          <section
            aria-label="Local reports"
            className="mb-8 rounded-xl border bg-card p-4 sm:p-6"
          >
            <h2 className="font-semibold">Reports added on this page</h2>
            <p role="status" className="mb-3 text-sm text-muted-foreground">
              {attachments.length} added. Files stay in this browser and clear
              when you leave this page.
            </p>
            <ul className="divide-y">
              {attachments.map(({ id, file }) => (
                <li
                  key={id}
                  className="flex flex-wrap items-center justify-between gap-2 py-3"
                >
                  <p className="min-w-0 break-all text-sm">{file.name}</p>
                  <div className="flex flex-wrap gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => downloadReport(file)}
                    >
                      Download
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      aria-label={`Remove ${file.name}`}
                      onClick={() =>
                        setAttachments((previous) =>
                          previous.filter((item) => item.id !== id),
                        )
                      }
                    >
                      Remove
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">
                    Total Reports
                  </p>
                  <p className="text-3xl font-bold text-health-primary">
                    {reports.length}
                  </p>
                </div>
                <div className="p-3 bg-health-primary/10 rounded-lg">
                  <FileText className="h-6 w-6 text-health-primary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">
                    Recent (30 days)
                  </p>
                  <p className="text-3xl font-bold text-blue-600">
                    {recentReports.length}
                  </p>
                </div>
                <div className="p-3 bg-blue-100 rounded-lg">
                  <Calendar className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">
                    Abnormal Results
                  </p>
                  <p className="text-3xl font-bold text-orange-600">
                    {abnormalReports.length}
                  </p>
                </div>
                <div className="p-3 bg-orange-100 rounded-lg">
                  <TrendingUp className="h-6 w-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Lab Tests</p>
                  <p className="text-3xl font-bold text-green-600">
                    {reports.filter((r) => r.type === "lab").length}
                  </p>
                </div>
                <div className="p-3 bg-green-100 rounded-lg">
                  <TestTube className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Search and Filters */}
            <Card className="mb-6">
              <CardContent className="p-6">
                <div className="flex flex-col sm:flex-row gap-4 mb-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Search reports..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>

                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="Sort by" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="date">Most Recent</SelectItem>
                      <SelectItem value="type">Type</SelectItem>
                      <SelectItem value="status">Status</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Tabs value={selectedTab} onValueChange={setSelectedTab}>
                  <TabsList className="grid w-full grid-cols-6">
                    <TabsTrigger value="all">All</TabsTrigger>
                    <TabsTrigger value="lab">Lab Tests</TabsTrigger>
                    <TabsTrigger value="imaging">Imaging</TabsTrigger>
                    <TabsTrigger value="consultation">
                      Consultations
                    </TabsTrigger>
                    <TabsTrigger value="prescription">
                      Prescriptions
                    </TabsTrigger>
                    <TabsTrigger value="vital">Vitals</TabsTrigger>
                  </TabsList>
                </Tabs>
              </CardContent>
            </Card>

            {/* Reports List */}
            <div className="space-y-4">
              {sortedReports.map((report) => (
                <Card key={report.id} className="overflow-hidden">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-start space-x-4">
                        <div className="p-2 bg-gray-100 rounded-lg">
                          {getTypeIcon(report.type)}
                        </div>
                        <div>
                          <h3 className="text-xl font-semibold text-gray-900">
                            {report.title}
                          </h3>
                          <div className="flex items-center space-x-4 mt-1 text-sm text-gray-600">
                            <span className="flex items-center">
                              <Calendar className="h-4 w-4 mr-1" />
                              {report.date}
                            </span>
                            <span>{report.doctor}</span>
                            <span>{report.facility}</span>
                          </div>
                          <Badge
                            className={`mt-2 ${getStatusColor(report.status)}`}
                          >
                            {report.status.charAt(0).toUpperCase() +
                              report.status.slice(1)}
                          </Badge>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Download className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Share className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    <div className="mb-4">
                      <p className="text-gray-700">{report.summary}</p>
                    </div>

                    {report.keyFindings.length > 0 && (
                      <div className="mb-4">
                        <h4 className="font-medium text-gray-900 mb-2">
                          Key Findings
                        </h4>
                        <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                          {report.keyFindings.map((finding, index) => (
                            <li key={index}>{finding}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {report.values && (
                      <div className="mb-4">
                        <h4 className="font-medium text-gray-900 mb-3">
                          Test Values
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {report.values.map((value, index) => (
                            <div
                              key={index}
                              className="flex items-center justify-between p-3 border rounded-lg"
                            >
                              <div>
                                <p className="font-medium text-sm">
                                  {value.parameter}
                                </p>
                                <p className="text-xs text-gray-600">
                                  Range: {value.range}
                                </p>
                              </div>
                              <div className="flex items-center space-x-2">
                                <span className="font-semibold">
                                  {value.value}
                                </span>
                                {getValueStatusIcon(value.status)}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="flex items-center space-x-2 pt-4 border-t">
                      <Badge variant="outline">{report.category}</Badge>
                      {report.fileUrl && (
                        <Button size="sm" variant="outline">
                          <Download className="mr-2 h-4 w-4" />
                          Download PDF
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {sortedReports.length === 0 && (
              <div className="text-center py-12">
                <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  No reports found
                </h3>
                <p className="text-gray-600">
                  {searchTerm
                    ? "Try adjusting your search terms"
                    : "Your health reports will appear here"}
                </p>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5 text-health-primary" />
                  Quick Overview
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Lab Tests</span>
                    <span className="font-semibold">
                      {reports.filter((r) => r.type === "lab").length}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Imaging Studies</span>
                    <span className="font-semibold">
                      {reports.filter((r) => r.type === "imaging").length}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Consultations</span>
                    <span className="font-semibold">
                      {reports.filter((r) => r.type === "consultation").length}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Prescriptions</span>
                    <span className="font-semibold">
                      {reports.filter((r) => r.type === "prescription").length}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Recent Abnormal Results */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-orange-500" />
                  Attention Needed
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {abnormalReports.slice(0, 3).map((report) => (
                    <div
                      key={report.id}
                      className="p-3 border-l-4 border-orange-500 bg-orange-50 rounded"
                    >
                      <p className="font-medium text-sm">{report.title}</p>
                      <p className="text-xs text-gray-600">{report.date}</p>
                      <Badge
                        className={`mt-1 text-xs ${getStatusColor(report.status)}`}
                      >
                        {report.status}
                      </Badge>
                    </div>
                  ))}

                  {abnormalReports.length === 0 && (
                    <p className="text-sm text-gray-500 text-center py-4">
                      No abnormal results
                    </p>
                  )}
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
                  className="w-full justify-start"
                  variant="outline"
                  onClick={() => input.current?.click()}
                >
                  <Upload className="mr-2 h-4 w-4" />
                  Upload Report
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <Share className="mr-2 h-4 w-4" />
                  Share with Doctor
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <Download className="mr-2 h-4 w-4" />
                  Export All Reports
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <Calendar className="mr-2 h-4 w-4" />
                  Schedule Follow-up
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
