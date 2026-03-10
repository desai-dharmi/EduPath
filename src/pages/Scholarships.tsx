import Navigation from "@/components/Navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import profileImage from '@/assets/default-avatar.png';

import { 
  Search,
  Download,
  Calendar,
  DollarSign,
  Users,
  BookOpen,
  Award,
  Clock,
  Filter,
  ExternalLink
} from "lucide-react";
import knowledgePattern from "@/assets/knowledge-pattern.jpg";

interface Scholarship {
  id: string;
  title: string;
  description: string;
  amount: string;
  deadline: string;
  eligibility: string[];
  category: string;
  provider: string;
  applicants: number;
  image: string;
  status: 'open' | 'closing-soon' | 'closed';
}

interface StudyResource {
  id: string;
  title: string;
  description: string;
  type: 'ebook' | 'guide' | 'practice' | 'video';
  category: string;
  downloadCount: number;
  image: string;
}

const scholarships: Scholarship[] = [
  {
    id: '1',
    title: 'Merit Scholarship Program',
    description: 'For students with outstanding academic records. Covers tuition fees and provides a monthly stipend.',
    amount: '₹50,000/year',
    deadline: 'July 31, 2024',
    eligibility: ['Academic Excellence', 'Class 12 Pass', 'Family Income < ₹3 LPA'],
    category: 'Merit-Based',
    provider: 'National Education Foundation',
    applicants: 2847,
    image: knowledgePattern,
    status: 'closing-soon'
  },
  {
    id: '2',
    title: 'Need-Based Financial Aid',
    description: 'Assistance for students facing financial difficulties. Covers partial or full tuition fees.',
    amount: '₹25,000/year',
    deadline: 'August 15, 2024',
    eligibility: ['Financial Need', 'Academic Merit', 'Regular Attendance'],
    category: 'Need-Based',
    provider: 'State Government',
    applicants: 1634,
    image: knowledgePattern,
    status: 'open'
  },
  {
    id: '3',
    title: 'STEM Excellence Award',
    description: 'For students pursuing STEM fields. Includes research grants and mentorship.',
    amount: '₹75,000/year',
    deadline: 'September 30, 2024',
    eligibility: ['STEM Field', 'Research Interest', 'Innovation Projects'],
    category: 'Subject-Specific',
    provider: 'Science & Technology Council',
    applicants: 892,
    image: knowledgePattern,
    status: 'open'
  }
];

const studyResources: StudyResource[] = [
  {
    id: '1',
    title: 'Class 10 Study Guides',
    description: 'Comprehensive guides for all subjects in Class 10.',
    type: 'guide',
    category: 'Class 10',
    downloadCount: 15420,
    image: knowledgePattern
  },
  {
    id: '2',
    title: 'Class 12 Practice Papers',
    description: 'Access practice papers and sample questions for exams.',
    type: 'practice',
    category: 'Class 12',
    downloadCount: 23180,
    image: knowledgePattern
  },
  {
    id: '3',
    title: 'Career Exploration eBook',
    description: 'Explore various career paths and make informed decisions.',
    type: 'ebook',
    category: 'Career Guidance',
    downloadCount: 8750,
    image: knowledgePattern
  },
  {
    id: '4',
    title: 'College Application Guide',
    description: 'A step-by-step guide to navigate the application process.',
    type: 'guide',
    category: 'College Prep',
    downloadCount: 12340,
    image: knowledgePattern
  }
];

const Scholarships = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [subjectFilter, setSubjectFilter] = useState("all");
  const [offlineAccess, setOfflineAccess] = useState(false);

  const user = {
    name: "Student",
    avatar: profileImage
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open': return 'bg-secondary text-secondary-foreground';
      case 'closing-soon': return 'bg-accent text-accent-foreground';
      case 'closed': return 'bg-muted text-muted-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'open': return 'Open';
      case 'closing-soon': return 'Closing Soon';
      case 'closed': return 'Closed';
      default: return 'Unknown';
    }
  };

  const getResourceIcon = (type: string) => {
    switch (type) {
      case 'ebook': return BookOpen;
      case 'guide': return Award;
      case 'practice': return Users;
      case 'video': return Users;
      default: return BookOpen;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation user={user} />
      
      <main className="container mx-auto px-6 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-4">
            Find Your Scholarship
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore opportunities to fund your education.
          </p>
        </div>

        {/* Filters */}
        <Card className="card-elevated mb-8">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
              <div className="space-y-2">
                <label className="text-sm font-medium">Class</label>
                <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                  <SelectTrigger className="focus-ring">
                    <SelectValue placeholder="All Classes" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Classes</SelectItem>
                    <SelectItem value="class10">Class 10</SelectItem>
                    <SelectItem value="class12">Class 12</SelectItem>
                    <SelectItem value="graduate">Graduate</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Subject</label>
                <Select value={subjectFilter} onValueChange={setSubjectFilter}>
                  <SelectTrigger className="focus-ring">
                    <SelectValue placeholder="All Subjects" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Subjects</SelectItem>
                    <SelectItem value="science">Science</SelectItem>
                    <SelectItem value="commerce">Commerce</SelectItem>
                    <SelectItem value="arts">Arts</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Medium</label>
                <Select>
                  <SelectTrigger className="focus-ring">
                    <SelectValue placeholder="All Languages" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="english">English</SelectItem>
                    <SelectItem value="hindi">Hindi</SelectItem>
                    <SelectItem value="regional">Regional</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center space-x-2">
                <Switch 
                  id="offline-access" 
                  checked={offlineAccess}
                  onCheckedChange={setOfflineAccess}
                />
                <label htmlFor="offline-access" className="text-sm font-medium">
                  Enable Offline Access
                </label>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Scholarships Section */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-foreground mb-6">Available Scholarships</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {scholarships.map((scholarship) => (
              <Card key={scholarship.id} className="card-interactive overflow-hidden">
                <div 
                  className="h-32 bg-cover bg-center relative"
                  style={{ backgroundImage: `url(${scholarship.image})` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/80 to-secondary/80" />
                  <div className="absolute top-4 right-4">
                    <Badge className={getStatusColor(scholarship.status)}>
                      {getStatusText(scholarship.status)}
                    </Badge>
                  </div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <p className="text-sm opacity-90">Deadline: {scholarship.deadline}</p>
                  </div>
                </div>

                <CardContent className="p-6">
                  <h3 className="font-bold text-lg mb-2">{scholarship.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                    {scholarship.description}
                  </p>

                  <div className="space-y-3 mb-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <DollarSign className="h-4 w-4 text-secondary" />
                        <span className="font-medium">{scholarship.amount}</span>
                      </div>
                      <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                        <Users className="h-3 w-3" />
                        <span>{scholarship.applicants.toLocaleString()}</span>
                      </div>
                    </div>

                    <div>
                      <p className="text-sm font-medium mb-1">Eligibility:</p>
                      <div className="flex flex-wrap gap-1">
                        {scholarship.eligibility.slice(0, 2).map((req, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {req}
                          </Badge>
                        ))}
                        {scholarship.eligibility.length > 2 && (
                          <Badge variant="secondary" className="text-xs">
                            +{scholarship.eligibility.length - 2}
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>

                  <Button className="w-full btn-hero group">
                    Apply Now
                    <ExternalLink className="h-4 w-4 ml-2 transition-transform group-hover:translate-x-1" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Study Materials Section */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-foreground">Study Materials & eBooks</h2>
            <p className="text-muted-foreground">Downloadable resources to boost your preparation.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {studyResources.map((resource) => (
              <Card key={resource.id} className="card-interactive">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div 
                      className="w-20 h-20 rounded-lg bg-cover bg-center relative flex-shrink-0"
                      style={{ backgroundImage: `url(${resource.image})` }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/80 to-secondary/80 rounded-lg" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        {(() => {
                          const IconComponent = getResourceIcon(resource.type);
                          return <IconComponent className="h-6 w-6 text-white" />;
                        })()}
                      </div>
                    </div>

                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-semibold">{resource.title}</h3>
                        <Badge variant="secondary" className="text-xs">
                          {resource.type.toUpperCase()}
                        </Badge>
                      </div>
                      
                      <p className="text-sm text-muted-foreground mb-3">
                        {resource.description}
                      </p>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                          <Download className="h-3 w-3" />
                          <span>{resource.downloadCount.toLocaleString()} downloads</span>
                        </div>
                        
                        <Button size="sm" className="btn-accent">
                          <Download className="h-3 w-3 mr-1" />
                          Download
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-8">
            <Button variant="outline" className="focus-ring">
              Load More Resources
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Scholarships;