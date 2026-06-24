import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Video,
  VideoOff,
  Mic,
  MicOff,
  Phone,
  PhoneOff,
  Monitor,
  MessageSquare,
  Settings,
  Camera,
  Volume2,
  VolumeX,
  Users,
  Clock,
  FileText,
  Share,
  Maximize,
  Minimize,
} from "lucide-react";

interface VideoCallProps {
  isOpen: boolean;
  onClose: () => void;
  doctorName: string;
  doctorSpecialty: string;
  appointmentTime: string;
  patientName: string;
}

interface CallStats {
  duration: number;
  quality: "excellent" | "good" | "fair" | "poor";
  participants: number;
}

export function VideoCall({
  isOpen,
  onClose,
  doctorName,
  doctorSpecialty,
  appointmentTime,
  patientName,
}: VideoCallProps) {
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isAudioOn, setIsAudioOn] = useState(true);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [callStatus, setCallStatus] = useState<
    "connecting" | "connected" | "ended"
  >("connecting");
  const [callStats, setCallStats] = useState<CallStats>({
    duration: 0,
    quality: "excellent",
    participants: 2,
  });
  const [chatMessages, setChatMessages] = useState([
    {
      id: 1,
      sender: "Dr. Sarah Johnson",
      message: "Hello! I can see you're connected. How are you feeling today?",
      time: "10:30 AM",
      type: "received" as const,
    },
  ]);
  const [newMessage, setNewMessage] = useState("");

  const videoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (isOpen) {
      setCallStatus("connecting");
      // Simulate connection after 2 seconds
      const timer = setTimeout(() => {
        setCallStatus("connected");
        startTimer();
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const startTimer = () => {
    const interval = setInterval(() => {
      setCallStats((prev) => ({
        ...prev,
        duration: prev.duration + 1,
      }));
    }, 1000);
    return () => clearInterval(interval);
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleEndCall = () => {
    setCallStatus("ended");
    setTimeout(() => {
      onClose();
      setCallStatus("connecting");
      setCallStats({ duration: 0, quality: "excellent", participants: 2 });
    }, 2000);
  };

  const toggleVideo = () => {
    setIsVideoOn(!isVideoOn);
  };

  const toggleAudio = () => {
    setIsAudioOn(!isAudioOn);
  };

  const toggleScreenShare = () => {
    setIsScreenSharing(!isScreenSharing);
  };

  const sendMessage = () => {
    if (newMessage.trim()) {
      const message = {
        id: chatMessages.length + 1,
        sender: patientName,
        message: newMessage,
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        type: "sent" as const,
      };
      setChatMessages([...chatMessages, message]);
      setNewMessage("");
    }
  };

  if (!isOpen) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent
        className={`${isFullscreen ? "max-w-full max-h-full w-screen h-screen" : "max-w-6xl max-h-[90vh]"} p-0 overflow-hidden`}
      >
        <div className="flex flex-col h-full bg-gray-900 text-white">
          {/* Header */}
          <div className="flex items-center justify-between p-4 bg-gray-800 border-b border-gray-700">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium">
                  {callStatus === "connecting" && "Connecting..."}
                  {callStatus === "connected" &&
                    `Connected - ${formatDuration(callStats.duration)}`}
                  {callStatus === "ended" && "Call Ended"}
                </span>
              </div>
              <Badge
                variant="secondary"
                className="bg-green-100 text-green-800"
              >
                {callStats.quality} quality
              </Badge>
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsFullscreen(!isFullscreen)}
                className="text-white hover:bg-gray-700"
              >
                {isFullscreen ? (
                  <Minimize className="h-4 w-4" />
                ) : (
                  <Maximize className="h-4 w-4" />
                )}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowChat(!showChat)}
                className="text-white hover:bg-gray-700"
              >
                <MessageSquare className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Main Video Area */}
          <div className="flex-1 flex">
            {/* Video Container */}
            <div
              className={`${showChat ? "flex-1" : "w-full"} relative bg-black`}
            >
              {callStatus === "connecting" && (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-900">
                  <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-health-primary mx-auto mb-4"></div>
                    <p className="text-lg">Connecting to Dr. {doctorName}...</p>
                    <p className="text-sm text-gray-400">
                      Please wait while we establish the connection
                    </p>
                  </div>
                </div>
              )}

              {callStatus === "connected" && (
                <>
                  {/* Remote Video (Doctor) */}
                  <div className="relative w-full h-full">
                    <video
                      ref={remoteVideoRef}
                      className="w-full h-full object-cover"
                      autoPlay
                      playsInline
                    />
                    {/* Doctor Info Overlay */}
                    <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-sm rounded-lg p-3">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-health-primary rounded-full flex items-center justify-center">
                          <span className="text-white font-semibold">
                            {doctorName
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </span>
                        </div>
                        <div>
                          <h3 className="font-semibold">{doctorName}</h3>
                          <p className="text-sm text-gray-300">
                            {doctorSpecialty}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Screen Share Indicator */}
                    {isScreenSharing && (
                      <div className="absolute top-4 right-4 bg-blue-600 rounded-lg p-2">
                        <div className="flex items-center space-x-2">
                          <Monitor className="h-4 w-4" />
                          <span className="text-sm">Screen Sharing</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Local Video (Patient) - Picture in Picture */}
                  <div className="absolute bottom-4 right-4 w-48 h-36 bg-gray-800 rounded-lg overflow-hidden border-2 border-gray-600">
                    {isVideoOn ? (
                      <video
                        ref={videoRef}
                        className="w-full h-full object-cover"
                        autoPlay
                        playsInline
                        muted
                      />
                    ) : (
                      <div className="w-full h-full bg-gray-700 flex items-center justify-center">
                        <div className="text-center">
                          <VideoOff className="h-8 w-8 mx-auto mb-2 text-gray-400" />
                          <p className="text-xs text-gray-400">Video Off</p>
                        </div>
                      </div>
                    )}
                    <div className="absolute bottom-2 left-2 text-xs bg-black/50 px-2 py-1 rounded">
                      You
                    </div>
                  </div>
                </>
              )}

              {callStatus === "ended" && (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-900">
                  <div className="text-center">
                    <PhoneOff className="h-16 w-16 mx-auto mb-4 text-red-500" />
                    <p className="text-xl mb-2">Call Ended</p>
                    <p className="text-sm text-gray-400">
                      Duration: {formatDuration(callStats.duration)}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Chat Panel */}
            {showChat && (
              <div className="w-80 bg-gray-800 border-l border-gray-700 flex flex-col">
                <div className="p-4 border-b border-gray-700">
                  <h3 className="font-semibold flex items-center">
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Chat
                  </h3>
                </div>
                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                  {chatMessages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`${
                        msg.type === "sent"
                          ? "ml-4 bg-health-primary text-white"
                          : "mr-4 bg-gray-700 text-gray-100"
                      } p-3 rounded-lg`}
                    >
                      <div className="text-xs opacity-75 mb-1">
                        {msg.sender} • {msg.time}
                      </div>
                      <div className="text-sm">{msg.message}</div>
                    </div>
                  ))}
                </div>
                <div className="p-4 border-t border-gray-700">
                  <div className="flex space-x-2">
                    <input
                      type="text"
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyPress={(e) => e.key === "Enter" && sendMessage()}
                      placeholder="Type a message..."
                      className="flex-1 bg-gray-700 text-white px-3 py-2 rounded-lg text-sm"
                    />
                    <Button size="sm" onClick={sendMessage}>
                      Send
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Control Bar */}
          <div className="p-4 bg-gray-800 border-t border-gray-700">
            <div className="flex items-center justify-center space-x-4">
              {/* Audio Control */}
              <Button
                variant={isAudioOn ? "secondary" : "destructive"}
                size="lg"
                onClick={toggleAudio}
                className="rounded-full w-12 h-12"
              >
                {isAudioOn ? (
                  <Mic className="h-5 w-5" />
                ) : (
                  <MicOff className="h-5 w-5" />
                )}
              </Button>

              {/* Video Control */}
              <Button
                variant={isVideoOn ? "secondary" : "destructive"}
                size="lg"
                onClick={toggleVideo}
                className="rounded-full w-12 h-12"
              >
                {isVideoOn ? (
                  <Camera className="h-5 w-5" />
                ) : (
                  <VideoOff className="h-5 w-5" />
                )}
              </Button>

              {/* Screen Share */}
              <Button
                variant={isScreenSharing ? "default" : "secondary"}
                size="lg"
                onClick={toggleScreenShare}
                className="rounded-full w-12 h-12"
              >
                <Monitor className="h-5 w-5" />
              </Button>

              {/* End Call */}
              <Button
                variant="destructive"
                size="lg"
                onClick={handleEndCall}
                className="rounded-full w-14 h-14 bg-red-600 hover:bg-red-700"
              >
                <PhoneOff className="h-6 w-6" />
              </Button>

              {/* Settings */}
              <Button
                variant="secondary"
                size="lg"
                className="rounded-full w-12 h-12"
              >
                <Settings className="h-5 w-5" />
              </Button>

              {/* Share */}
              <Button
                variant="secondary"
                size="lg"
                className="rounded-full w-12 h-12"
              >
                <Share className="h-5 w-5" />
              </Button>
            </div>

            {/* Call Stats */}
            <div className="flex items-center justify-center space-x-6 mt-4 text-sm text-gray-400">
              <div className="flex items-center space-x-1">
                <Clock className="h-4 w-4" />
                <span>{formatDuration(callStats.duration)}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Users className="h-4 w-4" />
                <span>{callStats.participants} participants</span>
              </div>
              <div className="flex items-center space-x-1">
                <Video className="h-4 w-4" />
                <span className="capitalize">{callStats.quality} quality</span>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
