import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate } from "react-router-dom";
import { GraduationCap, Users } from "lucide-react";

interface AuthFormProps {
  userType: 'student' | 'faculty';
}

export const AuthForm = ({ userType }: AuthFormProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    department: '',
    registrationNumber: '',
    batchNumber: '',
    year: ''
  });

  const getDepartmentCode = (department: string) => {
    const codes: { [key: string]: string } = {
      'computer-science-engineering': 'cse',
      'computer-science-business-systems': 'csbs',
      'civil-engineering': 'civil',
      'mechanical-engineering': 'mech',
      'artificial-intelligence-machine-learning': 'aiml',
      'artificial-intelligence-data-science': 'aids',
      'computer-science-engineering-aiml': 'cseaiml',
      'information-technology': 'it',
      'electronics-communication-engineering': 'ece',
      'instrumentation-control-engineering': 'ice',
      'electrical-electronics-engineering': 'eee'
    };
    return codes[department] || '';
  };

  const handleInputChange = (field: string, value: string) => {
    if (userType === 'student') {
      if (field === 'batchNumber') {
        // Auto-format email when batch number changes
        const deptCode = getDepartmentCode(formData.department);
        setFormData(prev => ({ 
          ...prev, 
          [field]: value,
          email: value && deptCode ? `${deptCode}${value}@saranathan.ac.in` : ''
        }));
      } else if (field === 'department') {
        // Auto-format email when department changes
        const deptCode = getDepartmentCode(value);
        setFormData(prev => ({ 
          ...prev, 
          [field]: value,
          email: formData.batchNumber && deptCode ? `${deptCode}${formData.batchNumber}@saranathan.ac.in` : ''
        }));
      } else {
        setFormData(prev => ({ ...prev, [field]: value }));
      }
    } else {
      setFormData(prev => ({ ...prev, [field]: value }));
    }
  };

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: formData.email,
        password: formData.password,
      });

      if (error) {
        toast({
          title: "Sign in failed",
          description: error.message,
          variant: "destructive",
        });
        return;
      }

      toast({
        title: "Welcome back!",
        description: "You have been signed in successfully.",
      });

      navigate(userType === 'student' ? '/student-dashboard' : '/faculty-dashboard');
    } catch (error) {
      toast({
        title: "An error occurred",
        description: "Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const redirectUrl = `${window.location.origin}/`;
      
      const { error } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          emailRedirectTo: redirectUrl,
          data: {
            name: formData.name,
            department: formData.department,
            user_type: userType,
            ...(userType === 'student' && {
              registration_number: formData.registrationNumber,
              batch_number: formData.batchNumber,
              year: formData.year
            })
          }
        }
      });

      if (error) {
        toast({
          title: "Sign up failed",
          description: error.message,
          variant: "destructive",
        });
        return;
      }

      toast({
        title: "Account created!",
        description: "Please check your email to verify your account.",
      });
    } catch (error) {
      toast({
        title: "An error occurred",
        description: "Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-secondary/20 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            {userType === 'student' ? (
              <GraduationCap className="h-12 w-12 text-primary" />
            ) : (
              <Users className="h-12 w-12 text-primary" />
            )}
          </div>
          <CardTitle className="text-2xl">
            {userType === 'student' ? 'Student Portal' : 'Faculty Portal'}
          </CardTitle>
          <CardDescription>
            {isSignUp ? 'Create your account' : 'Sign in to your account'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs value={isSignUp ? "signup" : "signin"} onValueChange={(value) => setIsSignUp(value === "signup")}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="signin">Sign In</TabsTrigger>
              <TabsTrigger value="signup">Sign Up</TabsTrigger>
            </TabsList>
            
            <TabsContent value="signin">
              <form onSubmit={handleSignIn} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={(e) => handleInputChange('password', e.target.value)}
                    required
                  />
                </div>
                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? "Signing in..." : "Sign In"}
                </Button>
              </form>
            </TabsContent>
            
            <TabsContent value="signup">
              <form onSubmit={handleSignUp} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="signup-email">Email</Label>
                  <Input
                    id="signup-email"
                    type="email"
                    placeholder={userType === 'student' ? "Auto-generated from batch number" : "Enter your email"}
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    readOnly={userType === 'student'}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="signup-password">Password</Label>
                  <Input
                    id="signup-password"
                    type="password"
                    placeholder="Create a password"
                    value={formData.password}
                    onChange={(e) => handleInputChange('password', e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="department">Department</Label>
                  <Select onValueChange={(value) => handleInputChange('department', value)} required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select your department" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="computer-science-engineering">Computer Science and Engineering (CSE)</SelectItem>
                      <SelectItem value="computer-science-business-systems">Computer Science and Business Systems (CSBS)</SelectItem>
                      <SelectItem value="civil-engineering">Civil Engineering (Civil)</SelectItem>
                      <SelectItem value="mechanical-engineering">Mechanical Engineering (Mech)</SelectItem>
                      <SelectItem value="artificial-intelligence-machine-learning">Artificial Intelligence and Machine Learning (AIML)</SelectItem>
                      <SelectItem value="artificial-intelligence-data-science">Artificial Intelligence and Data Science (AIDS)</SelectItem>
                      <SelectItem value="computer-science-engineering-aiml">Computer Science and Engineering - AIML (CSE-AIML)</SelectItem>
                      <SelectItem value="information-technology">Information Technology (IT)</SelectItem>
                      <SelectItem value="electronics-communication-engineering">Electronics and Communication Engineering (ECE)</SelectItem>
                      <SelectItem value="instrumentation-control-engineering">Instrumentation and Control Engineering (ICE)</SelectItem>
                      <SelectItem value="electrical-electronics-engineering">Electrical and Electronics Engineering (EEE)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                {userType === 'student' && (
                  <>
                    <div className="space-y-2">
                      <Label htmlFor="batch">Batch Number</Label>
                      <Input
                        id="batch"
                        placeholder="e.g., 271120"
                        value={formData.batchNumber}
                        onChange={(e) => handleInputChange('batchNumber', e.target.value)}
                        required
                      />
                      <p className="text-xs text-muted-foreground">
                        Your email will be: {getDepartmentCode(formData.department)}{formData.batchNumber}@saranathan.ac.in
                      </p>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="registration">Registration Number</Label>
                      <Input
                        id="registration"
                        placeholder="Enter your registration number"
                        value={formData.registrationNumber}
                        onChange={(e) => handleInputChange('registrationNumber', e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="year">Year</Label>
                      <Select onValueChange={(value) => handleInputChange('year', value)} required>
                        <SelectTrigger>
                          <SelectValue placeholder="Select year" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">1st Year</SelectItem>
                          <SelectItem value="2">2nd Year</SelectItem>
                          <SelectItem value="3">3rd Year</SelectItem>
                          <SelectItem value="4">4th Year</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </>
                )}
                
                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? "Creating account..." : "Create Account"}
                </Button>
              </form>
            </TabsContent>
          </Tabs>
          
          <div className="mt-4 text-center">
            <Button
              variant="link"
              onClick={() => navigate('/')}
              className="text-sm text-muted-foreground"
            >
              Back to Home
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};