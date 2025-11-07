import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Sparkles, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { AIGenerateRequest, AIGenerateResponse } from "@shared/schema";

interface AIGeneratorModalProps {
  open: boolean;
  type: 'cv' | 'biodata';
  onClose: () => void;
  onGenerate: (data: any) => void;
}

export function AIGeneratorModal({ open, type, onClose, onGenerate }: AIGeneratorModalProps) {
  const [step, setStep] = useState(1);
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    summary: '',
    experience: '',
    education: '',
    skills: '',
    // Biodata specific
    dateOfBirth: '',
    gender: '',
    maritalStatus: '',
    religion: '',
    occupation: '',
    familyDetails: '',
  });

  const updateField = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const generateMutation = useMutation({
    mutationFn: async (requestData: AIGenerateRequest) => {
      const response = await apiRequest('POST', '/api/ai/generate', requestData);
      const data: AIGenerateResponse = await response.json();
      return data;
    },
    onSuccess: (data) => {
      toast({
        title: "Content generated!",
        description: `Your ${type} has been generated successfully.`,
      });
      onGenerate({ ...formData, aiSuggestions: data.suggestions });
      handleClose();
    },
    onError: (error: any) => {
      toast({
        title: "Generation failed",
        description: error.message || "Please try again later.",
        variant: "destructive",
      });
      setStep(1);
    },
  });

  const handleGenerate = async () => {
    setStep(2);
    generateMutation.mutate({
      type,
      data: formData,
    });
  };

  const handleClose = () => {
    setStep(1);
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      address: '',
      summary: '',
      experience: '',
      education: '',
      skills: '',
      dateOfBirth: '',
      gender: '',
      maritalStatus: '',
      religion: '',
      occupation: '',
      familyDetails: '',
    });
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            AI {type === 'cv' ? 'CV' : 'Biodata'} Generator
          </DialogTitle>
          <DialogDescription>
            Fill in your information and let AI create a professional {type} for you
          </DialogDescription>
        </DialogHeader>

        {/* Progress Indicator */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className={step >= 1 ? 'text-primary font-medium' : 'text-muted-foreground'}>
              1. Information
            </span>
            <span className={step >= 2 ? 'text-primary font-medium' : 'text-muted-foreground'}>
              2. Generate
            </span>
            <span className={step >= 3 ? 'text-primary font-medium' : 'text-muted-foreground'}>
              3. Customize
            </span>
          </div>
          <Progress value={(step / 3) * 100} />
        </div>

        {step === 1 && (
          <div className="space-y-6">
            <Tabs defaultValue="personal" className="w-full">
              <TabsList className="w-full grid grid-cols-3">
                <TabsTrigger value="personal">Personal</TabsTrigger>
                <TabsTrigger value="professional">Professional</TabsTrigger>
                {type === 'biodata' && <TabsTrigger value="family">Family</TabsTrigger>}
              </TabsList>

              <TabsContent value="personal" className="space-y-4 mt-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="fullName">Full Name *</Label>
                    <Input
                      id="fullName"
                      value={formData.fullName}
                      onChange={(e) => updateField('fullName', e.target.value)}
                      placeholder="John Doe"
                      data-testid="input-full-name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      placeholder="john@example.com"
                      data-testid="input-email"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      placeholder="+1 234 567 8900"
                      data-testid="input-phone"
                    />
                  </div>
                  {type === 'biodata' && (
                    <div className="space-y-2">
                      <Label htmlFor="dateOfBirth">Date of Birth</Label>
                      <Input
                        id="dateOfBirth"
                        type="date"
                        value={formData.dateOfBirth}
                        onChange={(e) => updateField('dateOfBirth', e.target.value)}
                        data-testid="input-dob"
                      />
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="address">Address</Label>
                  <Input
                    id="address"
                    value={formData.address}
                    onChange={(e) => updateField('address', e.target.value)}
                    placeholder="City, Country"
                    data-testid="input-address"
                  />
                </div>
              </TabsContent>

              <TabsContent value="professional" className="space-y-4 mt-6">
                <div className="space-y-2">
                  <Label htmlFor="summary">Professional Summary</Label>
                  <Textarea
                    id="summary"
                    value={formData.summary}
                    onChange={(e) => updateField('summary', e.target.value)}
                    placeholder="Brief description of your professional background..."
                    rows={3}
                    data-testid="textarea-summary"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="experience">Work Experience</Label>
                  <Textarea
                    id="experience"
                    value={formData.experience}
                    onChange={(e) => updateField('experience', e.target.value)}
                    placeholder="Your work experience..."
                    rows={4}
                    data-testid="textarea-experience"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="education">Education</Label>
                  <Textarea
                    id="education"
                    value={formData.education}
                    onChange={(e) => updateField('education', e.target.value)}
                    placeholder="Your educational background..."
                    rows={3}
                    data-testid="textarea-education"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="skills">Skills</Label>
                  <Textarea
                    id="skills"
                    value={formData.skills}
                    onChange={(e) => updateField('skills', e.target.value)}
                    placeholder="Your key skills..."
                    rows={2}
                    data-testid="textarea-skills"
                  />
                </div>
              </TabsContent>

              {type === 'biodata' && (
                <TabsContent value="family" className="space-y-4 mt-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="gender">Gender</Label>
                      <Input
                        id="gender"
                        value={formData.gender}
                        onChange={(e) => updateField('gender', e.target.value)}
                        placeholder="Male/Female/Other"
                        data-testid="input-gender"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="maritalStatus">Marital Status</Label>
                      <Input
                        id="maritalStatus"
                        value={formData.maritalStatus}
                        onChange={(e) => updateField('maritalStatus', e.target.value)}
                        placeholder="Single/Married"
                        data-testid="input-marital-status"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="familyDetails">Family Details</Label>
                    <Textarea
                      id="familyDetails"
                      value={formData.familyDetails}
                      onChange={(e) => updateField('familyDetails', e.target.value)}
                      placeholder="Information about your family..."
                      rows={4}
                      data-testid="textarea-family-details"
                    />
                  </div>
                </TabsContent>
              )}
            </Tabs>

            <div className="flex justify-end gap-3 pt-4 border-t">
              <Button variant="outline" onClick={handleClose} data-testid="button-cancel">
                Cancel
              </Button>
              <Button onClick={handleGenerate} disabled={!formData.fullName} data-testid="button-generate">
                <Sparkles className="h-4 w-4 mr-2" />
                Generate with AI
              </Button>
            </div>
          </div>
        )}

        {step === 2 && generateMutation.isPending && (
          <div className="py-12 text-center space-y-6">
            <Loader2 className="h-12 w-12 animate-spin mx-auto text-primary" />
            <div>
              <h3 className="text-lg font-medium mb-2">Generating your {type}...</h3>
              <p className="text-sm text-muted-foreground">
                AI is creating professional content based on your information
              </p>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
