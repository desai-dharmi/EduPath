import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  GraduationCap,
  TrendingUp,
  Users,
  Award,
  BookOpen,
  Target,
  Star,
  ChevronRight,
  Play,
  CheckCircle
} from "lucide-react";
import heroImage from "@/assets/hero-education.jpg";
import careerPathsImage from "@/assets/career-paths-visual.jpg";
import collegeImage from "@/assets/college-campus.jpg";

const Index = () => {
  const features = [
    {
      icon: Target,
      title: "Personalized Career Guidance",
      description: "AI-powered recommendations based on your interests, aptitude, and goals"
    },
    {
      icon: BookOpen,
      title: "College Discovery",
      description: "Find the perfect college that matches your academic profile and preferences"
    },
    {
      icon: Award,
      title: "Scholarship Finder",
      description: "Discover funding opportunities and scholarships tailored to your profile"
    },
    {
      icon: TrendingUp,
      title: "Progress Tracking",
      description: "Monitor your academic journey with detailed timelines and milestones"
    }
  ];

  const stats = [
    { number: "10,000+", label: "Students Guided" },
    { number: "500+", label: "Career Paths" },
    { number: "1,200+", label: "Partner Colleges" },
    { number: "95%", label: "Success Rate" }
  ];

  const testimonials = [
    {
      name: "Priya S.",
      grade: "12th Grade",
      text: "EduPath helped me discover my passion for computer science. The career guidance was spot-on!",
      rating: 5
    },
    {
      name: "Arjun K.",
      grade: "College Student",
      text: "Found the perfect engineering college through EduPath's recommendations. Couldn't be happier!",
      rating: 5
    },
    {
      name: "Meera R.",
      grade: "10th Grade",
      text: "The aptitude test revealed interests I never knew I had. Now I'm confident about my future path.",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="rounded-lg bg-gradient-primary p-2">
              <GraduationCap className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">EduPath</span>
          </div>

          <div className="flex items-center space-x-4">
            <Link to="/login">
              <Button variant="ghost" className="text-muted-foreground hover:text-foreground">
                Login
              </Button>
            </Link>
            <Link to="/signup">
              <Button className="btn-hero">
                Get Started
                <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero opacity-90" />
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Students studying"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="relative container mx-auto px-6 text-center text-primary-foreground">
          <Badge className="mb-6 bg-white/20 text-primary-foreground border-white/30">
            🎓 India's #1 Career Guidance Platform
          </Badge>

          <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
            Discover Your Perfect
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500">
              Career Path
            </span>
          </h1>

          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-90 animate-slide-up">
            Get personalized guidance for your academic journey. From choosing the right stream
            to finding the perfect college - we've got you covered.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-bounce-in">
            <Link to="/signup">
              <Button size="lg" className="btn-hero text-lg px-8 py-4">
                Start Your Journey
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="text-lg px-8 py-4 border-white/30 text-primary-foreground hover:bg-white/10">
              <Play className="mr-2 h-5 w-5" />
              Watch Demo
            </Button>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 rounded-full bg-white/10 animate-pulse" />
        <div className="absolute bottom-20 right-16 w-16 h-16 rounded-full bg-white/15 animate-bounce" />
        <div className="absolute top-1/2 right-10 w-12 h-12 rounded-full bg-white/20" />
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-subtle">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index} className="space-y-2">
                <div className="text-3xl md:text-4xl font-bold text-primary">{stat.number}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">Features</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
              Everything You Need for Success
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Our comprehensive platform provides all the tools and guidance you need
              to make informed decisions about your future.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="card-elevated hover:shadow-glow transition-all hover:scale-105">
                <CardContent className="p-6 text-center">
                  <div className="rounded-full bg-gradient-primary p-3 w-fit mx-auto mb-4">
                    <feature.icon className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <h3 className="font-semibold mb-2 text-foreground">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gradient-subtle">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">How It Works</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
              Your Journey in 3 Simple Steps
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="rounded-full bg-primary text-primary-foreground w-16 h-16 flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                1
              </div>
              <h3 className="text-xl font-semibold mb-2 text-foreground">Take Aptitude Test</h3>
              <p className="text-muted-foreground">
                Complete our comprehensive aptitude test to discover your strengths and interests.
              </p>
            </div>

            <div className="text-center">
              <div className="rounded-full bg-primary text-primary-foreground w-16 h-16 flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                2
              </div>
              <h3 className="text-xl font-semibold mb-2 text-foreground">Get Recommendations</h3>
              <p className="text-muted-foreground">
                Receive personalized career and college recommendations based on your results.
              </p>
            </div>

            <div className="text-center">
              <div className="rounded-full bg-primary text-primary-foreground w-16 h-16 flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                3
              </div>
              <h3 className="text-xl font-semibold mb-2 text-foreground">Plan Your Future</h3>
              <p className="text-muted-foreground">
                Create your academic timeline and track your progress towards your goals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">Success Stories</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
              What Students Say About Us
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="card-elevated">
                <CardContent className="p-6">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4">"{testimonial.text}"</p>
                  <div>
                    <div className="font-semibold text-foreground">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.grade}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-hero text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src={careerPathsImage}
            alt="Career paths"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="relative container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Discover Your Future?
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Join thousands of students who have found their perfect career path with EduPath.
            Start your journey today!
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/signup">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90 text-lg px-8 py-4">
                Get Started Free
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/login">
              <Button size="lg" variant="outline" className="text-lg px-8 py-4 border-white/30 text-primary-foreground hover:bg-white/10">
                Already have an account?
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t">
        <div className="container mx-auto px-6 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="rounded-lg bg-gradient-primary p-2">
                  <GraduationCap className="h-6 w-6 text-primary-foreground" />
                </div>
                <span className="text-xl font-bold text-foreground">EduPath</span>
              </div>
              <p className="text-muted-foreground">
                Empowering students to make informed decisions about their academic and career journey.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4 text-foreground">Platform</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li><Link to="/aptitude-quiz" className="hover:text-foreground transition-colors">Aptitude Test</Link></li>
                <li><Link to="/career-paths" className="hover:text-foreground transition-colors">Career Paths</Link></li>
                <li><Link to="/colleges" className="hover:text-foreground transition-colors">Colleges</Link></li>
                <li><Link to="/scholarships" className="hover:text-foreground transition-colors">Scholarships</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4 text-foreground">Support</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li><Link to="#" className="hover:text-foreground transition-colors">Help Center</Link></li>
                <li><Link to="#" className="hover:text-foreground transition-colors">Contact Us</Link></li>
                <li><Link to="#" className="hover:text-foreground transition-colors">FAQ</Link></li>
                <li><Link to="#" className="hover:text-foreground transition-colors">Community</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4 text-foreground">Company</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li><Link to="#" className="hover:text-foreground transition-colors">About Us</Link></li>
                <li><Link to="#" className="hover:text-foreground transition-colors">Privacy Policy</Link></li>
                <li><Link to="#" className="hover:text-foreground transition-colors">Terms of Service</Link></li>
                <li><Link to="#" className="hover:text-foreground transition-colors">Blog</Link></li>
              </ul>
            </div>
          </div>

          <div className="border-t mt-12 pt-8 text-center text-muted-foreground">
            <p>&copy; 2024 EduPath. All rights reserved. Made with ❤️ for Indian students.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;