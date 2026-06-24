import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Heart,
  Users,
  Target,
  Award,
  Shield,
  Clock,
  Globe,
  Lightbulb,
} from "lucide-react";

export default function About() {
  const values = [
    {
      icon: Heart,
      title: "Patient-Centered Care",
      description:
        "Everything we do is focused on improving patient outcomes and experiences.",
    },
    {
      icon: Shield,
      title: "Privacy & Security",
      description:
        "Your health data is protected with enterprise-grade security measures.",
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description:
        "We leverage cutting-edge AI and technology to advance healthcare.",
    },
    {
      icon: Globe,
      title: "Accessibility",
      description:
        "Making quality healthcare accessible to everyone, everywhere.",
    },
  ];

  const team = [
    {
      name: "Dr. Sunita Sharma",
      role: "Chief Medical Officer",
      description:
        "Board-certified physician with 15+ years in digital health.",
    },
    {
      name: "Rohan Mehta",
      role: "Chief Technology Officer",
      description:
        "Former Google engineer specializing in AI and healthcare systems.",
    },
    {
      name: "Neha Gupta",
      role: "Head of Product",
      description:
        "Product leader with expertise in user experience and healthcare workflows.",
    },
    {
      name: "Dr. Vikram Singh",
      role: "Director of Clinical Affairs",
      description: "Practicing physician and healthcare technology consultant.",
    },
  ];

  const achievements = [
    { icon: Users, number: "50,000+", label: "Patients Served" },
    { icon: Award, number: "99.9%", label: "Uptime Reliability" },
    { icon: Clock, number: "2M+", label: "Medications Tracked" },
    { icon: Target, number: "95%", label: "User Satisfaction" },
  ];

  return (
    <div className="min-h-screen">
      <Header isAuthenticated={true} userType="patient" userName="John Doe" />

      {/* Hero Section */}
      <section className="morphing-bg py-20 text-white relative overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0 particles-bg" />

        {/* Floating elements */}
        <div className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full blur-xl float" />
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-health-accent/20 rounded-full blur-xl float animate-delay-200" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-white/20 text-white border-white/30 shimmer hover:scale-105 transition-transform duration-300 animate-fade-in-up">
              Our Mission
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in-up animate-delay-100">
              Revolutionizing Healthcare
              <span className="block gradient-text glow-primary animate-pulse">
                Through Technology
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 animate-fade-in-up animate-delay-200">
              We're building the future of healthcare management, making it more
              accessible, intelligent, and patient-centered than ever before.
            </p>
          </div>
        </div>
      </section>
      {/* Mission & Vision */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                To empower individuals to take control of their health through
                intelligent, user-friendly technology that bridges the gap
                between patients and healthcare providers.
              </p>
              <p className="text-lg text-muted-foreground">
                We believe that technology should enhance, not complicate, the
                healthcare experience. Our platform combines AI-driven insights
                with human-centered design to create solutions that truly make a
                difference in people's lives.
              </p>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-health-primary/10 to-health-secondary/10 rounded-2xl p-8 h-80 flex items-center justify-center">
                <Heart className="h-32 w-32 text-health-primary" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Values</h2>
            <p className="text-xl text-muted-foreground">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card
                key={index}
                className="text-center group hover-lift glass-morphism border-health-primary/20 hover:border-health-primary/50 transition-all duration-500 animate-scale-in"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <CardHeader>
                  <div className="w-16 h-16 bg-health-primary rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-125 group-hover:rotate-12 transition-all duration-500 glow-primary group-hover:shadow-2xl">
                    <value.icon className="h-8 w-8 text-white transition-all duration-300 group-hover:scale-110" />
                  </div>
                  <CardTitle className="group-hover:text-health-primary transition-colors duration-300">
                    {value.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base group-hover:text-foreground transition-colors duration-300">
                    {value.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Impact</h2>
            <p className="text-xl text-muted-foreground">
              Numbers that reflect our commitment to excellence
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-health-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <achievement.icon className="h-8 w-8 text-white" />
                </div>
                <div className="text-3xl md:text-4xl font-bold text-health-primary mb-2">
                  {achievement.number}
                </div>
                <div className="text-muted-foreground">{achievement.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Meet Our Team
            </h2>
            <p className="text-xl text-muted-foreground">
              Healthcare and technology experts dedicated to your well-being
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="text-center">
                <CardContent className="pt-6">
                  <div className="w-20 h-20 bg-health-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-white">
                      {member.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </span>
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{member.name}</h3>
                  <p className="text-health-primary font-medium mb-3">
                    {member.role}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {member.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
              Our Story
            </h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-lg text-muted-foreground mb-6">
                MediCare+ was born from a simple observation: managing health
                shouldn't be complicated. Our founders, a team of healthcare
                professionals and technology experts, witnessed firsthand the
                challenges patients faced in managing medications, appointments,
                and health records.
              </p>
              <p className="text-lg text-muted-foreground mb-6">
                In 2023, we set out to create a solution that would simplify
                healthcare management while leveraging the power of artificial
                intelligence to provide personalized insights and support. What
                started as a medication reminder app has evolved into a
                comprehensive health management platform.
              </p>
              <p className="text-lg text-muted-foreground">
                Today, MediCare+ serves thousands of patients and healthcare
                providers, helping them stay connected, informed, and healthy.
                We're just getting started on our mission to transform
                healthcare through technology.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
