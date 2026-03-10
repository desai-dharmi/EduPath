import Navigation from "@/components/Navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { apiService } from '@/services/api';
import { useEffect } from 'react';
import profileImage from '@/assets/default-avatar.png';

import { 
  Search, 
  Filter,
  MapPin, 
  Wifi, 
  Home, 
  FlaskConical, 
  BookOpen,
  Heart,
  Map,
  List,
  Star,
  Clock
} from "lucide-react";
import collegeCampus from "@/assets/college-campus.jpg";

interface College {
  id: string;
  name: string;
  distance: string;
  language: string;
  courses: string[];
  cutoff: string;
  image?: string;
  facilities: {
    hostel: boolean;
    lab: boolean;
    library: boolean;
    wifi: boolean;
  };
  rating: number;
  fees: string;
  establishedYear: number;
}

const colleges: College[] = [
  {
    id: '1',
    name: 'Tech Institute of Advanced Studies',
    distance: '15 km away',
    language: 'English',
    courses: ['Computer Science', 'Electrical Engineering'],
    cutoff: '85%',
    image: collegeCampus,
    facilities: {
      hostel: true,
      lab: true,
      library: true,
      wifi: true
    },
    rating: 4.5,
    fees: '₹45,000/year',
    establishedYear: 2008
  },
  {
    id: '2',
    name: 'National Institute of Design and Technology',
    distance: '22 km away',
    language: 'English',
    courses: ['Mechanical Engineering', 'Civil Engineering'],
    cutoff: '78%',
    image: collegeCampus,
    facilities: {
      hostel: true,
      lab: true,
      library: true,
      wifi: true
    },
    rating: 4.2,
    fees: '₹38,000/year',
    establishedYear: 1995
  },
  {
    id: '3',
    name: 'Global Business School',
    distance: '30 km away',
    language: 'English',
    courses: ['Business Administration', 'Economics'],
    cutoff: '90%',
    image: collegeCampus,
    facilities: {
      hostel: true,
      lab: false,
      library: true,
      wifi: true
    },
    rating: 4.7,
    fees: '₹52,000/year',
    establishedYear: 2001
  },
  {
    id: '4',
    name: 'Regional Government College',
    distance: '8 km away',
    language: 'Hindi',
    courses: ['Arts', 'Science', 'Commerce'],
    cutoff: '65%',
    image: collegeCampus,
    facilities: {
      hostel: false,
      lab: true,
      library: true,
      wifi: false
    },
    rating: 3.8,
    fees: '₹15,000/year',
    establishedYear: 1982
  },
  {
    id: '5',
    name: 'Metropolitan University',
    distance: '45 km away',
    language: 'English',
    courses: ['Medicine', 'Pharmacy', 'Nursing'],
    cutoff: '95%',
    image: collegeCampus,
    facilities: {
      hostel: true,
      lab: true,
      library: true,
      wifi: true
    },
    rating: 4.8,
    fees: '₹85,000/year',
    establishedYear: 1975
  }
];

const Colleges = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [streamFilter, setStreamFilter] = useState("all");
  const [languageFilter, setLanguageFilter] = useState("all");
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [savedColleges, setSavedColleges] = useState<string[]>([]);
  const [colleges, setColleges] = useState<College[]>([]);
  const [filteredColleges, setFilteredColleges] = useState<College[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
  const fetchColleges = async () => {
    try {
      const data = await apiService.getColleges();
      if (data.success) {
        setColleges(data.colleges);
        setFilteredColleges(data.colleges);
      }
    } catch (error) {
      console.error('Error fetching colleges:', error);
    } finally {
      setIsLoading(false);
    }
  };

  fetchColleges();
}, []);

  const user = {
    name: "Student",
    avatar: profileImage
  };

  const toggleSaveCollege = (collegeId: string) => {
    setSavedColleges(prev => 
      prev.includes(collegeId)
        ? prev.filter(id => id !== collegeId)
        : [...prev, collegeId]
    );
  };
  const applyFilters = async () => {
  setIsLoading(true);
  try {
    const data = await apiService.getColleges({
      stream: streamFilter !== 'all' ? streamFilter : undefined,
      language: languageFilter !== 'all' ? languageFilter : undefined
    });
    
    if (data.success) {
      setFilteredColleges(data.colleges);
    }
  } catch (error) {
    console.error('Error applying filters:', error);
  } finally {
    setIsLoading(false);
  }
};

  const getFacilityIcon = (facility: string) => {
    switch (facility) {
      case 'hostel': return Home;
      case 'lab': return FlaskConical;
      case 'library': return BookOpen;
      case 'wifi': return Wifi;
      default: return BookOpen;
    }
  };

  const getCutoffColor = (cutoff: string) => {
    const percentage = parseInt(cutoff);
    if (percentage >= 90) return 'text-destructive';
    if (percentage >= 80) return 'text-accent';
    return 'text-secondary';
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation user={user} />
      
      <main className="container mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Colleges Near You
            </h1>
            <p className="text-muted-foreground">
              Find the perfect government college for your academic journey
            </p>
          </div>
          
          {/* View Toggle */}
          <div className="flex items-center space-x-2 bg-muted rounded-lg p-1">
            <Button
              variant={viewMode === 'list' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('list')}
              className="h-8 w-8 p-0"
            >
              <List className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === 'map' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('map')}
              className="h-8 w-8 p-0"
            >
              <Map className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <Card className="card-elevated sticky top-24">
              <CardContent className="p-6">
                <div className="flex items-center space-x-2 mb-6">
                  <Filter className="h-5 w-5 text-primary" />
                  <h3 className="font-semibold">Filters</h3>
                </div>

                <div className="space-y-6">
                  {/* Search */}
                  <div>
                    <label className="text-sm font-medium mb-2 block">Search</label>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        type="search"
                        placeholder="Search colleges..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 focus-ring"
                      />
                    </div>
                  </div>

                  {/* Stream Filter */}
                  <div>
                    <label className="text-sm font-medium mb-2 block">Stream</label>
                    <Select value={streamFilter} onValueChange={setStreamFilter}>
                      <SelectTrigger className="focus-ring">
                        <SelectValue placeholder="All Streams" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Streams</SelectItem>
                        <SelectItem value="engineering">Engineering</SelectItem>
                        <SelectItem value="science">Science</SelectItem>
                        <SelectItem value="commerce">Commerce</SelectItem>
                        <SelectItem value="arts">Arts</SelectItem>
                        <SelectItem value="medicine">Medicine</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Language Filter */}
                  <div>
                    <label className="text-sm font-medium mb-2 block">Instruction Language</label>
                    <Select value={languageFilter} onValueChange={setLanguageFilter}>
                      <SelectTrigger className="focus-ring">
                        <SelectValue placeholder="All Languages" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Languages</SelectItem>
                        <SelectItem value="english">English</SelectItem>
                        <SelectItem value="hindi">Hindi</SelectItem>
                        <SelectItem value="regional">Regional</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Button className="w-full btn-hero">
                    Apply Filters
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Colleges List */}
          <div className="lg:col-span-3">
            <div className="mb-6 flex items-center justify-between">
              <p className="text-muted-foreground">
                Found {filteredColleges.length} colleges
              </p>
              <Select defaultValue="distance">
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="distance">Sort by Distance</SelectItem>
                  <SelectItem value="rating">Sort by Rating</SelectItem>
                  <SelectItem value="fees">Sort by Fees</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-6">
              {filteredColleges.map((college) => (
                <Card key={college.id} className="card-interactive overflow-hidden">
                  <div className="flex flex-col md:flex-row">
                    {/* College Image */}
                    <div 
                      className="w-full md:w-80 h-48 md:h-auto bg-cover bg-center relative"
                      style={{ backgroundImage: `url(${college.image})` }}
                    >
                      <div className="absolute inset-0 bg-black/20" />
                      <Button
                        variant="ghost"
                        size="icon"
                        className="absolute top-4 right-4 bg-white/90 hover:bg-white text-foreground"
                        onClick={() => toggleSaveCollege(college.id)}
                      >
                        <Heart 
                          className={`h-4 w-4 ${
                            savedColleges.includes(college.id) ? 'fill-destructive text-destructive' : ''
                          }`} 
                        />
                      </Button>
                    </div>

                    {/* College Info */}
                    <CardContent className="flex-1 p-6">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="text-xl font-bold text-foreground mb-1">
                            {college.name}
                          </h3>
                          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                            <div className="flex items-center space-x-1">
                              <MapPin className="h-3 w-3" />
                              <span>{college.distance}</span>
                            </div>
                            <span>•</span>
                            <span>{college.language}</span>
                            <span>•</span>
                            <span>Est. {college.establishedYear}</span>
                          </div>
                        </div>

                        <div className="text-right">
                          <div className="flex items-center space-x-1 mb-1">
                            <Star className="h-4 w-4 fill-accent text-accent" />
                            <span className="font-medium">{college.rating}</span>
                          </div>
                          <p className="text-sm text-muted-foreground">{college.fees}</p>
                        </div>
                      </div>

                      {/* Courses */}
                      <div className="mb-4">
                        <div className="flex flex-wrap gap-2">
                          {college.courses.map((course, index) => (
                            <Badge 
                              key={index} 
                              variant={index === 0 ? "default" : "secondary"}
                              className="text-xs"
                            >
                              {course}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      {/* Cut-off */}
                      <div className="mb-4">
                        <span className="text-sm text-muted-foreground">Cut-off: </span>
                        <span className={`font-semibold ${getCutoffColor(college.cutoff)}`}>
                          {college.cutoff}
                        </span>
                      </div>

                      {/* Facilities */}
                      <div className="flex items-center space-x-4">
                        {Object.entries(college.facilities).map(([facility, available]) => {
                          const IconComponent = getFacilityIcon(facility);
                          return (
                            <div 
                              key={facility}
                              className={`flex items-center space-x-1 text-xs ${
                                available ? 'text-secondary' : 'text-muted-foreground'
                              }`}
                              title={facility.charAt(0).toUpperCase() + facility.slice(1)}
                            >
                              <IconComponent className="h-4 w-4" />
                            </div>
                          );
                        })}
                      </div>
                    </CardContent>
                  </div>
                </Card>
              ))}
            </div>

            {/* Load More */}
            {filteredColleges.length > 0 && (
              <div className="text-center mt-8">
                <Button variant="outline" className="focus-ring">
                  Load More Colleges
                </Button>
              </div>
            )}

            {/* No Results */}
            {filteredColleges.length === 0 && (
              <div className="text-center py-12">
                <BookOpen className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-lg font-medium mb-2">No colleges found</h3>
                <p className="text-muted-foreground">
                  Try adjusting your filters or search terms
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Colleges;