import { useState } from "react";
import { SidebarPanel } from "./sidebar-panel";
import { TemplateCard } from "./template-card";
import { Template } from "@shared/schema";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useQuery } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";

interface TemplatesPanelProps {
  onUseTemplate: (template: Template) => void;
}

export function TemplatesPanel({ onUseTemplate }: TemplatesPanelProps) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<string>("all");

  const { data: templates = [], isLoading } = useQuery<Template[]>({
    queryKey: ['/api/templates'],
  });

  const filteredTemplates = templates.filter((template) => {
    const matchesSearch = template.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "all" || template.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <SidebarPanel
      title="Templates"
      searchable
      searchValue={search}
      onSearchChange={setSearch}
      searchPlaceholder="Search templates..."
    >
      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : (
        <Tabs value={category} onValueChange={setCategory} className="w-full">
          <TabsList className="w-full grid grid-cols-3 gap-1 mb-6">
            <TabsTrigger value="all" data-testid="tab-all">All</TabsTrigger>
            <TabsTrigger value="wedding" data-testid="tab-wedding">Wedding</TabsTrigger>
            <TabsTrigger value="birthday" data-testid="tab-birthday">Birthday</TabsTrigger>
            <TabsTrigger value="cv" data-testid="tab-cv">CV</TabsTrigger>
            <TabsTrigger value="biodata" data-testid="tab-biodata">Biodata</TabsTrigger>
            <TabsTrigger value="certificate" data-testid="tab-certificate">Certificate</TabsTrigger>
          </TabsList>
          <TabsContent value={category} className="mt-0">
            <div className="grid grid-cols-2 gap-4">
              {filteredTemplates.map((template) => (
                <TemplateCard
                  key={template.id}
                  template={template}
                  onUseTemplate={onUseTemplate}
                />
              ))}
            </div>
            {filteredTemplates.length === 0 && (
              <div className="text-center py-12 text-muted-foreground">
                <p data-testid="text-no-templates">No templates found</p>
              </div>
            )}
          </TabsContent>
        </Tabs>
      )}
    </SidebarPanel>
  );
}
