import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import profileImage from '@/assets/default-avatar.png';

import { 
  Clock, 
  Users, 
  MapPin, 
  BookOpen, 
  Trophy, 
  Calendar,
  ArrowRight,
  TrendingUp,
  Target,
  GraduationCap,
  Download
} from "lucide-react";
import careerPathsVisual from "@/assets/career-paths-visual.jpg";
import knowledgePattern from "@/assets/knowledge-pattern.jpg";

const Dashboard = () => {
  const user = {
    name: "Student",
    avatar: profileImage
  };

  const quickStats = [
    { label: "Matched Careers", value: "3", subtext: "92% • 85% • 78%", icon: Target },
    { label: "Local Colleges", value: "15", subtext: "within 20km", icon: MapPin },
    { label: "Avg. Distance", value: "5km", subtext: "from your location", icon: MapPin }
  ];

  const timelineItems = [
    {
      title: "Admission Deadlines",
      detail: "IIT Bombay",
      status: "Urgent: 2 days left",
      type: "urgent",
      icon: Clock
    },
    {
      title: "Scholarships",
      detail: "Reliance Foundation",
      status: "Open: 3 weeks left",
      type: "medium",
      icon: Trophy
    },
    {
      title: "Upcoming Exams",
      detail: "JEE Mains",
      status: "Scheduled: April 24th",
      type: "info",
      icon: Calendar
    }
  ];

  const careerSuggestions = [
    {
      name: "Science Stream",
      description: "Engineering, medicine, research.",
      match: 92,
      color: "bg-primary"
    },
    {
      name: "Commerce Stream", 
      description: "Finance, accounting, management.",
      match: 85,
      color: "bg-secondary"
    },
    {
      name: "Arts Stream",
      description: "Humanities, social sciences, creative arts.",
      match: 78,
      color: "bg-accent"
    }
  ];

  const visualCareers = [
    {
      title: "Engineering",
      subtitle: "B.Tech → Software Engineer",
      image: careerPathsVisual,
      gradient: "from-primary to-primary-glow"
    },
    {
      title: "Medical",
      subtitle: "MBBS → Doctor, Surgeon", 
      image: knowledgePattern,
      gradient: "from-secondary to-secondary-glow"
    }
  ];

  const studyResources = [
    { title: "E-Books", description: "Library of various subjects.", icon: BookOpen },
    { title: "Mock Tests", description: "Prepare for entrance exams.", icon: Target }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation user={user} />
      
      <main className="container mx-auto px-6 py-8 space-y-8">
        {/* Welcome Section */}
        <div className="animate-fade-in">
          <h1 className="text-4xl font-bold text-foreground mb-2">
            Hello, {user.name}!
          </h1>
          <p className="text-lg text-muted-foreground">
            Welcome back to EduPath, your personalized career guidance platform.
          </p>
        </div>

        {/* Profile Completion Card */}
        <Card className="bg-gradient-primary text-primary-foreground card-elevated animate-slide-up">
          <CardContent className="p-6">
            <div className="flex items-center space-x-6">
              <div className="relative">
                <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center">
                  <GraduationCap className="h-10 w-10" />
                </div>
                <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
                  <span className="text-xs font-bold text-secondary-foreground">✓</span>
                </div>
              </div>
              
              <div className="flex-1">
                <h3 className="text-xl font-semibold mb-2">Profile Completion</h3>
                <p className="text-primary-foreground/90 mb-3">
                  Complete your profile to unlock personalized recommendations.
                </p>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Progress</span>
                    <span className="font-semibold">60% Complete</span>
                  </div>
                  <Progress value={60} className="h-2" />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {quickStats.map((stat, index) => (
            <Card key={index} className="card-interactive animate-bounce-in">
              <CardContent className="p-6 text-center">
                <stat.icon className="h-8 w-8 mx-auto mb-4 text-primary" />
                <div className="text-3xl font-bold text-foreground mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
                <div className="text-xs text-muted-foreground mt-1">{stat.subtext}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Timeline Tracker */}
            <Card className="card-elevated">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calendar className="h-5 w-5 text-primary" />
                  <span>Timeline Tracker</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {timelineItems.map((item, index) => (
                  <div key={index} className="flex items-start space-x-4 p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                    <div className={`p-2 rounded-full ${
                      item.type === 'urgent' ? 'bg-destructive/10' :
                      item.type === 'medium' ? 'bg-accent/10' : 'bg-primary/10'
                    }`}>
                      <item.icon className={`h-4 w-4 ${
                        item.type === 'urgent' ? 'text-destructive' :
                        item.type === 'medium' ? 'text-accent' : 'text-primary'
                      }`} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="font-medium">{item.title}</h4>
                        <Badge variant={item.type === 'urgent' ? 'destructive' : 'secondary'} className="text-xs">
                          {item.type === 'urgent' ? 'High Urgency' : 
                           item.type === 'medium' ? 'Medium' : 'Info'}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{item.detail}</p>
                      <p className="text-sm font-medium">{item.status}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* AI-Powered Suggestions */}
            <Card className="card-elevated">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  <span>AI-Powered Suggestions</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {careerSuggestions.map((career, index) => (
                  <div key={index} className="p-4 border rounded-lg hover:shadow-md transition-all">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium">{career.name}</h4>
                      <span className="text-sm font-semibold text-primary">{career.match}%</span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">{career.description}</p>
                    <Progress value={career.match} className="h-2" />
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* Visual Career Paths */}
            <Card className="card-elevated">
              <CardHeader>
                <CardTitle>Visual Career Paths</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {visualCareers.map((career, index) => (
                  <div 
                    key={index}
                    className="relative rounded-xl overflow-hidden bg-gradient-to-br cursor-pointer hover-lift"
                    style={{
                      backgroundImage: `url(${career.image})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center'
                    }}
                  >
                    <div className={`absolute inset-0 bg-gradient-to-r ${career.gradient} opacity-90`} />
                    <div className="relative z-10 p-6 text-white">
                      <h4 className="font-semibold text-lg">{career.title}</h4>
                      <p className="text-sm opacity-90">{career.subtitle}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Study Resources */}
            <Card className="card-elevated">
              <CardHeader>
                <CardTitle>Study Resources</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {studyResources.map((resource, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <resource.icon className="h-4 w-4 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-medium text-sm">{resource.title}</h4>
                        <p className="text-xs text-muted-foreground">{resource.description}</p>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-muted-foreground" />
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;