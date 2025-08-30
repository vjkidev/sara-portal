import { Button } from "@/components/ui/button";
import { ArrowRight, BookOpen, Users, Lightbulb } from "lucide-react";
import heroImage from "@/assets/hero-campus.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Modern college campus" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/80 via-primary/70 to-accent/60"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Transform Your
            <span className="block bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
              Academic Journey
            </span>
          </h1>
          
          <p className="text-xl sm:text-2xl text-white/90 mb-8 leading-relaxed max-w-2xl mx-auto">
            A comprehensive platform connecting students and faculty with seamless learning management, 
            resource sharing, and academic excellence.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button size="lg" variant="secondary" className="text-lg px-8 py-3 shadow-lg hover:shadow-xl transition-all duration-300" onClick={() => window.location.href = '/student-auth'}>
              <BookOpen className="h-5 w-5 mr-2" />
              Student Portal
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-3 bg-white/10 border-white/30 text-white hover:bg-white/20 shadow-lg" onClick={() => window.location.href = '/faculty-auth'}>
              <Users className="h-5 w-5 mr-2" />
              Faculty Dashboard
            </Button>
          </div>

          {/* Feature Pills */}
          <div className="flex flex-wrap justify-center gap-4 max-w-2xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 border border-white/20">
              <span className="text-white/90 text-sm font-medium">📚 Study Materials</span>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 border border-white/20">
              <span className="text-white/90 text-sm font-medium">📝 Assignment Management</span>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 border border-white/20">
              <span className="text-white/90 text-sm font-medium">🔔 Real-time Notifications</span>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 border border-white/20">
              <span className="text-white/90 text-sm font-medium">💡 Learning Hub</span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-1/4 left-10 animate-bounce delay-1000">
        <div className="bg-white/10 backdrop-blur-sm rounded-full p-3 border border-white/20">
          <BookOpen className="h-6 w-6 text-white" />
        </div>
      </div>
      <div className="absolute bottom-1/4 right-10 animate-bounce delay-2000">
        <div className="bg-white/10 backdrop-blur-sm rounded-full p-3 border border-white/20">
          <Lightbulb className="h-6 w-6 text-white" />
        </div>
      </div>
    </section>
  );
};

export default Hero;