import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md shadow-lg border-2">
        <CardContent className="pt-6 pb-6 flex flex-col items-center text-center space-y-4">
          <div className="rounded-full bg-destructive/10 p-4">
            <AlertCircle className="h-12 w-12 text-destructive" />
          </div>
          <h1 className="text-2xl font-bold text-foreground">Page Not Found</h1>
          <p className="text-muted-foreground">
            We couldn't find the page you were looking for. It might have been moved or deleted.
          </p>
          <Link href="/">
            <Button className="mt-4 w-full sm:w-auto">
              Return Home
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
