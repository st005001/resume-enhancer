import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import {
  FileText,
  ArrowRight,
  CheckCircle2,
  LayoutTemplate,
  Zap,
} from "lucide-react";
import { useResume } from "@/lib/resume-context";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
  },
};

export default function Home() {
  const { setResumeData } = useResume();

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="min-h-screen bg-background flex flex-col"
    >
      <nav className="border-b bg-card/50 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <motion.div
            variants={itemVariants}
            className="flex items-center gap-2 text-primary font-bold text-xl"
          >
            <FileText className="h-6 w-6" />
            <span>ProResume</span>
          </motion.div>
          <motion.div variants={itemVariants} className="flex gap-4">
            <Link href="/editor">
              <Button
                variant="ghost"
                className="hover:bg-primary/10 transition-colors"
              >
                Log In
              </Button>
            </Link>
            <Link href="/editor">
              <Button className="hover-elevate shadow-sm active-elevate">
                Get Started
              </Button>
            </Link>
          </motion.div>
        </div>
      </nav>

      <section className="flex-1 flex flex-col items-center justify-center py-24 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(var(--primary),0.05),transparent)] pointer-events-none" />
        <motion.div
          variants={itemVariants}
          className="relative z-10 max-w-4xl space-y-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold border border-primary/20">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Premium Templates Now Free
          </div>

          <h1 className="text-5xl md:text-7xl font-black tracking-tight text-foreground leading-tight">
            The Smartest Way to <br />
            <span className="text-primary bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-600">
              Land Your Dream Job
            </span>
          </h1>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Professional ATS-optimized resumes in seconds. Beautiful templates,
            smart sections, and instant PDF downloads.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center pt-8">
            <Link href="/editor">
              <Button
                size="lg"
                className="h-14 px-10 text-lg shadow-xl shadow-primary/20 hover:scale-105 transition-transform duration-300"
              >
                Start Building Now <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Button
              size="lg"
              variant="outline"
              className="h-14 px-10 text-lg bg-background/50 backdrop-blur-sm hover:bg-muted transition-colors"
            >
              Explore Designs
            </Button>
          </div>
        </motion.div>
      </section>

      <section className="py-24 bg-muted/30 border-y border-border/50">
        <div className="container mx-auto px-4">
          <motion.div variants={itemVariants} className="text-center mb-16">
            <strong style={{ fontSize: "40px" }}>
              Created By Sagar Tiwari
            </strong>
            <div style={{ height: "10px" }}></div>
            <h2 className="text-4xl font-bold mb-4 tracking-tight">
              Crafted for Success
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Every detail is engineered to pass recruiters' tests and catch
              their eyes.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-10">
            <FeatureCard
              icon={<Zap className="h-10 w-10 text-primary" />}
              title="Lightning Fast"
              description="Type your details once and swap between 10+ professional styles instantly."
            />
            <FeatureCard
              icon={<LayoutTemplate className="h-10 w-10 text-primary" />}
              title="ATS-Compliant"
              description="Our templates are rigorously tested against modern Applicant Tracking Systems."
            />
            <FeatureCard
              icon={<CheckCircle2 className="h-10 w-10 text-primary" />}
              title="Expert Guidance"
              description="Built-in suggestions help you write content that actually sells your skills."
            />
          </div>
        </div>
      </section>

      <footer className="py-12 border-t bg-card/50">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground">
            © {new Date().getFullYear()} ProResume. Elevate your career with
            better design.
          </p>
        </div>
      </footer>
    </motion.div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <motion.div
      variants={itemVariants}
      whileHover={{ y: -10 }}
      className="bg-card p-8 rounded-2xl border border-border shadow-sm hover:shadow-xl transition-all duration-300"
    >
      <div className="mb-6 bg-primary/5 w-16 h-16 rounded-2xl flex items-center justify-center border border-primary/10">
        {icon}
      </div>
      <h3 className="text-2xl font-bold mb-3">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">{description}</p>
    </motion.div>
  );
}
