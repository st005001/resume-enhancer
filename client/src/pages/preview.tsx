import { useRef, useState } from "react";
import { useLocation } from "wouter";
import { useResume } from "@/lib/resume-context";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Download, Edit2, Loader2, Share2, Printer } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ModernTemplate } from "@/components/resume-templates/modern";
import { ClassicTemplate } from "@/components/resume-templates/classic";
import { MinimalTemplate } from "@/components/resume-templates/minimal";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { useToast } from "@/hooks/use-toast";

export default function Preview() {
  const { resumeData, setResumeData } = useResume();
  const [, setLocation] = useLocation();
  const resumeRef = useRef<HTMLDivElement>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();
  const [template, setTemplate] = useState("modern");

  const handleEdit = () => {
    setLocation("/editor");
  };

  const handleDownload = async () => {
    if (!resumeRef.current) return;
    
    setIsGenerating(true);
    try {
      // 1. Capture the resume container as a canvas
      const canvas = await html2canvas(resumeRef.current, {
        scale: 2, // Higher scale for better quality
        useCORS: true,
        logging: false,
        backgroundColor: "#ffffff"
      });

      // 2. Convert to PDF
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });

      const imgWidth = 210; // A4 width in mm
      const pageHeight = 297; // A4 height in mm
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      
      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      // Handle multi-page resumes (simple implementation)
      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      pdf.save(`${resumeData.personalInfo.fullName.replace(/\s+/g, "_")}_Resume.pdf`);
      
      toast({
        title: "Download Started",
        description: "Your resume PDF is being downloaded.",
      });
    } catch (error) {
      console.error("PDF Generation Error:", error);
      toast({
        variant: "destructive",
        title: "Download Failed",
        description: "There was an error generating your PDF. Please try again.",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-muted/30 flex flex-col">
       {/* Header */}
       <header className="border-b bg-card sticky top-0 z-10 no-print">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
             <Button variant="ghost" size="icon" onClick={handleEdit}>
                <ArrowLeft className="h-5 w-5" />
             </Button>
             <h1 className="font-semibold text-lg hidden md:block">Resume Preview</h1>
          </div>
          
          <div className="flex items-center gap-2">
            <Select value={template} onValueChange={setTemplate}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Select Template" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="modern">Modern Professional</SelectItem>
                <SelectItem value="classic">Classic Serif</SelectItem>
                <SelectItem value="minimal">Minimal Tech</SelectItem>
              </SelectContent>
            </Select>

            <div className="h-6 w-px bg-border mx-2"></div>

            <Button variant="outline" onClick={handleEdit}>
              <Edit2 className="mr-2 h-4 w-4" /> Edit
            </Button>
             <Button variant="outline" onClick={handlePrint} className="hidden md:flex">
              <Printer className="mr-2 h-4 w-4" /> Print
            </Button>
            <Button onClick={handleDownload} disabled={isGenerating}>
              {isGenerating ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Download className="mr-2 h-4 w-4" />}
              {isGenerating ? "Generating..." : "Download PDF"}
            </Button>
          </div>
        </div>
      </header>

      {/* Preview Area */}
      <main className="flex-1 overflow-auto p-4 md:p-8 flex justify-center items-start">
        <div className="relative shadow-2xl transition-all duration-300 print:shadow-none print:w-full print:absolute print:top-0 print:left-0">
          {/* A4 Resume Container */}
          <div 
            ref={resumeRef} 
            className="w-[210mm] min-h-[297mm] bg-white text-black overflow-hidden origin-top scale-[0.5] sm:scale-[0.6] md:scale-[0.8] lg:scale-100 transition-transform"
            style={{ 
              boxSizing: 'border-box' 
            }}
          >
            {template === "modern" && <ModernTemplate data={resumeData} />}
            {template === "classic" && <ClassicTemplate data={resumeData} />}
            {template === "minimal" && <MinimalTemplate data={resumeData} />}
          </div>
        </div>
      </main>
      
      <style>{`
        @media print {
          .no-print { display: none !important; }
          body, main { background: white !important; margin: 0 !important; padding: 0 !important; overflow: visible !important; }
          /* Ensure backgrounds print */
          * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
        }
      `}</style>
    </div>
  );
}
