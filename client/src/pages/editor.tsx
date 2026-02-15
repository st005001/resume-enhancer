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
import { SectionOrderForm } from "@/components/editor/section-order-form";
import { ArrowLeft, ArrowRight, Eye, Save, Layout, CheckCircle } from "lucide-react";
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

  const { handleSubmit } = methods;

  const onSubmit = (data: ResumeData) => {
    setResumeData(data);
    toast({
      title: "Resume Saved",
      description: "Your changes have been saved to the preview.",
    });
    setLocation("/preview");
  };

  const handlePreview = () => {
    const currentValues = methods.getValues();
    setResumeData(currentValues);
    setLocation("/preview");
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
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

      <main className="flex-1 container mx-auto px-4 py-8 max-w-4xl">
        <FormProvider {...methods}>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-5 mb-8 overflow-x-auto">
                <TabsTrigger value="personal">Personal</TabsTrigger>
                <TabsTrigger value="experience">Experience</TabsTrigger>
                <TabsTrigger value="education">Education</TabsTrigger>
                <TabsTrigger value="skills">Skills & Projects</TabsTrigger>
                <TabsTrigger value="layout" className="flex items-center gap-2">
                  <Layout className="h-4 w-4" /> Layout
                </TabsTrigger>
              </TabsList>
              
              <div className="bg-card border rounded-xl p-6 shadow-sm min-h-[500px]">
                <TabsContent value="personal" className="mt-0">
                  <div className="mb-6">
                     <h2 className="text-2xl font-bold">Personal Information</h2>
                     <p className="text-muted-foreground">Add your details and a professional photo.</p>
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
                     <p className="text-muted-foreground">List your relevant work history.</p>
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
                    <Button type="button" onClick={() => setActiveTab("layout")}>
                      Next: Layout <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </TabsContent>

                <TabsContent value="layout" className="mt-0">
                  <div className="mb-6">
                     <h2 className="text-2xl font-bold">Resume Layout</h2>
                     <p className="text-muted-foreground">Drag and drop sections to reorder how they appear on your resume.</p>
                  </div>
                  <SectionOrderForm />
                   <div className="flex justify-between mt-8">
                    <Button type="button" variant="outline" onClick={() => setActiveTab("skills")}>Back</Button>
                    <Button onClick={handleSubmit(onSubmit)} className="bg-green-600 hover:bg-green-700 text-white">
                      Finish & Preview <CheckCircle className="ml-2 h-4 w-4" />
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
