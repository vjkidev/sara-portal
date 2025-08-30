import { Button } from "@/components/ui/button";
import { BookOpen, Users, GraduationCap, Menu, Home } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ThemeToggle } from "./ThemeToggle";

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <nav className="bg-background/95 backdrop-blur-sm border-b border-border fixed w-full top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <button 
              onClick={() => navigate('/')}
              className="flex items-center hover:opacity-80 transition-opacity focus:outline-none focus:ring-2 focus:ring-primary rounded-md p-1"
              aria-label="Go to homepage"
            >
              <GraduationCap className="h-8 w-8 text-primary mr-2" />
              <span className="text-xl font-bold text-foreground">AcadFlow</span>
            </button>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <Button 
              variant="ghost" 
              onClick={() => navigate('/')}
              className="text-muted-foreground hover:text-primary"
            >
              <Home className="h-4 w-4 mr-2" />
              Home
            </Button>
            <a href="#features" className="text-muted-foreground hover:text-primary transition-colors">
              Features
            </a>
            <a href="#learning-hub" className="text-muted-foreground hover:text-primary transition-colors">
              Learning Hub
            </a>
            <a href="#about" className="text-muted-foreground hover:text-primary transition-colors">
              About
            </a>
            <ThemeToggle />
            <Button variant="outline" className="ml-4" onClick={() => window.location.href = '/faculty-dashboard'}>
              <Users className="h-4 w-4 mr-2" />
              Faculty Portal
            </Button>
            <Button onClick={() => window.location.href = '/student-dashboard'}>
              <BookOpen className="h-4 w-4 mr-2" />
              Student Portal
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-2">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col space-y-3">
              <Button 
                variant="ghost" 
                onClick={() => navigate('/')}
                className="w-full justify-start text-muted-foreground hover:text-primary"
              >
                <Home className="h-4 w-4 mr-2" />
                Home
              </Button>
              <a href="#features" className="text-muted-foreground hover:text-primary transition-colors py-2">
                Features
              </a>
              <a href="#learning-hub" className="text-muted-foreground hover:text-primary transition-colors py-2">
                Learning Hub
              </a>
              <a href="#about" className="text-muted-foreground hover:text-primary transition-colors py-2">
                About
              </a>
              <div className="pt-2 space-y-2">
                <Button variant="outline" className="w-full" onClick={() => window.location.href = '/faculty-dashboard'}>
                  <Users className="h-4 w-4 mr-2" />
                  Faculty Portal
                </Button>
                <Button className="w-full" onClick={() => window.location.href = '/student-dashboard'}>
                  <BookOpen className="h-4 w-4 mr-2" />
                  Student Portal
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;