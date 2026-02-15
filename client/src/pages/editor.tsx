import { useState } from "react";
import { useLocation } from "wouter";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { resumeSchema, type ResumeData, useResume } from "@/lib/resume-context";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PersonalForm } from "@/components/editor/personal-form";
import { ExperienceForm } from "@/components/editor/experience-form";
import { EducationForm } from "@/components/editor/education-form";
import { SkillsProjectsForm } from "@/components/editor/skills-projects-form";
import { ArrowLeft, ArrowRight, Eye, Save } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Editor() {
  const { resumeData, setResumeData } = useResume();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("personal");

  const methods = useForm<ResumeData>({
    resolver: zodResolver(resumeSchema),
    defaultValues: resumeData,
    mode: "onChange", 
  });

  const { handleSubmit, formState: { isValid } } = methods;

  const onSubmit = (data: ResumeData) => {
    setResumeData(data);
    toast({
      title: "Resume Saved",
      description: "Your changes have been saved to the preview.",
    });
    setLocation("/preview");
  };

  // Auto-save to context when navigating between tabs could be good,
  // but for now we just rely on the form state being preserved if we don't unmount.
  // Actually, tabs keep content mounted in Shadcn usually? No, Radix unmounts by default.
  // We should sync form state to context on tab change to be safe, or just use one big form.
  // Since we are using FormProvider at the top level here, the form state persists across tabs.
  
  // However, if we leave the page, we lose data if we don't save to context.
  // Let's watch the form and update context periodically or on specific actions?
  // Simpler: Just save on "Preview" click.

  const handlePreview = () => {
    // We allow preview even if invalid, but we should probably warn?
    // Let's just save current form values to context
    const currentValues = methods.getValues();
    setResumeData(currentValues);
    setLocation("/preview");
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="border-b bg-card sticky top-0 z-10">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
             <Button variant="ghost" size="icon" onClick={() => setLocation("/")}>
                <ArrowLeft className="h-5 w-5" />
             </Button>
             <h1 className="font-semibold text-lg">Resume Editor</h1>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={handlePreview}>
              <Eye className="mr-2 h-4 w-4" /> Preview
            </Button>
            <Button onClick={handleSubmit(onSubmit)}>
              <Save className="mr-2 h-4 w-4" /> Save & Continue
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-8 max-w-4xl">
        <FormProvider {...methods}>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-4 mb-8">
                <TabsTrigger value="personal">Personal</TabsTrigger>
                <TabsTrigger value="experience">Experience</TabsTrigger>
                <TabsTrigger value="education">Education</TabsTrigger>
                <TabsTrigger value="skills">Skills & Projects</TabsTrigger>
              </TabsList>
              
              <div className="bg-card border rounded-xl p-6 shadow-sm min-h-[500px]">
                <TabsContent value="personal" className="mt-0">
                  <div className="mb-6">
                     <h2 className="text-2xl font-bold">Personal Information</h2>
                     <p className="text-muted-foreground">Start with the basics. Recruiters need to know who you are.</p>
                  </div>
                  <PersonalForm />
                  <div className="flex justify-end mt-8">
                    <Button type="button" onClick={() => setActiveTab("experience")}>
                      Next: Experience <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </TabsContent>
                
                <TabsContent value="experience" className="mt-0">
                  <div className="mb-6">
                     <h2 className="text-2xl font-bold">Work Experience</h2>
                     <p className="text-muted-foreground">List your relevant work history, starting with the most recent.</p>
                  </div>
                  <ExperienceForm />
                  <div className="flex justify-between mt-8">
                    <Button type="button" variant="outline" onClick={() => setActiveTab("personal")}>Back</Button>
                    <Button type="button" onClick={() => setActiveTab("education")}>
                      Next: Education <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </TabsContent>
                
                <TabsContent value="education" className="mt-0">
                  <div className="mb-6">
                     <h2 className="text-2xl font-bold">Education</h2>
                     <p className="text-muted-foreground">Add your educational background.</p>
                  </div>
                  <EducationForm />
                   <div className="flex justify-between mt-8">
                    <Button type="button" variant="outline" onClick={() => setActiveTab("experience")}>Back</Button>
                    <Button type="button" onClick={() => setActiveTab("skills")}>
                      Next: Skills <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </TabsContent>

                <TabsContent value="skills" className="mt-0">
                  <div className="mb-6">
                     <h2 className="text-2xl font-bold">Skills & Projects</h2>
                     <p className="text-muted-foreground">Highlight your key skills and relevant projects.</p>
                  </div>
                  <SkillsProjectsForm />
                   <div className="flex justify-between mt-8">
                    <Button type="button" variant="outline" onClick={() => setActiveTab("education")}>Back</Button>
                    <Button onClick={handleSubmit(onSubmit)} className="bg-green-600 hover:bg-green-700 text-white">
                      Finish & Preview <CheckCircleIcon className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </TabsContent>
              </div>
            </Tabs>
          </form>
        </FormProvider>
      </main>
    </div>
  );
}

function CheckCircleIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
  );
}
