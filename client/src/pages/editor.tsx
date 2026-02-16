import { motion } from "framer-motion";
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

const pageVariants = {
  initial: { opacity: 0, x: -20 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: 20 }
};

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
      title: "Success",
      description: "Resume saved successfully.",
    });
    setLocation("/preview");
  };

  const handlePreview = () => {
    const currentValues = methods.getValues();
    setResumeData(currentValues);
    setLocation("/preview");
  };

  return (
    <motion.div 
      initial="initial"
      animate="animate"
      exit="exit"
      variants={pageVariants}
      className="min-h-screen bg-background flex flex-col"
    >
      <header className="border-b bg-card/80 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
             <Button variant="ghost" size="icon" onClick={() => setLocation("/")} className="hover:bg-primary/10">
                <ArrowLeft className="h-5 w-5" />
             </Button>
             <h1 className="font-bold text-xl tracking-tight">Builder</h1>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" onClick={handlePreview} className="hidden sm:flex hover:bg-muted">
              <Eye className="mr-2 h-4 w-4" /> Preview
            </Button>
            <Button onClick={handleSubmit(onSubmit)} className="shadow-lg shadow-primary/20">
              <Save className="mr-2 h-4 w-4" /> Save
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-10 max-w-4xl">
        <FormProvider {...methods}>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-5 p-1 bg-muted/50 rounded-xl mb-10 overflow-x-auto h-auto min-h-[48px]">
                <TabsTrigger value="personal" className="rounded-lg data-[state=active]:shadow-sm">Contact</TabsTrigger>
                <TabsTrigger value="experience" className="rounded-lg data-[state=active]:shadow-sm">Work</TabsTrigger>
                <TabsTrigger value="education" className="rounded-lg data-[state=active]:shadow-sm">Studies</TabsTrigger>
                <TabsTrigger value="skills" className="rounded-lg data-[state=active]:shadow-sm">Expertise</TabsTrigger>
                <TabsTrigger value="layout" className="rounded-lg data-[state=active]:shadow-sm flex items-center gap-2">
                  <Layout className="h-4 w-4" /> Order
                </TabsTrigger>
              </TabsList>
              
              <div className="bg-card border-2 border-border/50 rounded-2xl p-8 shadow-sm min-h-[600px] hover:border-primary/20 transition-colors duration-500">
                <TabsContent value="personal" className="mt-0 focus-visible:outline-none">
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                    <div className="mb-8">
                       <h2 className="text-3xl font-bold mb-2 tracking-tight">Personal Details</h2>
                       <p className="text-muted-foreground">Recruiters will use these details to contact you.</p>
                    </div>
                    <PersonalForm />
                    <div className="flex justify-end mt-12">
                      <Button type="button" size="lg" onClick={() => setActiveTab("experience")} className="h-12 px-8">
                        Experience <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  </motion.div>
                </TabsContent>
                
                <TabsContent value="experience" className="mt-0 focus-visible:outline-none">
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                    <div className="mb-8">
                       <h2 className="text-3xl font-bold mb-2 tracking-tight">Work History</h2>
                       <p className="text-muted-foreground">List your career achievements and responsibilities.</p>
                    </div>
                    <ExperienceForm />
                    <div className="flex justify-between mt-12">
                      <Button type="button" variant="outline" size="lg" onClick={() => setActiveTab("personal")} className="h-12 px-8">Back</Button>
                      <Button type="button" size="lg" onClick={() => setActiveTab("education")} className="h-12 px-8">
                        Education <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  </motion.div>
                </TabsContent>
                
                <TabsContent value="education" className="mt-0 focus-visible:outline-none">
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                    <div className="mb-8">
                       <h2 className="text-3xl font-bold mb-2 tracking-tight">Education</h2>
                       <p className="text-muted-foreground">Highlight your academic credentials.</p>
                    </div>
                    <EducationForm />
                    <div className="flex justify-between mt-12">
                      <Button type="button" variant="outline" size="lg" onClick={() => setActiveTab("experience")} className="h-12 px-8">Back</Button>
                      <Button type="button" size="lg" onClick={() => setActiveTab("skills")} className="h-12 px-8">
                        Expertise <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  </motion.div>
                </TabsContent>

                <TabsContent value="skills" className="mt-0 focus-visible:outline-none">
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                    <div className="mb-8">
                       <h2 className="text-3xl font-bold mb-2 tracking-tight">Skills & Projects</h2>
                       <p className="text-muted-foreground">Showcase your technical toolkit and side work.</p>
                    </div>
                    <SkillsProjectsForm />
                    <div className="flex justify-between mt-12">
                      <Button type="button" variant="outline" size="lg" onClick={() => setActiveTab("education")} className="h-12 px-8">Back</Button>
                      <Button type="button" size="lg" onClick={() => setActiveTab("layout")} className="h-12 px-8">
                        Finalize Layout <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  </motion.div>
                </TabsContent>

                <TabsContent value="layout" className="mt-0 focus-visible:outline-none">
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                    <div className="mb-8">
                       <h2 className="text-3xl font-bold mb-2 tracking-tight">Structure</h2>
                       <p className="text-muted-foreground">Drag and drop to rearrange your resume sections.</p>
                    </div>
                    <SectionOrderForm />
                    <div className="flex justify-between mt-12">
                      <Button type="button" variant="outline" size="lg" onClick={() => setActiveTab("skills")} className="h-12 px-8">Back</Button>
                      <Button onClick={handleSubmit(onSubmit)} size="lg" className="h-12 px-10 bg-green-600 hover:bg-green-700 shadow-xl shadow-green-500/20">
                        Finish <CheckCircle className="ml-2 h-5 w-5" />
                      </Button>
                    </div>
                  </motion.div>
                </TabsContent>
              </div>
            </Tabs>
          </form>
        </FormProvider>
      </main>
    </motion.div>
  );
}
