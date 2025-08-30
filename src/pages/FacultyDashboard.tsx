import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Upload, 
  Calendar, 
  Users, 
  BookOpen, 
  User,
  Home,
  FileText,
  Bell,
  Plus,
  BarChart3,
  Download
} from "lucide-react";

const FacultyDashboard = () => {
  // Mock data for demonstration
  const recentUploads = [
    { id: 1, title: "Advanced DBMS Notes", course: "Database Systems", uploadDate: "2024-01-10", downloads: 45 },
    { id: 2, title: "React Hooks Assignment", course: "Web Development", uploadDate: "2024-01-08", downloads: 32 },
    { id: 3, title: "Data Structures Quiz", course: "DSA", uploadDate: "2024-01-05", downloads: 28 }
  ];

  const upcomingEvents = [
    { id: 1, title: "Mid-term Examinations", date: "2024-01-20", type: "exam" },
    { id: 2, title: "Faculty Meeting", date: "2024-01-15", type: "meeting" },
    { id: 3, title: "Project Presentations", date: "2024-01-25", type: "presentation" }
  ];

  const courseStats = [
    { course: "Database Systems", students: 45, assignments: 8, submissions: 38 },
    { course: "Web Development", students: 52, assignments: 6, submissions: 48 },
    { course: "Data Structures", students: 38, assignments: 10, submissions: 35 }
  ];

  return (
    <div className="min-h-screen bg-academic-gray">
      {/* Header */}
      <header className="bg-background border-b border-border px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm">
              <Home className="h-4 w-4 mr-2" />
              Home
            </Button>
            <h1 className="text-2xl font-bold text-foreground">Faculty Dashboard</h1>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm">
              <Bell className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <User className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Welcome Card */}
            <Card className="bg-gradient-to-r from-accent to-primary text-white">
              <CardHeader>
                <CardTitle className="text-2xl">Welcome, Professor!</CardTitle>
                <CardDescription className="text-white/90">
                  You have 3 courses, 145 students, and 12 pending submissions to review
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Course Statistics */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BarChart3 className="h-5 w-5 mr-2" />
                  Course Overview
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {courseStats.map((course, index) => (
                    <div key={index} className="p-4 border border-border rounded-lg">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="font-semibold">{course.course}</h3>
                        <Badge variant="outline">{course.students} students</Badge>
                      </div>
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div className="text-center">
                          <p className="text-muted-foreground">Assignments</p>
                          <p className="font-semibold text-primary">{course.assignments}</p>
                        </div>
                        <div className="text-center">
                          <p className="text-muted-foreground">Submissions</p>
                          <p className="font-semibold text-accent">{course.submissions}</p>
                        </div>
                        <div className="text-center">
                          <p className="text-muted-foreground">Completion</p>
                          <p className="font-semibold text-green-600">
                            {Math.round((course.submissions / course.students) * 100)}%
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Uploads */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <FileText className="h-5 w-5 mr-2" />
                  Recent Uploads
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentUploads.map((upload) => (
                    <div key={upload.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                      <div>
                        <h3 className="font-semibold">{upload.title}</h3>
                        <p className="text-sm text-muted-foreground">{upload.course}</p>
                        <p className="text-xs text-muted-foreground">Uploaded: {upload.uploadDate}</p>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="text-center">
                          <p className="text-sm font-semibold">{upload.downloads}</p>
                          <p className="text-xs text-muted-foreground">downloads</p>
                        </div>
                        <Button size="sm" variant="outline">
                          <Download className="h-4 w-4 mr-2" />
                          View
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full">
                  <Plus className="h-4 w-4 mr-2" />
                  Create Assignment
                </Button>
                <Button variant="outline" className="w-full">
                  <Upload className="h-4 w-4 mr-2" />
                  Upload Material
                </Button>
                <Button variant="outline" className="w-full">
                  <Bell className="h-4 w-4 mr-2" />
                  Send Notification
                </Button>
                <Button variant="outline" className="w-full">
                  <Calendar className="h-4 w-4 mr-2" />
                  Schedule Event
                </Button>
              </CardContent>
            </Card>

            {/* Upcoming Events */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Calendar className="h-5 w-5 mr-2" />
                  Upcoming Events
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {upcomingEvents.map((event) => (
                    <div key={event.id} className="p-3 border border-border rounded-lg">
                      <h4 className="font-medium text-sm">{event.title}</h4>
                      <p className="text-xs text-muted-foreground mt-1">{event.date}</p>
                      <Badge variant="outline" className="mt-2 text-xs">
                        {event.type}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Student Activity */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Users className="h-5 w-5 mr-2" />
                  Student Activity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Active Today</span>
                    <Badge variant="default">87</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Pending Submissions</span>
                    <Badge variant="secondary">23</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Recent Logins</span>
                    <Badge variant="outline">145</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Authentication Notice */}
            <Card className="border-accent/50 bg-accent/5">
              <CardContent className="pt-6">
                <p className="text-sm text-muted-foreground text-center">
                  🔒 Authentication required for full functionality.
                  <br />
                  <span className="text-accent font-medium">Connect to Supabase to enable login.</span>
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FacultyDashboard;