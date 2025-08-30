import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Users, 
  BookOpen, 
  Bell, 
  Upload, 
  Download, 
  Calendar,
  Code,
  Database,
  Globe,
  Brain,
  FileText,
  Trophy
} from "lucide-react";

const Features = () => {
  const studentFeatures = [
    {
      icon: Bell,
      title: "Real-time Notifications",
      description: "Stay updated with instant notifications for assignments, announcements, and events."
    },
    {
      icon: Download,
      title: "Study Materials",
      description: "Access and download course materials, lecture notes, and resources anytime."
    },
    {
      icon: FileText,
      title: "Assignment Submission",
      description: "Submit assignments seamlessly with deadline tracking and progress monitoring."
    },
    {
      icon: Code,
      title: "Lab Program Manager",
      description: "Save, organize, and manage your programming projects and lab work."
    }
  ];

  const facultyFeatures = [
    {
      icon: Upload,
      title: "Resource Upload",
      description: "Easily upload and organize study materials, assignments, and course content."
    },
    {
      icon: Calendar,
      title: "Event Management",
      description: "Schedule and announce academic events, deadlines, and important dates."
    },
    {
      icon: Users,
      title: "Student Management",
      description: "Track student progress, submissions, and engagement across all courses."
    },
    {
      icon: Trophy,
      title: "Performance Analytics",
      description: "Monitor class performance with detailed analytics and progress reports."
    }
  ];

  const learningHub = [
    {
      icon: Database,
      title: "Database Management",
      description: "Comprehensive DBMS concepts, SQL tutorials, and hands-on exercises."
    },
    {
      icon: Code,
      title: "Data Structures",
      description: "Interactive learning modules for algorithms and data structure concepts."
    },
    {
      icon: Globe,
      title: "Web Development",
      description: "Full-stack development tutorials, projects, and modern frameworks."
    },
    {
      icon: Brain,
      title: "Data Science",
      description: "Machine learning, statistics, and data analysis with practical examples."
    }
  ];

  return (
    <section id="features" className="py-20 bg-gradient-to-b from-background to-academic-gray">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Powerful Features for Modern Education
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Everything you need for effective learning and teaching in one comprehensive platform
          </p>
        </div>

        {/* Student Features */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-center mb-8 text-primary">
            <BookOpen className="inline-block h-6 w-6 mr-2" />
            For Students
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {studentFeatures.map((feature, index) => (
              <Card key={index} className="hover:shadow-lg transition-all duration-300 border-border/50 hover:border-primary/20">
                <CardHeader className="text-center">
                  <div className="mx-auto bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-center">{feature.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Faculty Features */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-center mb-8 text-primary">
            <Users className="inline-block h-6 w-6 mr-2" />
            For Faculty
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {facultyFeatures.map((feature, index) => (
              <Card key={index} className="hover:shadow-lg transition-all duration-300 border-border/50 hover:border-primary/20">
                <CardHeader className="text-center">
                  <div className="mx-auto bg-accent/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                    <feature.icon className="h-6 w-6 text-accent" />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-center">{feature.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Learning Hub */}
        <div id="learning-hub">
          <h3 className="text-2xl font-bold text-center mb-8 text-primary">
            <Brain className="inline-block h-6 w-6 mr-2" />
            Learning Hub - Core CS Concepts
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {learningHub.map((topic, index) => (
              <Card key={index} className="hover:shadow-lg transition-all duration-300 border-border/50 hover:border-accent/20 bg-gradient-to-br from-card to-academic-gray">
                <CardHeader className="text-center">
                  <div className="mx-auto bg-gradient-to-br from-primary/20 to-accent/20 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                    <topic.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{topic.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-center">{topic.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;