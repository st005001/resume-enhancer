import { useFieldArray, useFormContext } from "react-hook-form";
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Plus, Trash2, X } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function SkillsProjectsForm() {
  const { control, watch, setValue } = useFormContext();
  const { fields: projectFields, append: appendProject, remove: removeProject } = useFieldArray({
    control,
    name: "projects",
  });
  
  // Custom skills handling since it's just an array of objects
  const { fields: skillFields, append: appendSkill, remove: removeSkill } = useFieldArray({
    control,
    name: "skills",
  });

  const handleAddSkill = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      const value = e.currentTarget.value.trim();
      if (value) {
        appendSkill({ id: crypto.randomUUID(), name: value });
        e.currentTarget.value = "";
      }
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Skills Section */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Skills</h3>
        <p className="text-sm text-muted-foreground">Type a skill and press Enter to add it.</p>
        <Input 
          placeholder="e.g. React, TypeScript, Project Management..." 
          onKeyDown={handleAddSkill}
        />
        <div className="flex flex-wrap gap-2 mt-2">
          {skillFields.map((field, index) => (
            <Badge key={field.id} variant="secondary" className="px-3 py-1 text-sm">
              {watch(`skills.${index}.name`)}
              <button 
                type="button" 
                onClick={() => removeSkill(index)} 
                className="ml-2 hover:text-destructive"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))}
          {skillFields.length === 0 && (
             <p className="text-sm text-muted-foreground italic">No skills added yet.</p>
          )}
        </div>
      </div>

      <div className="border-t pt-6"></div>

      {/* Projects Section */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Projects</h3>
        {projectFields.map((field, index) => (
          <Card key={field.id} className="relative group">
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity text-destructive hover:text-destructive hover:bg-destructive/10"
              onClick={() => removeProject(index)}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-medium">Project #{index + 1}</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4">
              <FormField
                control={control}
                name={`projects.${index}.name`}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Project Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Portfolio Website" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={control}
                name={`projects.${index}.link`}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Link (Optional)</FormLabel>
                    <FormControl>
                      <Input placeholder="https://github.com/username/project" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={control}
                name={`projects.${index}.description`}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Description</FormLabel>
                    <FormControl>
                      <Textarea 
                        placeholder="Briefly describe what you built and the technologies used..." 
                        className="min-h-[80px]" 
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>
        ))}

        <Button
          type="button"
          variant="outline"
          className="w-full border-dashed"
          onClick={() =>
            appendProject({
              id: crypto.randomUUID(),
              name: "",
              description: "",
              link: "",
            })
          }
        >
          <Plus className="mr-2 h-4 w-4" /> Add Project
        </Button>
      </div>
    </div>
  );
}
