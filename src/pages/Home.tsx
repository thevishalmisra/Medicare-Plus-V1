import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingActionButton } from "@/components/ui/FloatingActionButton";
import {
  Heart,
  Calendar,
  MessageSquare,
  FileText,
  Clock,
  Shield,
  Users,
  Star,
  CheckCircle,
  ArrowRight,
  Pill,
  Stethoscope,
  TestTube,
} from "lucide-react";

export default function Home() {
  const features = [
    {
      icon: Pill,
      title: "Smart Medication Management",
      description:
        "AI-powered medication tracking with prescription upload and OCR scanning for automatic scheduling.",
      color: "bg-blue-500",
    },
    {
      icon: Calendar,
      title: "Smart Appointment Booking",
      description:
        "Online slot booking with patient numbering, real-time availability, and wait time predictions.",
      color: "bg-green-500",
    },
    {
      icon: TestTube,
      title: "Medical Test Scheduling",
      description:
        "Schedule and manage all your medical tests and health screenings.",
      color: "bg-purple-500",
    },
    {
      icon: MessageSquare,
      title: "AI Health Assistant",
      description:
        "24/7 intelligent health assistant for symptom checking and health advice.",
      color: "bg-orange-500",
    },
    {
      icon: FileText,
      title: "Digital Health Records",
      description:
        "Secure, comprehensive digital health records accessible anytime.",
      color: "bg-teal-500",
    },
    {
      icon: Stethoscope,
      title: "Expert Healthcare Network",
      description:
        "Connect with verified healthcare professionals, specialists, nurses, and home care providers.",
      color: "bg-red-500",
    },
  ];

  const stats = [
    { number: "50K+", label: "Active Patients" },
    { number: "1K+", label: "Healthcare Providers" },
    { number: "99.9%", label: "Uptime" },
    { number: "24/7", label: "Support" },
  ];

  const testimonials = [
    {
      name: "Priya Sharma",
      role: "Patient",
      content:
        "MediCare+ has transformed how I manage my medications. The reminders are lifesaving!",
      rating: 5,
    },
    {
      name: "Dr. Arvind Desai",
      role: "Cardiologist",
      content:
        "The platform streamlines patient management and improves care coordination significantly.",
      rating: 5,
    },
    {
      name: "Ravi Kumar",
      role: "Patient",
      content:
        "Booking appointments has never been easier. The AI assistant is incredibly helpful.",
      rating: 5,
    },
  ];

  return (
    <div className="min-h-screen">
      <Header isAuthenticated={true} userType="patient" userName="John Doe" />

      {/* Hero Section */}
      <section className="home-hero relative py-20 lg:py-32 overflow-hidden">
        {/* Animated background particles */}
        <div className="home-hero-particles absolute inset-0" />

        {/* Floating geometric shapes */}
        <div className="absolute top-20 left-10 h-20 w-20 rounded-full bg-health-primary/12 blur-xl float animate-delay-100 dark:bg-white/10" />
        <div className="absolute bottom-20 right-10 h-32 w-32 rounded-full bg-health-accent/18 blur-xl float animate-delay-200 dark:bg-health-accent/20" />
        <div className="absolute top-1/2 left-1/4 h-16 w-16 rounded-lg bg-health-secondary/16 blur-lg float animate-delay-300 dark:bg-health-secondary/20" />
        <div className="absolute bottom-1/3 right-1/4 h-24 w-24 rounded-full bg-health-primary/12 blur-lg float dark:bg-health-primary/15" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="mx-auto max-w-4xl text-center text-slate-900 dark:text-white">
            <Badge className="mb-6 border-health-primary/20 bg-white/75 text-health-primary shadow-sm backdrop-blur-md shimmer hover:scale-105 transition-transform duration-300 animate-fade-in-up dark:border-white/30 dark:bg-white/20 dark:text-white">
              🚀 New: AI-Powered Health Assistant
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in-up animate-delay-100">
              Your Complete Health Management
              <span className="block gradient-text glow-primary animate-pulse">
                Solution
              </span>
            </h1>
            <p className="mb-8 text-xl text-slate-600 animate-fade-in-up animate-delay-200 dark:text-blue-100 md:text-2xl">
              Intelligent medication management, seamless appointments, and
              comprehensive health tracking - all in one platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animate-delay-300">
              <Button
                size="lg"
                className="magnetic-button bg-health-primary text-white shadow-lg shadow-health-primary/20 hover:bg-health-primary/90 hover-lift"
                asChild
              >
                <Link to="/login">Get Started Free</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-health-primary/30 bg-white/60 text-health-primary hover:bg-health-primary/10 hover:text-health-primary glass-morphism hover-lift dark:border-white dark:bg-transparent dark:text-white dark:hover:bg-white dark:hover:text-health-primary"
                asChild
              >
                <Link to="/about">Learn More</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
      {/* Features Section */}
      <section className="py-20 bg-background relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 animate-fade-in-up">
              Everything You Need for Better Health
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto animate-fade-in-up animate-delay-100">
              Our comprehensive platform combines cutting-edge technology with
              healthcare expertise
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="group hover-lift glass-morphism border-health-primary/20 hover:border-health-primary/50 transition-all duration-500 animate-scale-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardHeader>
                  <div
                    className={`w-12 h-12 ${feature.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-125 group-hover:rotate-12 transition-all duration-500 glow-primary group-hover:shadow-2xl`}
                  >
                    <feature.icon className="h-6 w-6 text-white transition-all duration-300 group-hover:scale-110" />
                  </div>
                  <CardTitle className="text-xl group-hover:text-health-primary transition-colors duration-300">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base group-hover:text-foreground transition-colors duration-300">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-health-primary via-blue-600 to-health-secondary text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-health-primary/90 to-health-secondary/90" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="text-4xl md:text-5xl font-bold mb-2 group-hover:scale-110 transition-all duration-300 glow-secondary group-hover:text-health-accent">
                  {stat.number}
                </div>
                <div className="text-blue-100 group-hover:text-white transition-colors duration-300">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Animated background elements */}
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-white/20 rounded-full animate-ping" />
          <div className="absolute bottom-1/3 right-1/3 w-3 h-3 bg-white/30 rounded-full animate-pulse" />
          <div className="absolute top-2/3 left-2/3 w-1 h-1 bg-white/40 rounded-full animate-bounce" />
        </div>
      </section>
      {/* How It Works */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              How It Works
            </h2>
            <p className="text-xl text-muted-foreground">
              Get started in just three simple steps
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-health-primary rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">1</span>
              </div>
              <h3 className="text-xl font-semibold mb-4">
                Sign Up & Set Profile
              </h3>
              <p className="text-muted-foreground">
                Create your account and complete your health profile in minutes
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-health-secondary rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">2</span>
              </div>
              <h3 className="text-xl font-semibold mb-4">
                Add Medications & Preferences
              </h3>
              <p className="text-muted-foreground">
                Input your medications and set up personalized reminders
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-health-accent rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">3</span>
              </div>
              <h3 className="text-xl font-semibold mb-4">
                Enjoy Better Health
              </h3>
              <p className="text-muted-foreground">
                Let our AI assist you in maintaining optimal health
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              What Our Users Say
            </h2>
            <p className="text-xl text-muted-foreground">
              Join thousands of satisfied users who trust MediCare+
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="text-center">
                <CardContent className="pt-6">
                  <div className="flex justify-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-5 w-5 fill-health-accent text-health-accent"
                      />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-6 italic">
                    "{testimonial.content}"
                  </p>
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {testimonial.role}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-health-primary to-health-secondary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Take Control of Your Health?
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Join thousands of users who are already living healthier lives with
            MediCare+
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-white text-health-primary hover:bg-gray-100"
              asChild
            >
              <Link to="/login">
                Start Your Free Trial <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-health-primary"
              asChild
            >
              <Link to="/chatbot">Try Health Assistant</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingActionButton />
    </div>
  );
}
