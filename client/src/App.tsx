import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { ResumeProvider } from "@/lib/resume-context";
import { AnimatePresence } from "framer-motion";
import Home from "@/pages/home";
import Editor from "@/pages/editor";
import Preview from "@/pages/preview";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <AnimatePresence mode="wait">
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/editor" component={Editor} />
        <Route path="/preview" component={Preview} />
        <Route component={NotFound} />
      </Switch>
    </AnimatePresence>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ResumeProvider>
        <Router />
        <Toaster />
      </ResumeProvider>
    </QueryClientProvider>
  );
}

export default App;
