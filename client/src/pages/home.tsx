import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { FileText, ArrowRight, CheckCircle2, LayoutTemplate, Zap } from "lucide-react";
import { useResume } from "@/lib/resume-context";

export default function Home() {
  const { setResumeData } = useResume();

  // Reset data when starting fresh
  const handleStartFresh = () => {
     // We could reset state here if needed, but for now we keep it to allow editing back and forth
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Navigation */}
      <nav className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 text-primary font-bold text-xl">
            <FileText className="h-6 w-6" />
            <span>ProResume</span>
          </div>
          <div className="flex gap-4">
            <Link href="/editor">
              <Button variant="ghost">Log In</Button>
            </Link>
            <Link href="/editor">
              <Button>Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex-1 flex flex-col items-center justify-center py-20 px-4 text-center bg-[url('https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center bg-no-repeat relative">
        <div className="absolute inset-0 bg-background/90 backdrop-blur-[2px]"></div>
        <div className="relative z-10 max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            v2.0 Now Available
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-foreground">
            Build a <span className="text-primary">Professional Resume</span> in Minutes
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Create an ATS-friendly resume that stands out. No sign-up required to try. 
            Real-time preview and instant PDF download.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link href="/editor" onClick={handleStartFresh}>
              <Button size="lg" className="h-12 px-8 text-base shadow-lg shadow-primary/25">
                Create My Resume <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="h-12 px-8 text-base bg-background/50 backdrop-blur-sm">
              View Templates
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Why Choose ProResume?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We've stripped away the clutter to give you exactly what you need to land your next job.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Zap className="h-8 w-8 text-primary" />}
              title="Instant Generation"
              description="No waiting. See your changes in real-time as you type. Download instantly."
            />
            <FeatureCard 
              icon={<LayoutTemplate className="h-8 w-8 text-primary" />}
              title="ATS-Friendly Templates"
              description="Clean, professional designs that get past the resume screening bots."
            />
            <FeatureCard 
              icon={<CheckCircle2 className="h-8 w-8 text-primary" />}
              title="Smart Validation"
              description="Get instant feedback on missing fields and improve your content quality."
            />
          </div>
        </div>
      </section>

      <footer className="py-8 border-t bg-card">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} ProResume Builder. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="bg-card p-6 rounded-xl border shadow-sm hover:shadow-md transition-shadow">
      <div className="mb-4 bg-primary/10 w-14 h-14 rounded-lg flex items-center justify-center">
        {icon}
      </div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </div>
  );
}
