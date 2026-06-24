import { Link } from "react-router-dom";
import {
  Heart,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
} from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-900 dark:bg-slate-950 text-white relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-32 h-32 bg-health-primary/10 rounded-full blur-2xl animate-pulse" />
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-health-secondary/10 rounded-full blur-2xl animate-pulse animate-delay-200" />
        <div className="absolute top-1/2 left-1/2 w-24 h-24 bg-health-accent/10 rounded-full blur-xl animate-pulse animate-delay-100" />
      </div>

      <div className="container mx-auto px-4 py-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4 animate-fade-in-up">
            <div className="flex items-center space-x-2 group">
              <div className="flex items-center justify-center w-10 h-10 bg-health-primary rounded-lg transition-all duration-300 group-hover:scale-110 group-hover:rotate-12 glow-primary">
                <Heart className="h-6 w-6 text-white animate-pulse" />
              </div>
              <span className="text-xl font-bold gradient-text">
                MediCare+
              </span>
            </div>
            <p className="text-gray-300">
              Empowering your health journey with intelligent medication
              management and comprehensive healthcare solutions.
            </p>
            <div className="flex space-x-4">
              <Facebook className="h-5 w-5 text-gray-400 hover:text-health-primary cursor-pointer transition-all duration-300 hover:scale-125 hover:rotate-12 glow-primary" />
              <Twitter className="h-5 w-5 text-gray-400 hover:text-health-primary cursor-pointer transition-all duration-300 hover:scale-125 hover:-rotate-12 glow-primary" />
              <Instagram className="h-5 w-5 text-gray-400 hover:text-health-primary cursor-pointer transition-all duration-300 hover:scale-125 hover:rotate-12 glow-primary" />
              <Linkedin className="h-5 w-5 text-gray-400 hover:text-health-primary cursor-pointer transition-all duration-300 hover:scale-125 hover:-rotate-12 glow-primary" />
            </div>
          </div>

          {/* Quick Links */}
          <div className="animate-fade-in-up animate-delay-100">
            <h3 className="text-lg font-semibold mb-4 gradient-text">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/about"
                  className="text-gray-300 hover:text-health-primary transition-all duration-300 hover:translate-x-2 hover:scale-105"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/book-doctor"
                  className="text-gray-300 hover:text-health-primary transition-all duration-300 hover:translate-x-2 hover:scale-105"
                >
                  Find Doctors
                </Link>
              </li>
              <li>
                <Link
                  to="/book-test"
                  className="text-gray-300 hover:text-health-primary transition-all duration-300 hover:translate-x-2 hover:scale-105"
                >
                  Book Tests
                </Link>
              </li>
              <li>
                <Link
                  to="/hire-nurse"
                  className="text-gray-300 hover:text-health-primary transition-all duration-300 hover:translate-x-2 hover:scale-105"
                >
                  Hire Caregivers
                </Link>
              </li>
              <li>
                <Link
                  to="/chatbot"
                  className="text-gray-300 hover:text-health-primary transition-all duration-300 hover:translate-x-2 hover:scale-105"
                >
                  Health Assistant
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="animate-fade-in-up animate-delay-200">
            <h3 className="text-lg font-semibold mb-4 gradient-text">
              Services
            </h3>
            <ul className="space-y-2">
              <li className="text-gray-300 hover:text-health-primary transition-all duration-300 hover:translate-x-2 cursor-default">
                Medication Management
              </li>
              <li className="text-gray-300 hover:text-health-primary transition-all duration-300 hover:translate-x-2 cursor-default">
                Doctor Appointments
              </li>
              <li className="text-gray-300 hover:text-health-primary transition-all duration-300 hover:translate-x-2 cursor-default">
                Medical Tests
              </li>
              <li className="text-gray-300 hover:text-health-primary transition-all duration-300 hover:translate-x-2 cursor-default">
                Health Records
              </li>
              <li className="text-gray-300 hover:text-health-primary transition-all duration-300 hover:translate-x-2 cursor-default">
                AI Health Assistant
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="animate-fade-in-up animate-delay-300">
            <h3 className="text-lg font-semibold mb-4 gradient-text">
              Contact Us
            </h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-gray-300 hover:text-health-primary transition-all duration-300 hover:scale-105 group">
                <Phone className="h-4 w-4 group-hover:animate-bounce" />
                <span>+91 1800 123 4567</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-300 hover:text-health-primary transition-all duration-300 hover:scale-105 group">
                <Mail className="h-4 w-4 group-hover:animate-bounce" />
                <span>support@medicareplus.in</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-300 hover:text-health-primary transition-all duration-300 hover:scale-105 group">
                <MapPin className="h-4 w-4 group-hover:animate-bounce" />
                <span>Apollo Campus, Jubilee Hills, Hyderabad 500033</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2024 MediCare+. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link
                to="/privacy"
                className="text-gray-400 hover:text-health-primary text-sm transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                to="/terms"
                className="text-gray-400 hover:text-health-primary text-sm transition-colors"
              >
                Terms of Service
              </Link>
              <Link
                to="/contact"
                className="text-gray-400 hover:text-health-primary text-sm transition-colors"
              >
                Contact
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
