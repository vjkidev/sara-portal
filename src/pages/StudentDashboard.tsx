import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Bell, 
  Download, 
  Upload, 
  Calendar, 
  BookOpen, 
  Code, 
  User,
  Home,
  FileText,
  Clock
} from "lucide-react";

const StudentDashboard = () => {
  // Mock data for demonstration
  const notifications = [
    { id: 1, title: "New Assignment: Data Structures", time: "2 hours ago", type: "assignment" },
    { id: 2, title: "Lecture Notes Updated: DBMS", time: "1 day ago", type: "material" },
    { id: 3, title: "Upcoming Event: Tech Fest 2024", time: "3 days ago", type: "event" }
  ];

  const assignments = [
    { id: 1, title: "Binary Search Tree Implementation", subject: "Data Structures", dueDate: "2024-01-15", status: "pending" },
    { id: 2, title: "Database Design Project", subject: "DBMS", dueDate: "2024-01-20", status: "submitted" },
    { id: 3, title: "React Component Assignment", subject: "Web Development", dueDate: "2024-01-25", status: "pending" }
  ];

  const studyMaterials = [
    { id: 1, title: "Advanced SQL Queries", subject: "DBMS", type: "PDF", size: "2.4 MB" },
    { id: 2, title: "React Hooks Tutorial", subject: "Web Development", type: "Video", size: "45 MB" },
    { id: 3, title: "Algorithm Analysis Notes", subject: "Data Structures", type: "PDF", size: "1.8 MB" }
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
            <h1 className="text-2xl font-bold text-foreground">Student Dashboard</h1>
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
            <Card className="bg-gradient-to-r from-primary to-accent text-white">
              <CardHeader>
                <CardTitle className="text-2xl">Welcome back, Student!</CardTitle>
                <CardDescription className="text-white/90">
                  You have 2 pending assignments and 3 new notifications
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Assignments */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <FileText className="h-5 w-5 mr-2" />
                  My Assignments
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {assignments.map((assignment) => (
                    <div key={assignment.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                      <div>
                        <h3 className="font-semibold">{assignment.title}</h3>
                        <p className="text-sm text-muted-foreground">{assignment.subject}</p>
                        <div className="flex items-center mt-2">
                          <Clock className="h-4 w-4 mr-1 text-muted-foreground" />
                          <span className="text-sm text-muted-foreground">Due: {assignment.dueDate}</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Badge variant={assignment.status === 'submitted' ? 'default' : 'secondary'}>
                          {assignment.status}
                        </Badge>
                        <Button size="sm" variant="outline">
                          {assignment.status === 'submitted' ? 'View' : 'Submit'}
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Study Materials */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BookOpen className="h-5 w-5 mr-2" />
                  Study Materials
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {studyMaterials.map((material) => (
                    <div key={material.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                      <div>
                        <h3 className="font-semibold">{material.title}</h3>
                        <p className="text-sm text-muted-foreground">{material.subject}</p>
                        <span className="text-xs text-muted-foreground">{material.type} • {material.size}</span>
                      </div>
                      <Button size="sm">
                        <Download className="h-4 w-4 mr-2" />
                        Download
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Notifications */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Bell className="h-5 w-5 mr-2" />
                  Recent Notifications
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {notifications.map((notification) => (
                    <div key={notification.id} className="p-3 border border-border rounded-lg">
                      <h4 className="font-medium text-sm">{notification.title}</h4>
                      <p className="text-xs text-muted-foreground mt-1">{notification.time}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full">
                  <Upload className="h-4 w-4 mr-2" />
                  Submit Assignment
                </Button>
                <Button variant="outline" className="w-full">
                  <Code className="h-4 w-4 mr-2" />
                  My Lab Programs
                </Button>
                <Button variant="outline" className="w-full">
                  <Calendar className="h-4 w-4 mr-2" />
                  Academic Calendar
                </Button>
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

export default StudentDashboard;