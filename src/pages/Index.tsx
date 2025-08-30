import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { LogIn, UserPlus } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      
      {/* Authentication Section */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-8">Get Started</h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button asChild size="lg" className="flex items-center gap-2">
              <Link to="/auth">
                <LogIn className="h-5 w-5" />
                General Login
              </Link>
            </Button>
            <div className="text-muted-foreground">or</div>
            <div className="flex gap-2">
              <Button asChild variant="outline" size="lg">
                <Link to="/student-auth">Student Portal</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/faculty-auth">Faculty Portal</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
      
      <Features />
      <Footer />
    </div>
  );
};

export default Index;
