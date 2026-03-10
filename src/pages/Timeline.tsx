import Navigation from "@/components/Navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import profileImage from '@/assets/default-avatar.png';

import { 
  Calendar,
  Clock,
  Bell,
  BookOpen,
  Trophy,
  GraduationCap,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  Filter
} from "lucide-react";

interface TimelineEvent {
  id: string;
  title: string;
  description: string;
  date: Date;
  category: 'admissions' | 'scholarships' | 'exams' | 'general';
  priority: 'high' | 'medium' | 'low';
  deadline: string;
}

const events: TimelineEvent[] = [
  {
    id: '1',
    title: 'National Merit Scholarship',
    description: 'Application deadline for merit-based scholarship program',
    date: new Date(2024, 7, 15), // August 15, 2024
    category: 'scholarships',
    priority: 'high',
    deadline: 'August 15, 2024'
  },
  {
    id: '2',
    title: 'University of Delhi Admission',
    description: 'Final date for online application submission',
    date: new Date(2024, 7, 20), // August 20, 2024
    category: 'admissions',
    priority: 'high',
    deadline: 'August 20, 2024'
  },
  {
    id: '3',
    title: 'National Entrance Exam for Engineering',
    description: 'Registration and exam preparation timeline',
    date: new Date(2024, 7, 25), // August 25, 2024
    category: 'exams',
    priority: 'medium',
    deadline: 'August 25, 2024'
  },
  {
    id: '4',
    title: 'JEE Advanced Results',
    description: 'Results announcement and counseling process',
    date: new Date(2024, 8, 5), // September 5, 2024
    category: 'exams',
    priority: 'medium',
    deadline: 'September 5, 2024'
  },
  {
    id: '5',
    title: 'NEET Counseling Round 2',
    description: 'Second round of medical college seat allocation',
    date: new Date(2024, 8, 10), // September 10, 2024
    category: 'admissions',
    priority: 'high',
    deadline: 'September 10, 2024'
  }
];

const Timeline = () => {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [calendarDate, setCalendarDate] = useState<Date>(new Date(2024, 6)); // July 2024

  const user = {
    name: "Student",
    avatar: profileImage
  };

  const categories = [
    { id: 'all', label: 'All Events', color: 'bg-primary' },
    { id: 'admissions', label: 'Admissions', color: 'bg-secondary' },
    { id: 'scholarships', label: 'Scholarships', color: 'bg-accent' },
    { id: 'exams', label: 'Entrance Exams', color: 'bg-primary' }
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'badge-urgent';
      case 'medium': return 'badge-medium';
      case 'low': return 'badge-low';
      default: return 'badge-low';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'admissions': return GraduationCap;
      case 'scholarships': return Trophy;
      case 'exams': return BookOpen;
      default: return Calendar;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'admissions': return 'bg-secondary/10 text-secondary';
      case 'scholarships': return 'bg-accent/10 text-accent';
      case 'exams': return 'bg-primary/10 text-primary';
      default: return 'bg-muted/10 text-muted-foreground';
    }
  };

  const filteredEvents = selectedCategory === 'all' 
    ? events 
    : events.filter(event => event.category === selectedCategory);

  const sortedEvents = filteredEvents.sort((a, b) => a.date.getTime() - b.date.getTime());

  const upcomingEvents = sortedEvents.filter(event => event.date >= new Date()).slice(0, 3);

  return (
    <div className="min-h-screen bg-background">
      <Navigation user={user} />
      
      <main className="container mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-primary mb-2">
              My Calendar
            </h1>
            <p className="text-muted-foreground">
              Stay organized with important academic dates and deadlines.
            </p>
          </div>

          <Button className="btn-hero">
            <Bell className="h-4 w-4 mr-2" />
            Push Notifications
          </Button>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-3 mb-8">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? "default" : "outline"}
              onClick={() => setSelectedCategory(category.id)}
              className="focus-ring"
            >
              {category.label}
            </Button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Calendar View */}
          <div className="lg:col-span-2">
            <Card className="card-elevated">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center space-x-2">
                    <Calendar className="h-5 w-5 text-primary" />
                    <span>{calendarDate.toLocaleString('default', { month: 'long', year: 'numeric' })}</span>
                  </CardTitle>
                  
                  <div className="flex items-center space-x-2">
                    <Button 
                      variant="outline" 
                      size="icon"
                      onClick={() => setCalendarDate(new Date(calendarDate.getFullYear(), calendarDate.getMonth() - 1))}
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <Button 
                      variant="outline" 
                      size="icon"
                      onClick={() => setCalendarDate(new Date(calendarDate.getFullYear(), calendarDate.getMonth() + 1))}
                    >
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent>
                {/* Simple Calendar Grid */}
                <div className="grid grid-cols-7 gap-2 mb-4">
                  {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day) => (
                    <div key={day} className="text-center text-sm font-medium text-muted-foreground p-2">
                      {day}
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-7 gap-2">
                  {Array.from({ length: 35 }, (_, i) => {
                    const date = new Date(calendarDate.getFullYear(), calendarDate.getMonth(), i - 6);
                    const isCurrentMonth = date.getMonth() === calendarDate.getMonth();
                    const isToday = date.toDateString() === new Date().toDateString();
                    const hasEvent = events.some(event => 
                      event.date.toDateString() === date.toDateString()
                    );

                    return (
                      <div
                        key={i}
                        className={`
                          h-12 flex items-center justify-center text-sm cursor-pointer rounded-lg transition-colors relative
                          ${isCurrentMonth ? 'text-foreground' : 'text-muted-foreground'}
                          ${isToday ? 'bg-primary text-primary-foreground font-bold' : 'hover:bg-muted'}
                          ${hasEvent && !isToday ? 'bg-accent/10 text-accent font-medium' : ''}
                        `}
                        onClick={() => setSelectedDate(date)}
                      >
                        {date.getDate()}
                        {hasEvent && !isToday && (
                          <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-accent rounded-full" />
                        )}
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Upcoming Events Sidebar */}
          <div className="space-y-6">
            {/* Upcoming Events */}
            <Card className="card-elevated">
              <CardHeader>
                <CardTitle className="text-lg">Upcoming Events</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {upcomingEvents.map((event) => {
                  const IconComponent = getCategoryIcon(event.category);
                  return (
                    <div key={event.id} className="p-4 rounded-lg border border-border hover:shadow-md transition-all">
                      <div className="flex items-start space-x-3">
                        <div className={`p-2 rounded-lg ${getCategoryColor(event.category)}`}>
                          <IconComponent className="h-4 w-4" />
                        </div>
                        
                        <div className="flex-1 space-y-2">
                          <div className="flex items-center justify-between">
                            <h4 className="font-medium text-sm">{event.title}</h4>
                            <Badge className={getPriorityColor(event.priority)}>
                              {event.priority === 'high' ? 'High Urgency' : 
                               event.priority === 'medium' ? 'Medium' : 'Low'}
                            </Badge>
                          </div>
                          <p className="text-xs text-muted-foreground">
                            Deadline: {event.deadline}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="card-elevated">
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start focus-ring">
                  <Calendar className="h-4 w-4 mr-2" />
                  Add Personal Reminder
                </Button>
                <Button variant="outline" className="w-full justify-start focus-ring">
                  <Bell className="h-4 w-4 mr-2" />
                  Notification Settings
                </Button>
                <Button variant="outline" className="w-full justify-start focus-ring">
                  <BookOpen className="h-4 w-4 mr-2" />
                  Download Calendar
                </Button>
              </CardContent>
            </Card>

            {/* Priority Alert */}
            <Card className="card-elevated bg-destructive/5 border-destructive/20">
              <CardContent className="p-4">
                <div className="flex items-start space-x-3">
                  <AlertCircle className="h-5 w-5 text-destructive mt-0.5" />
                  <div>
                    <h4 className="font-medium text-destructive mb-1">
                      Urgent Deadlines
                    </h4>
                    <p className="text-sm text-destructive/80">
                      You have {upcomingEvents.filter(e => e.priority === 'high').length} high-priority deadlines approaching in the next 30 days.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* All Events List */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-foreground mb-6">All Events</h2>
          
          <div className="space-y-4">
            {sortedEvents.map((event) => {
              const IconComponent = getCategoryIcon(event.category);
              const isPast = event.date < new Date();
              
              return (
                <Card key={event.id} className={`card-interactive ${isPast ? 'opacity-60' : ''}`}>
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className={`p-3 rounded-lg ${getCategoryColor(event.category)}`}>
                        <IconComponent className="h-5 w-5" />
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="font-semibold text-lg">{event.title}</h3>
                            <p className="text-muted-foreground">{event.description}</p>
                          </div>
                          
                          <div className="text-right">
                            <Badge className={getPriorityColor(event.priority)}>
                              {event.priority === 'high' ? 'High Urgency' : 
                               event.priority === 'medium' ? 'Medium' : 'Low Priority'}
                            </Badge>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <div className="flex items-center space-x-1">
                            <Clock className="h-3 w-3" />
                            <span>{event.deadline}</span>
                          </div>
                          <Badge variant="outline" className="text-xs">
                            {event.category.charAt(0).toUpperCase() + event.category.slice(1)}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Timeline;