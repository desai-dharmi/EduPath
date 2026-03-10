import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, ArrowRight, TrendingUp, DollarSign, Clock, Users, MessageCircle, Send, Bot, User, Loader2, X } from "lucide-react";
import careerPathsVisual from "@/assets/career-paths-visual.jpg";
import knowledgePattern from "@/assets/knowledge-pattern.jpg";
import collegeCampus from "@/assets/college-campus.jpg";
import { useNavigate } from 'react-router-dom';
import profileImage from '@/assets/default-avatar.png';
import { useState, useRef, useEffect } from 'react';

interface CareerPath {
  id: string;
  title: string;
  degree: string;
  description: string;
  image: string;
  averageSalary: string;
  duration: string;
  demandLevel: 'high' | 'medium' | 'low';
  topSkills: string[];
  careerOptions: string[];
  gradient: string;
}

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

const careerPaths: CareerPath[] = [
  {
    id: 'bcom',
    title: 'Bachelor of Commerce',
    degree: '(B.Com)',
    description: 'A versatile degree leading to various finance and accounting roles.',
    image: careerPathsVisual,
    averageSalary: '₹3-8 LPA',
    duration: '3 years',
    demandLevel: 'high',
    topSkills: ['Financial Analysis', 'Accounting', 'Business Strategy', 'Tax Planning'],
    careerOptions: ['Chartered Accountant', 'Financial Analyst', 'Investment Banker', 'Business Consultant'],
    gradient: 'from-primary to-primary-glow'
  },
  {
    id: 'bsc',
    title: 'Bachelor of Science',
    degree: '(B.Sc)',
    description: 'Explore diverse scientific fields and research opportunities.',
    image: knowledgePattern,
    averageSalary: '₹2.5-7 LPA',
    duration: '3 years',
    demandLevel: 'high',
    topSkills: ['Research Methodology', 'Data Analysis', 'Laboratory Techniques', 'Scientific Writing'],
    careerOptions: ['Research Scientist', 'Lab Technician', 'Environmental Consultant', 'Quality Analyst'],
    gradient: 'from-secondary to-secondary-glow'
  },
  {
    id: 'be',
    title: 'Bachelor of Engineering',
    degree: '(B.E)',
    description: 'A gateway to engineering disciplines and technological innovation.',
    image: collegeCampus,
    averageSalary: '₹4-12 LPA',
    duration: '4 years',
    demandLevel: 'high',
    topSkills: ['Problem Solving', 'Technical Design', 'Programming', 'Project Management'],
    careerOptions: ['Software Engineer', 'Civil Engineer', 'Mechanical Engineer', 'Electronics Engineer'],
    gradient: 'from-accent to-accent-glow'
  },
  {
    id: 'ba',
    title: 'Bachelor of Arts',
    degree: '(B.A)',
    description: 'A broad foundation for careers in humanities, social sciences, and more.',
    image: careerPathsVisual,
    averageSalary: '₹2-6 LPA',
    duration: '3 years',
    demandLevel: 'medium',
    topSkills: ['Communication', 'Critical Thinking', 'Research', 'Creative Writing'],
    careerOptions: ['Journalist', 'Teacher', 'Content Writer', 'Social Worker'],
    gradient: 'from-primary to-secondary'
  },
  {
    id: 'bba',
    title: 'Bachelor of Business Administration',
    degree: '(BBA)',
    description: 'Develop management and leadership skills for business careers.',
    image: collegeCampus,
    averageSalary: '₹3-10 LPA',
    duration: '3 years',
    demandLevel: 'medium',
    topSkills: ['Leadership', 'Strategic Planning', 'Marketing', 'Operations Management'],
    careerOptions: ['Business Manager', 'Marketing Executive', 'HR Manager', 'Entrepreneur'],
    gradient: 'from-accent to-primary'
  },
  {
    id: 'mbbs',
    title: 'Bachelor of Medicine, Bachelor of Surgery',
    degree: '(MBBS)',
    description: 'Become a medical professional and serve in healthcare.',
    image: knowledgePattern,
    averageSalary: '₹5-15 LPA',
    duration: '5.5 years',
    demandLevel: 'high',
    topSkills: ['Medical Knowledge', 'Patient Care', 'Diagnosis', 'Surgery'],
    careerOptions: ['General Physician', 'Specialist Doctor', 'Surgeon', 'Medical Researcher'],
    gradient: 'from-secondary to-accent'
  }
];

// Enhanced fallback responses for the chatbot
const getFallbackResponse = (message: string): string => {
  const lowerMessage = message.toLowerCase();
  
  if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
    return "Hello! I'm here to help with career guidance. What would you like to know about career options after 10th or 12th?";
  }
  
  if (lowerMessage.includes('career') || lowerMessage.includes('stream') || lowerMessage.includes('path')) {
    return "I can help you explore careers in Science, Commerce, or Arts streams. Would you like to know about specific career paths, required skills, or salary expectations?";
  }
  
  if (lowerMessage.includes('science') || lowerMessage.includes('engineering') || lowerMessage.includes('medical')) {
    return "Science stream offers excellent opportunities! Popular choices include Engineering, Medicine, Research, Data Science, Biotechnology, or Architecture. The average salary ranges from ₹4-15 LPA depending on the specialization. Want details on any specific field?";
  }
  
  if (lowerMessage.includes('commerce') || lowerMessage.includes('business') || lowerMessage.includes('account')) {
    return "Commerce stream has diverse options: Chartered Accountancy (CA), Business Management (BBA/MBA), Finance, Economics, Banking, or Entrepreneurship. The average salary ranges from ₹3-12 LPA. Interested in any specific career?";
  }
  
  if (lowerMessage.includes('arts') || lowerMessage.includes('humanities') || lowerMessage.includes('ba')) {
    return "Arts/Humanities offer creative and impactful paths like Psychology, Law, Journalism, Teaching, Civil Services, Design, or Creative Arts. The average salary ranges from ₹2-8 LPA with high growth potential in many fields. Want to know more about a specific option?";
  }
  
  if (lowerMessage.includes('college') || lowerMessage.includes('university') || lowerMessage.includes('institute')) {
    return "I can help you find colleges based on your preferred stream and location. Top institutions include IITs, NITs, DU colleges, IIMs, and medical colleges. What stream are you interested in, and which location preferences do you have?";
  }
  
  if (lowerMessage.includes('scholarship') || lowerMessage.includes('financial') || lowerMessage.includes('fee')) {
    return "There are various scholarships available for Indian students: National Scholarship Portal, Merit-based scholarships, Need-based scholarships, and specific institution scholarships. Would you like information about scholarships for a particular stream or competitive exams?";
  }
  
  if (lowerMessage.includes('aptitude') || lowerMessage.includes('test') || lowerMessage.includes('exam')) {
    return "Aptitude tests help identify your strengths and suitable career paths. Common exams include JEE (Engineering), NEET (Medical), CLAT (Law), CUET (University admissions), and various design entrance exams. Want to know about preparation for any specific exam?";
  }
  
  if (lowerMessage.includes('skill') || lowerMessage.includes('require') || lowerMessage.includes('need')) {
    return "Different careers require different skill sets. Technical fields need analytical skills, commerce requires numerical ability, and arts values creativity and communication. Want to know about skills needed for a specific career?";
  }
  
  if (lowerMessage.includes('salary') || lowerMessage.includes('income') || lowerMessage.includes('earning')) {
    return "Salaries vary by field: Engineering (₹4-12 LPA), Medical (₹5-15 LPA), Commerce (₹3-10 LPA), Arts (₹2-8 LPA). These are starting salaries that grow with experience and specialization. Want details for a specific profession?";
  }
  
  if (lowerMessage.includes('commerce') || lowerMessage.includes('b.com')) {
    return "A Bachelor of Commerce (B.Com) opens doors to careers in accounting, finance, and business. Graduates often pursue roles like Chartered Accountant, Financial Analyst, or Business Consultant. The average salary ranges from ₹3-8 LPA.";
  } else if (lowerMessage.includes('science') || lowerMessage.includes('b.sc')) {
    return "A Bachelor of Science (B.Sc) provides a foundation in scientific principles. Career options include Research Scientist, Lab Technician, or Environmental Consultant. The average salary ranges from ₹2.5-7 LPA.";
  } else if (lowerMessage.includes('engineering') || lowerMessage.includes('b.e') || lowerMessage.includes('b.tech')) {
    return "Engineering degrees (B.E/B.Tech) lead to careers in various technical fields like Software Engineering, Civil Engineering, or Mechanical Engineering. The average salary ranges from ₹4-12 LPA.";
  } else if (lowerMessage.includes('arts') || lowerMessage.includes('b.a')) {
    return "A Bachelor of Arts (B.A) offers diverse career paths in humanities, social sciences, journalism, teaching, and content creation. The average salary ranges from ₹2-6 LPA.";
  } else if (lowerMessage.includes('business') || lowerMessage.includes('bba')) {
    return "A Bachelor of Business Administration (BBA) develops management skills for careers in business management, marketing, HR, or entrepreneurship. The average salary ranges from ₹3-10 LPA.";
  } else if (lowerMessage.includes('medical') || lowerMessage.includes('mbbs') || lowerMessage.includes('doctor')) {
    return "An MBBS degree leads to medical careers as doctors, surgeons, or medical researchers. It requires 5.5 years of study including internship. The average salary ranges from ₹5-15 LPA.";
  } else if (lowerMessage.includes('job') || lowerMessage.includes('career')) {
    return "Each degree path leads to multiple career options. Consider your interests, skills, and market demand when choosing a path. Would you like information about a specific field?";
  } else {
    return "I'm here to help you explore career paths after 10th and 12th. You can ask me about different streams, career options, colleges, exam preparation, salaries, or skills needed for specific fields. How can I assist you today?";
  }
};

const CareerPaths = () => {
  const user = {
    name: "Student",
    avatar: profileImage
  };

  const navigate = useNavigate();
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hello! I'm your AI career guidance assistant. How can I help you with your career questions today?",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async () => {
    if (inputMessage.trim() === '') return;

    // Add user message
    const userMessage: Message = {
      id: messages.length + 1,
      text: inputMessage,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    try {
      // Try OpenAI API if available
      const apiKey = import.meta.env.VITE_OPENAI_API_KEY;
      if (apiKey) {
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`
          },
          body: JSON.stringify({
            model: 'gpt-3.5-turbo',
            messages: [
              {
                role: 'system',
                content: 'You are a career guidance assistant helping students explore career options after 10th and 12th grade in India. Provide concise, helpful information about different educational paths and careers. Keep responses under 150 words.'
              },
              {
                role: 'user',
                content: inputMessage
              }
            ],
            max_tokens: 150,
            temperature: 0.7
          })
        });

        if (!response.ok) {
          throw new Error(`API error: ${response.status}`);
        }

        const data = await response.json();
        const botResponse = data.choices[0].message.content;
        
        const botMessage: Message = {
          id: messages.length + 2,
          text: botResponse,
          sender: 'bot',
          timestamp: new Date()
        };
        
        setMessages(prev => [...prev, botMessage]);
      } else {
        // Fallback to rule-based responses
        throw new Error('No API key');
      }
    } catch (error) {
      console.error('Error calling OpenAI API:', error);
      // Fallback to rule-based if API fails or no key
      const fallbackResponse = getFallbackResponse(inputMessage);
      
      const botMessage: Message = {
        id: messages.length + 2,
        text: fallbackResponse,
        sender: 'bot',
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, botMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !isLoading) {
      handleSendMessage();
    }
  };

  const quickSuggestions = [
    "What are the best career options for Science students?",
    "How do I choose between Commerce and Arts?",
    "What colleges are good for engineering in India?",
    "How to prepare for career in medicine?"
  ];

  const getDemandColor = (level: string) => {
    switch (level) {
      case 'high': return 'bg-secondary text-secondary-foreground';
      case 'medium': return 'bg-accent text-accent-foreground';
      case 'low': return 'bg-muted text-muted-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation user={user} />
      
      <main className="container mx-auto px-6 py-8">
        {/* Header Section */}
        <div className="text-center mb-8 animate-fade-in">
          <h1 className="text-4xl font-bold mb-4">
            Find Your <span className="text-primary">Future</span>{" "}
            <span className="text-accent">Path</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore career and education opportunities after Class 10 & 12.
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Show career path for B.Com"
              className="pl-12 h-14 text-lg focus-ring"
            />
          </div>
        </div>

        {/* Section Title */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-2">Explore Degrees</h2>
          <p className="text-muted-foreground">Discover detailed career paths for each degree program</p>
        </div>

        {/* Career Path Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-slide-up">
          {careerPaths.map((path) => (
            <Card key={path.id} className="card-interactive group overflow-hidden">
              {/* Image Section with Overlay */}
              <div 
                className="relative h-48 bg-cover bg-center"
                style={{ backgroundImage: `url(${path.image})` }}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${path.gradient} opacity-85 group-hover:opacity-90 transition-opacity`} />
                
                {/* Demand Badge */}
                <div className="absolute top-4 right-4">
                  <Badge className={getDemandColor(path.demandLevel)}>
                    {path.demandLevel.charAt(0).toUpperCase() + path.demandLevel.slice(1)} Demand
                  </Badge>
                </div>
                
                {/* Title Overlay */}
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="font-bold text-lg">{path.title}</h3>
                  <p className="text-sm opacity-90">{path.degree}</p>
                </div>
              </div>

              <CardContent className="p-6">
                {/* Description */}
                <p className="text-muted-foreground mb-4 line-clamp-2">
                  {path.description}
                </p>

                {/* Key Metrics */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="flex items-center space-x-2">
                    <DollarSign className="h-4 w-4 text-secondary" />
                    <div>
                      <p className="text-sm font-medium">{path.averageSalary}</p>
                      <p className="text-xs text-muted-foreground">Avg. Salary</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4 text-primary" />
                    <div>
                      <p className="text-sm font-medium">{path.duration}</p>
                      <p className="text-xs text-muted-foreground">Duration</p>
                    </div>
                  </div>
                </div>

                {/* Top Skills */}
                <div className="mb-4">
                  <p className="text-sm font-medium mb-2">Key Skills:</p>
                  <div className="flex flex-wrap gap-1">
                    {path.topSkills.slice(0, 3).map((skill, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                    {path.topSkills.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{path.topSkills.length - 3} more
                      </Badge>
                    )}
                  </div>
                </div>

                {/* Career Options Preview */}
                <div className="mb-6">
                  <p className="text-sm font-medium mb-2">Career Paths:</p>
                  <div className="space-y-1">
                    {path.careerOptions.slice(0, 2).map((career, index) => (
                      <p key={index} className="text-sm text-muted-foreground">
                        • {career}
                      </p>
                    ))}
                    {path.careerOptions.length > 2 && (
                      <p className="text-sm text-muted-foreground">
                        • +{path.careerOptions.length - 2} more options
                      </p>
                    )}
                  </div>
                </div>

                {/* Action Button */}
                <Button className="w-full btn-hero group">
                  View Path
                  <ArrowRight className="h-4 w-4 ml-2 transition-transform group-hover:translate-x-1" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <Card className="max-w-2xl mx-auto bg-gradient-card card-elevated">
            <CardContent className="p-8">
              <TrendingUp className="h-12 w-12 mx-auto mb-4 text-primary" />
              <h3 className="text-xl font-bold mb-2">Need Personalized Guidance?</h3>
              <p className="text-muted-foreground mb-6">
                Take our aptitude quiz to get customized career recommendations based on your interests and strengths.
              </p>
              <div className="space-y-3">
                <Button className="btn-hero" onClick={() => navigate('/aptitude-quiz')}>
                Take Aptitude Quiz
                </Button>
                <Button variant="outline" className="ml-3">
                  Explore Colleges
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      {/* Chatbot Toggle Button */}
      <div className="fixed bottom-6 right-6 z-50">
        {isChatbotOpen ? (
          <div className="relative">
            <Card className="w-96 h-[500px] shadow-xl flex flex-col">
              <CardHeader className="bg-primary text-primary-foreground py-3">
                <CardTitle className="text-lg flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Bot className="h-5 w-5" />
                    AI Career Assistant
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6 text-primary-foreground hover:bg-primary/20"
                    onClick={() => setIsChatbotOpen(false)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0 flex flex-col flex-grow">
                <div className="h-72 overflow-y-auto p-4 space-y-4 flex-grow">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-xs rounded-lg px-4 py-2 ${
                          message.sender === 'user'
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted'
                        }`}
                      >
                        <div className="flex items-center gap-2 mb-1">
                          {message.sender === 'bot' ? (
                            <Bot className="h-3 w-3" />
                          ) : (
                            <User className="h-3 w-3" />
                          )}
                          <span className="text-xs opacity-70">
                            {message.timestamp.toLocaleTimeString([], { 
                              hour: '2-digit', 
                              minute: '2-digit' 
                            })}
                          </span>
                        </div>
                        <p className="text-sm text-left">{message.text}</p>
                      </div>
                    </div>
                  ))}
                  
                  {isLoading && (
                    <div className="flex justify-start">
                      <div className="bg-muted rounded-lg px-4 py-2 max-w-xs">
                        <div className="flex items-center gap-2">
                          <Bot className="h-3 w-3" />
                          <Loader2 className="h-3 w-3 animate-spin" />
                          <span className="text-xs opacity-70">AI is thinking...</span>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  <div ref={messagesEndRef} />
                </div>
                
                {/* Quick Suggestions */}
                <div className="border-t p-3 bg-muted/20">
                  <div className="grid grid-cols-2 gap-2 mb-3">
                    {quickSuggestions.map((suggestion, index) => (
                      <Button
                        key={index}
                        variant="outline"
                        size="sm"
                        className="text-xs h-10 text-left justify-start"
                        onClick={() => {
                          setInputMessage(suggestion);
                          setTimeout(() => handleSendMessage(), 100);
                        }}
                      >
                        {suggestion.split(' ').slice(0, 4).join(' ')}...
                      </Button>
                    ))}
                  </div>
                  
                  <div className="flex gap-2">
                    <Input
                      value={inputMessage}
                      onChange={(e) => setInputMessage(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder="Ask about careers, colleges, or guidance..."
                      className="flex-1"
                      disabled={isLoading}
                    />
                    <Button 
                      onClick={handleSendMessage} 
                      size="icon"
                      disabled={isLoading || inputMessage.trim() === ''}
                      className="flex-shrink-0"
                    >
                      {isLoading ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Send className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        ) : (
          <Button
            className="rounded-full h-14 w-14 shadow-lg"
            onClick={() => setIsChatbotOpen(true)}
          >
            <MessageCircle className="h-6 w-6" />
          </Button>
        )}
      </div>
    </div>
  );
};

export default CareerPaths;