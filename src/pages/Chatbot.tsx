import React, { useState, useRef, useEffect } from "react";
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
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Send,
  Bot,
  User,
  MessageSquare,
  Heart,
  Activity,
  Pill,
  Calendar,
  FileText,
  AlertTriangle,
  Lightbulb,
  Clock,
} from "lucide-react";

interface Message {
  id: number;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
  type?: "text" | "suggestion" | "emergency";
}

export default function Chatbot() {
  const [messages, setMessages] = useState<Message[]>([
    {
      text: "Hi! I am Shri, your helping buddy. How can I assist you today?",
      timestamp: new Date(),
      type: "text",
    },
  ]);

  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const quickQuestions = [
    "What are the symptoms of high blood pressure?",
    "How often should I take my medication?",
    "What should I do if I have a fever?",
    "When should I see a doctor for chest pain?",
    "How can I improve my sleep quality?",
    "What are healthy blood sugar levels?",
  ];

  const healthTips = [
    {
      icon: Heart,
      title: "Heart Health",
      tip: "Take regular walks and monitor your blood pressure",
    },
    {
      icon: Activity,
      title: "Stay Active",
      tip: "Aim for 30 minutes of exercise most days",
    },
    {
      icon: Pill,
      title: "Medications",
      tip: "Set reminders to take medications on time",
    },
  ];

  const generateBotResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();

    // Simple response logic - in a real app, this would be connected to an AI service
    if (
      lowerMessage.includes("fever") ||
      lowerMessage.includes("temperature")
    ) {
      return "If you have a fever, here are some general recommendations:\n\n• Stay hydrated by drinking plenty of fluids\n• Rest and get adequate sleep\n• Consider over-the-counter fever reducers like acetaminophen or ibuprofen\n• Monitor your temperature regularly\n\n⚠️ Seek immediate medical attention if:\n• Fever is above 103°F (39.4°C)\n• You have difficulty breathing\n• Severe headache or neck stiffness\n• Persistent vomiting\n\nWould you like me to help you find a nearby doctor or urgent care center?";
    }

    if (
      lowerMessage.includes("blood pressure") ||
      lowerMessage.includes("hypertension")
    ) {
      return "High blood pressure (hypertension) often has no symptoms, which is why it's called the 'silent killer.' However, some people may experience:\n\n• Headaches\n• Shortness of breath\n• Nosebleeds\n• Dizziness\n• Chest pain\n• Vision changes\n\nNormal blood pressure is typically below 120/80 mmHg. It's important to:\n• Monitor regularly\n• Maintain a healthy diet\n• Exercise regularly\n• Limit sodium intake\n• Manage stress\n\nWould you like tips on monitoring your blood pressure at home?";
    }

    if (lowerMessage.includes("medication") || lowerMessage.includes("pills")) {
      return "Medication adherence is crucial for your health! Here are some tips:\n\n• Set daily alarms or reminders\n• Use a pill organizer\n• Take medications at the same time each day\n• Don't skip doses\n• Don't stop medications without consulting your doctor\n\n💡 I can help you set up medication reminders in your MediCare+ app. Would you like me to guide you through that process?";
    }

    if (
      lowerMessage.includes("chest pain") ||
      lowerMessage.includes("heart pain")
    ) {
      return "⚠️ IMPORTANT: Chest pain can be serious and may indicate a heart attack or other cardiac emergency.\n\n🚨 SEEK IMMEDIATE EMERGENCY CARE if you experience:\n• Severe, crushing chest pain\n• Pain radiating to arm, jaw, or back\n• Shortness of breath\n• Sweating, nausea, or dizziness\n• Pain lasting more than a few minutes\n\nFor mild chest discomfort:\n• It could be muscle strain, indigestion, or anxiety\n• Try to identify triggers\n• Rest and monitor symptoms\n\nWhen in doubt, it's always better to seek medical attention. Would you like me to help you find the nearest emergency room?";
    }

    if (lowerMessage.includes("sleep") || lowerMessage.includes("insomnia")) {
      return "Good sleep is essential for health! Here are tips for better sleep quality:\n\n🌙 Sleep Hygiene Tips:\n• Maintain a consistent sleep schedule\n• Create a relaxing bedtime routine\n• Keep your bedroom cool, dark, and quiet\n• Avoid screens 1 hour before bed\n• Limit caffeine after 2 PM\n• Get regular exercise (but not close to bedtime)\n• Avoid large meals before sleep\n\nMost adults need 7-9 hours of sleep per night. If you continue having sleep problems, consider consulting a sleep specialist.";
    }

    if (
      lowerMessage.includes("blood sugar") ||
      lowerMessage.includes("diabetes")
    ) {
      return "Blood sugar (glucose) levels vary throughout the day. Here are normal ranges:\n\n📊 Target Blood Sugar Levels:\n• Fasting (before meals): 80-130 mg/dL\n• 2 hours after meals: Less than 180 mg/dL\n• HbA1c (3-month average): Less than 7%\n\n🍎 Tips for healthy blood sugar:\n• Eat regular, balanced meals\n• Choose complex carbohydrates\n• Stay physically active\n• Monitor blood sugar as recommended\n• Take medications as prescribed\n• Stay hydrated\n\nIf you have diabetes, work closely with your healthcare team to manage your levels effectively.";
    }

    if (
      lowerMessage.includes("appointment") ||
      lowerMessage.includes("doctor")
    ) {
      return "I can help you find and book appointments with healthcare providers! \n\n🏥 Our platform offers:\n• Search doctors by specialty\n• View available appointments\n• Book online consultations\n• Access to 1000+ verified doctors\n\nWould you like me to:\n• Help you find a specific type of doctor?\n• Show you available appointments today?\n• Connect you with a general practitioner?\n\nJust let me know what type of care you need!";
    }

    if (lowerMessage.includes("emergency") || lowerMessage.includes("urgent")) {
      return "🚨 FOR MEDICAL EMERGENCIES:\n\n• Call 911 immediately\n• Go to the nearest emergency room\n• Don't wait if you're experiencing:\n  - Chest pain or heart attack symptoms\n  - Difficulty breathing\n  - Severe bleeding\n  - Loss of consciousness\n  - Severe allergic reactions\n  - Stroke symptoms (FAST: Face drooping, Arm weakness, Speech difficulty, Time to call 911)\n\n📞 For non-emergency urgent care:\n• Call your doctor's office\n• Visit an urgent care center\n• Use telehealth services\n\nYour safety is the top priority. When in doubt, seek immediate medical attention.";
    }

    // Default response
    return "Thank you for your question! While I can provide general health information, I recommend consulting with a healthcare professional for personalized medical advice.\n\n💡 I can help you with:\n• General health information\n• Symptom guidance\n• Medication reminders\n• Finding healthcare providers\n• Booking appointments\n• Health tips and wellness advice\n\nIs there a specific health topic you'd like to know more about? Or would you like me to help you schedule an appointment with a doctor?";
  };

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now(),
      text: inputValue,
      sender: "user",
      timestamp: new Date(),
      type: "text",
    };

    setMessages((prev) => [...prev, userMessage]);
    const currentInput = inputValue;
    setInputValue("");
    setIsTyping(true);

    // Simulate bot typing delay
    setTimeout(() => {
      const botResponse: Message = {
        id: Date.now() + 1,
        text: generateBotResponse(currentInput),
        sender: "bot",
        timestamp: new Date(),
        type: "text",
      };

      setMessages((prev) => [...prev, botResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const handleQuickQuestion = (question: string) => {
    setInputValue(question);
    setTimeout(() => {
      handleSendMessage();
    }, 100);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <Card className="w-[350px] sm:w-[400px] h-[500px] flex flex-col shadow-2xl border-health-primary/20 animate-scale-in">
      <CardHeader className="bg-health-primary text-white rounded-t-xl pb-4">
        <CardTitle className="flex items-center gap-2">
          <Bot className="h-5 w-5 animate-pulse" />
          <span>Shri - Health Assistant</span>
        </CardTitle>
        <CardDescription className="text-white/80">
          Ask questions about symptoms or medications
        </CardDescription>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col p-4 overflow-hidden">
        {/* Messages */}
        <ScrollArea className="flex-1 pr-4 mb-4">
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex items-start gap-3 ${
                  message.sender === "user" ? "flex-row-reverse" : ""
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 flex-shrink-0 ${
                    message.sender === "user"
                      ? "bg-health-primary text-white glow-primary"
                      : "bg-muted text-muted-foreground border border-border"
                  }`}
                >
                  {message.sender === "user" ? (
                    <User className="h-4 w-4" />
                  ) : (
                    <Bot className="h-4 w-4 text-health-primary animate-pulse" />
                  )}
                </div>

                <div
                  className={`max-w-[80%] ${
                    message.sender === "user" ? "text-right" : ""
                  }`}
                >
                  <div
                    className={`inline-block p-3 rounded-2xl ${
                      message.sender === "user"
                        ? "bg-health-primary text-white"
                        : "bg-muted text-foreground border border-border"
                    }`}
                  >
                    <p className="text-sm whitespace-pre-wrap">{message.text}</p>
                  </div>
                  <span className="text-xs text-muted-foreground mt-1 block">
                    {message.timestamp.toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
                  <Bot className="h-4 w-4 text-health-primary animate-pulse" />
                </div>
                <div className="bg-muted text-foreground border border-border p-3 rounded-2xl">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-health-primary/50 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-2 h-2 bg-health-primary/50 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-2 h-2 bg-health-primary/50 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </ScrollArea>

        {/* Input Area */}
        <div className="flex gap-2 mt-auto">
          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask Shri..."
            className="flex-1"
          />
          <Button
            onClick={handleSendMessage}
            disabled={!inputValue.trim() || isTyping}
            className="bg-health-primary hover:bg-health-primary/90"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
