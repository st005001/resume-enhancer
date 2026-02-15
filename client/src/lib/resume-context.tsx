import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { z } from "zod";

// --- Types & Schema ---

export const resumeSchema = z.object({
  personalInfo: z.object({
    fullName: z.string().min(1, "Full Name is required"),
    email: z.string().email("Invalid email address"),
    phone: z.string().min(1, "Phone number is required"),
    location: z.string().optional(),
    linkedin: z.string().url("Invalid LinkedIn URL").optional().or(z.literal("")),
    website: z.string().url("Invalid Website URL").optional().or(z.literal("")),
    title: z.string().min(1, "Job Title is required"),
    summary: z.string().optional(),
    profileImg: z.string().optional(),
  }),
  experience: z.array(
    z.object({
      id: z.string(),
      company: z.string().min(1, "Company is required"),
      position: z.string().min(1, "Position is required"),
      startDate: z.string().min(1, "Start date is required"),
      endDate: z.string().optional(),
      current: z.boolean().default(false),
      description: z.string().optional(),
    })
  ),
  education: z.array(
    z.object({
      id: z.string(),
      school: z.string().min(1, "School is required"),
      degree: z.string().min(1, "Degree is required"),
      graduationDate: z.string().optional(),
      description: z.string().optional(),
    })
  ),
  skills: z.array(z.object({ id: z.string(), name: z.string() })),
  projects: z.array(
    z.object({
      id: z.string(),
      name: z.string().min(1, "Project name is required"),
      description: z.string().optional(),
      link: z.string().url().optional().or(z.literal("")),
    })
  ),
  sectionOrder: z.array(z.string()).default(["summary", "experience", "education", "projects"]),
  theme: z.enum(["modern", "classic", "minimal", "creative", "compact", "bold"]).default("modern"),
});

export type ResumeData = z.infer<typeof resumeSchema>;

// --- Initial Data ---

const initialData: ResumeData = {
  personalInfo: {
    fullName: "",
    email: "",
    phone: "",
    location: "",
    linkedin: "",
    website: "",
    title: "",
    summary: "",
    profileImg: "",
  },
  experience: [],
  education: [],
  skills: [],
  projects: [],
  sectionOrder: ["summary", "experience", "education", "projects"],
  theme: "modern",
};

// --- Context ---

interface ResumeContextType {
  resumeData: ResumeData;
  setResumeData: (data: ResumeData) => void;
  updateSection: <K extends keyof ResumeData>(section: K, value: ResumeData[K]) => void;
  resetResume: () => void;
}

const ResumeContext = createContext<ResumeContextType | undefined>(undefined);

const STORAGE_KEY = "pro_resume_data_v2";

export function ResumeProvider({ children }: { children: ReactNode }) {
  const [resumeData, setResumeDataState] = useState<ResumeData>(initialData);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from local storage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        setResumeDataState({ ...initialData, ...parsed });
      }
    } catch (e) {
      console.error("Failed to load resume data", e);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Save to local storage whenever data changes
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(resumeData));
    }
  }, [resumeData, isLoaded]);

  const setResumeData = (data: ResumeData) => {
    setResumeDataState(data);
  };

  const updateSection = <K extends keyof ResumeData>(section: K, value: ResumeData[K]) => {
    setResumeDataState((prev) => ({ ...prev, [section]: value }));
  };
  
  const resetResume = () => {
    setResumeDataState(initialData);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <ResumeContext.Provider value={{ resumeData, setResumeData, updateSection, resetResume }}>
      {isLoaded ? children : <div className="min-h-screen flex items-center justify-center bg-background">Loading...</div>}
    </ResumeContext.Provider>
  );
}

export function useResume() {
  const context = useContext(ResumeContext);
  if (!context) {
    throw new Error("useResume must be used within a ResumeProvider");
  }
  return context;
}
