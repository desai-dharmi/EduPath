import Navigation from "@/components/Navigation";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import profileImage from '@/assets/default-avatar.png';
import { 
  User, 
  Mail, 
  Phone, 
  School, 
  GraduationCap,
  Settings,
  Bell,
  Globe,
  Heart,
  BookOpen,
  Trophy,
  LogOut,
  Edit,
  ChevronRight,
  Star,
  Calendar
} from "lucide-react";

const Profile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [notifications, setNotifications] = useState(true);
  
  const user = {
    name: "Student",
    email: "student@example.com",
    phone: "+91 98765 43210",
    school: "Government Senior Secondary School",
    grade: "12th Grade",
    avatar: profileImage,
    joinDate: "January 2024",
    completionRate: 60
  };

  const [formData, setFormData] = useState({
    fullName: user.name,
    email: user.email,
    phone: user.phone,
    school: user.school,
    grade: user.grade
  });

  const savedItems = [
    { type: 'courses', count: 8, icon: BookOpen },
    { type: 'colleges', count: 12, icon: GraduationCap },
    { type: 'scholarships', count: 5, icon: Trophy }
  ];

  const recentActivity = [
    {
      id: 1,
      action: 'Completed Aptitude Quiz',
      date: '2 days ago',
      icon: Star
    },
    {
      id: 2,
      action: 'Saved Engineering College',
      date: '1 week ago',
      icon: Heart
    },
    {
      id: 3,
      action: 'Applied for Merit Scholarship',
      date: '2 weeks ago',
      icon: Trophy
    }
  ];

  const handleSave = () => {
    setIsEditing(false);
    // Save logic here
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation user={user} />
      
      <main className="container mx-auto px-6 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-4">
            <span className="text-muted-foreground">Manage Your</span>{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Profile
            </span>
          </h1>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          {/* Profile Header Card */}
<Card className="card-elevated overflow-hidden">
  <div className="bg-gradient-hero h-32 relative">
    <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-secondary/90" />
  </div>
  
  <CardContent className="pt-0 pb-6">
    <div className="flex items-start justify-between -mt-16 relative z-10">
      {/* Left side with avatar and info */}
      <div className="flex items-start gap-6">
        <div className="relative">
          <img
            src={user.avatar}
            alt={user.name}
            className="w-32 h-32 rounded-full border-4 border-background object-cover shadow-lg"
          />
          <Button 
            size="icon" 
            variant="secondary"
            className="absolute bottom-2 right-2 h-8 w-8 rounded-full shadow-lg"
          >
            <Edit className="h-4 w-4" />
          </Button>
        </div>
        
        <div className="pt-2">
          {/* Larger font for student name - removed email */}
          <h2 className="text-5xl font-bold text-foreground mb-3">{user.name}</h2>
          
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              <span>Joined {user.joinDate}</span>
            </div>
            <Badge variant="secondary" className="ml-2">
              Profile {user.completionRate}% Complete
            </Badge>
          </div>
        </div>
      </div>

      {/* Right side with edit button */}
      <Button 
        variant="outline" 
        onClick={() => setIsEditing(!isEditing)}
        className="mt-2"
      >
        {isEditing ? 'Cancel' : 'Edit Profile'}
      </Button>
    </div>
  </CardContent>
</Card>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Account Details */}
              <Card className="card-elevated">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle>Account Details</CardTitle>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setIsEditing(!isEditing)}
                  >
                    {isEditing ? 'Cancel' : 'Edit'}
                  </Button>
                </CardHeader>
                
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="fullName">Full Name</Label>
                      <Input
                        id="fullName"
                        value={formData.fullName}
                        onChange={(e) => handleInputChange('fullName', e.target.value)}
                        disabled={!isEditing}
                        className="focus-ring"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        disabled={!isEditing}
                        className="focus-ring"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        disabled={!isEditing}
                        className="focus-ring"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="school">School</Label>
                      <Input
                        id="school"
                        value={formData.school}
                        onChange={(e) => handleInputChange('school', e.target.value)}
                        disabled={!isEditing}
                        className="focus-ring"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="grade">Grade</Label>
                    {isEditing ? (
                      <Select value={formData.grade} onValueChange={(value) => handleInputChange('grade', value)}>
                        <SelectTrigger className="focus-ring">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="10th Grade">10th Grade</SelectItem>
                          <SelectItem value="11th Grade">11th Grade</SelectItem>
                          <SelectItem value="12th Grade">12th Grade</SelectItem>
                          <SelectItem value="Graduate">Graduate</SelectItem>
                        </SelectContent>
                      </Select>
                    ) : (
                      <Input value={formData.grade} disabled className="focus-ring" />
                    )}
                  </div>

                  {isEditing && (
                    <div className="flex justify-end">
                      <Button onClick={handleSave} className="btn-hero">
                        Save Changes
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Preferences */}
              <Card className="card-elevated">
                <CardHeader>
                  <CardTitle>Preferences</CardTitle>
                </CardHeader>
                
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="language">Language</Label>
                      <Select defaultValue="english">
                        <SelectTrigger className="w-full mt-2 focus-ring">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="english">English</SelectItem>
                          <SelectItem value="hindi">हिंदी (Hindi)</SelectItem>
                          <SelectItem value="bengali">বাংলা (Bengali)</SelectItem>
                          <SelectItem value="telugu">తెలుగు (Telugu)</SelectItem>
                          <SelectItem value="marathi">मराठी (Marathi)</SelectItem>
                          <SelectItem value="tamil">தமிழ் (Tamil)</SelectItem>
                          <SelectItem value="gujarati">ગુજરાતી (Gujarati)</SelectItem>
                          <SelectItem value="kannada">ಕನ್ನಡ (Kannada)</SelectItem>
                          <SelectItem value="malayalam">മലയാളം (Malayalam)</SelectItem>
                          <SelectItem value="punjabi">ਪੰਜਾਬੀ (Punjabi)</SelectItem>
                          <SelectItem value="urdu">اردو (Urdu)</SelectItem>
                          <SelectItem value="assamese">অসমীয়া (Assamese)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Email Notifications</Label>
                        <p className="text-sm text-muted-foreground">
                          Receive updates about deadlines and opportunities
                        </p>
                      </div>
                      <Switch 
                        checked={notifications}
                        onCheckedChange={setNotifications}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Saved Items */}
              <Card className="card-elevated">
                <CardHeader>
                  <CardTitle className="text-lg">Saved Items</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {savedItems.map((item) => (
                    <div key={item.type} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors cursor-pointer">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-primary/10 rounded-lg">
                          <item.icon className="h-4 w-4 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium text-sm capitalize">Saved {item.type}</p>
                          <p className="text-xs text-muted-foreground">{item.count} items</p>
                        </div>
                      </div>
                      <ChevronRight className="h-4 w-4 text-muted-foreground" />
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Recent Activity */}
              <Card className="card-elevated">
                <CardHeader>
                  <CardTitle className="text-lg">Recent Activity</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {recentActivity.map((activity) => (
                    <div key={activity.id} className="flex items-start space-x-3">
                      <div className="p-2 bg-secondary/10 rounded-lg mt-1">
                        <activity.icon className="h-3 w-3 text-secondary" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">{activity.action}</p>
                        <p className="text-xs text-muted-foreground">{activity.date}</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Account Actions */}
              <Card className="card-elevated">
                <CardHeader>
                  <CardTitle className="text-lg">Account Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Link to="/settings">
                    <Button variant="outline" className="w-full justify-start focus-ring">
                      <Settings className="h-4 w-4 mr-2" />
                      Settings
                    </Button>
                  </Link>
                  <Link to="/settings">
                    <Button variant="outline" className="w-full justify-start focus-ring">
                      <Bell className="h-4 w-4 mr-2" />
                      Notification Settings
                    </Button>
                  </Link>
                  <Link to="/settings">
                    <Button variant="outline" className="w-full justify-start focus-ring">
                      <Globe className="h-4 w-4 mr-2" />
                      Language & Region
                    </Button>
                  </Link>
                  
                  <Separator className="my-4" />
                  
                  <Button variant="outline" className="w-full justify-start text-destructive hover:bg-destructive/10 focus-ring">
                    <LogOut className="h-4 w-4 mr-2" />
                    Logout
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Profile;