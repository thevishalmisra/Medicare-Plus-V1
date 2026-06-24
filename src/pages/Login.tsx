import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Heart, User, Stethoscope, Shield, Mail, Lock } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

const signupSchema = z
  .object({
    firstName: z.string().min(2, "First name must be at least 2 characters"),
    lastName: z.string().min(2, "Last name must be at least 2 characters"),
    email: z.string().email("Please enter a valid email address"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

type LoginFormData = z.infer<typeof loginSchema>;
type SignupFormData = z.infer<typeof signupSchema>;

export default function Login() {
  const [userType, setUserType] = useState<"patient" | "healthcare">("patient");
  const [activeTab, setActiveTab] = useState("login");
  const navigate = useNavigate();

  const {
    register: registerLogin,
    handleSubmit: handleSubmitLogin,
    formState: { errors: loginErrors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const {
    register: registerSignup,
    handleSubmit: handleSubmitSignup,
    formState: { errors: signupErrors },
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
  });

  const onLoginSubmit = (data: LoginFormData) => {
    console.log("Login data:", data, "User type:", userType);
    // Simulate login - in real app, this would be an API call
    if (userType === "healthcare") {
      navigate("/doctor-dashboard");
    } else {
      navigate("/dashboard");
    }
  };

  const onSignupSubmit = (data: SignupFormData) => {
    console.log("Signup data:", data, "User type:", userType);
    // Simulate signup - in real app, this would be an API call
    if (userType === "healthcare") {
      navigate("/doctor-dashboard");
    } else {
      navigate("/dashboard");
    }
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 particles-bg" />
      <div className="absolute top-20 left-10 w-32 h-32 bg-health-primary/10 rounded-full blur-2xl float" />
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-health-secondary/10 rounded-full blur-2xl float animate-delay-200" />

      <Header />

      <div className="container mx-auto px-4 py-12 relative z-10">
        <div className="max-w-md mx-auto">
          {/* Header */}
          <div className="text-center mb-8 animate-fade-in-up">
            <div className="flex items-center justify-center w-16 h-16 bg-health-primary rounded-full mx-auto mb-4 hover:scale-110 transition-all duration-300 glow-primary pulse-glow">
              <Heart className="h-8 w-8 text-white animate-pulse" />
            </div>
            <h1 className="text-3xl font-bold gradient-text">
              Welcome to MediCare+
            </h1>
            <p className="text-muted-foreground mt-2 animate-fade-in-up animate-delay-100">
              Your complete health management solution
            </p>
          </div>

          {/* User Type Selection */}
          <div className="grid grid-cols-2 gap-4 mb-8 animate-fade-in-up animate-delay-100">
            <Button
              variant={userType === "patient" ? "default" : "outline"}
              onClick={() => setUserType("patient")}
              className={`h-auto p-4 flex flex-col items-center space-y-2 magnetic-button hover-lift transition-all duration-300 ${
                userType === "patient"
                  ? "glow-primary"
                  : "hover:border-health-primary/50"
              }`}
            >
              <User className="h-6 w-6 transition-transform duration-300 group-hover:scale-110" />
              <span>Patient</span>
            </Button>
            <Button
              variant={userType === "healthcare" ? "default" : "outline"}
              onClick={() => setUserType("healthcare")}
              className={`h-auto p-4 flex flex-col items-center space-y-2 magnetic-button hover-lift transition-all duration-300 ${
                userType === "healthcare"
                  ? "glow-primary"
                  : "hover:border-health-primary/50"
              }`}
            >
              <Stethoscope className="h-6 w-6 transition-transform duration-300 group-hover:scale-110" />
              <span>Healthcare Provider</span>
            </Button>
          </div>

          <Card className="glass-morphism border-health-primary/20 hover:border-health-primary/50 transition-all duration-500 animate-scale-in animate-delay-200">
            <CardHeader className="text-center">
              <div className="flex items-center justify-center space-x-2 mb-2">
                {userType === "patient" ? (
                  <User className="h-5 w-5 text-health-primary glow-primary" />
                ) : (
                  <Shield className="h-5 w-5 text-health-primary glow-primary" />
                )}
                <span className="text-sm font-medium text-health-primary gradient-text">
                  {userType === "patient"
                    ? "Patient Portal"
                    : "Healthcare Provider Portal"}
                </span>
              </div>
            </CardHeader>

            <CardContent>
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="login">Sign In</TabsTrigger>
                  <TabsTrigger value="signup">Sign Up</TabsTrigger>
                </TabsList>

                <TabsContent value="login" className="space-y-4">
                  <form
                    onSubmit={handleSubmitLogin(onLoginSubmit)}
                    className="space-y-4"
                  >
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="email"
                          type="email"
                          placeholder="Enter your email"
                          className="pl-10"
                          {...registerLogin("email")}
                        />
                      </div>
                      {loginErrors.email && (
                        <p className="text-sm text-red-600">
                          {loginErrors.email.message}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="password">Password</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="password"
                          type="password"
                          placeholder="Enter your password"
                          className="pl-10"
                          {...registerLogin("password")}
                        />
                      </div>
                      {loginErrors.password && (
                        <p className="text-sm text-red-600">
                          {loginErrors.password.message}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center justify-between">
                      <Link
                        to="/forgot-password"
                        className="text-sm text-health-primary hover:underline"
                      >
                        Forgot password?
                      </Link>
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-health-primary hover:bg-health-primary/90"
                    >
                      Sign In
                    </Button>
                  </form>
                </TabsContent>

                <TabsContent value="signup" className="space-y-4">
                  <form
                    onSubmit={handleSubmitSignup(onSignupSubmit)}
                    className="space-y-4"
                  >
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name</Label>
                        <Input
                          id="firstName"
                          placeholder="John"
                          {...registerSignup("firstName")}
                        />
                        {signupErrors.firstName && (
                          <p className="text-sm text-red-600">
                            {signupErrors.firstName.message}
                          </p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input
                          id="lastName"
                          placeholder="Doe"
                          {...registerSignup("lastName")}
                        />
                        {signupErrors.lastName && (
                          <p className="text-sm text-red-600">
                            {signupErrors.lastName.message}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="signupEmail">Email</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="signupEmail"
                          type="email"
                          placeholder="Enter your email"
                          className="pl-10"
                          {...registerSignup("email")}
                        />
                      </div>
                      {signupErrors.email && (
                        <p className="text-sm text-red-600">
                          {signupErrors.email.message}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="signupPassword">Password</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="signupPassword"
                          type="password"
                          placeholder="Create a password"
                          className="pl-10"
                          {...registerSignup("password")}
                        />
                      </div>
                      {signupErrors.password && (
                        <p className="text-sm text-red-600">
                          {signupErrors.password.message}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword">Confirm Password</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="confirmPassword"
                          type="password"
                          placeholder="Confirm your password"
                          className="pl-10"
                          {...registerSignup("confirmPassword")}
                        />
                      </div>
                      {signupErrors.confirmPassword && (
                        <p className="text-sm text-red-600">
                          {signupErrors.confirmPassword.message}
                        </p>
                      )}
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-health-primary hover:bg-health-primary/90"
                    >
                      Create Account
                    </Button>
                  </form>
                </TabsContent>
              </Tabs>

              <div className="mt-6">
                <Separator className="my-4" />
                <p className="text-center text-sm text-muted-foreground">
                  {activeTab === "login"
                    ? "Don't have an account? "
                    : "Already have an account? "}
                  <button
                    onClick={() =>
                      setActiveTab(activeTab === "login" ? "signup" : "login")
                    }
                    className="text-health-primary hover:underline font-medium"
                  >
                    {activeTab === "login" ? "Sign up" : "Sign in"}
                  </button>
                </p>
              </div>
            </CardContent>
          </Card>

          <div className="mt-8 text-center">
            <p className="text-sm text-muted-foreground">
              By continuing, you agree to our{" "}
              <Link to="/terms" className="text-health-primary hover:underline">
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link
                to="/privacy"
                className="text-health-primary hover:underline"
              >
                Privacy Policy
              </Link>
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
