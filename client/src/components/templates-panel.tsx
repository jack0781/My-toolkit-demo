import { useState } from "react";
import { SidebarPanel } from "./sidebar-panel";
import { TemplateCard } from "./template-card";
import { Template } from "@shared/schema";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import weddingImg from "@assets/generated_images/Wedding_invitation_template_9b9ba9dd.png";
import cvImg from "@assets/generated_images/Modern_CV_template_5a7a1f83.png";
import birthdayImg from "@assets/generated_images/Birthday_invitation_template_fe026276.png";
import biodataImg from "@assets/generated_images/Biodata_template_74264543.png";
import businessCardImg from "@assets/generated_images/Business_card_template_c69dedf0.png";
import certificateImg from "@assets/generated_images/Certificate_template_337c520a.png";

interface TemplatesPanelProps {
  onUseTemplate: (template: Template) => void;
}

const SAMPLE_TEMPLATES: Template[] = [
  {
    id: "1",
    name: "Elegant Wedding Invitation",
    category: "wedding",
    thumbnail: weddingImg,
    pages: [{
      id: "page-1",
      elements: [],
      background: { type: "color", value: "#FFFFFF" }
    }],
  },
  {
    id: "2",
    name: "Modern Resume",
    category: "cv",
    thumbnail: cvImg,
    pages: [{
      id: "page-1",
      elements: [],
      background: { type: "color", value: "#FFFFFF" }
    }],
  },
  {
    id: "3",
    name: "Birthday Party Invitation",
    category: "birthday",
    thumbnail: birthdayImg,
    pages: [{
      id: "page-1",
      elements: [],
      background: { type: "color", value: "#FFFFFF" }
    }],
  },
  {
    id: "4",
    name: "Professional Biodata",
    category: "biodata",
    thumbnail: biodataImg,
    pages: [{
      id: "page-1",
      elements: [],
      background: { type: "color", value: "#FFFFFF" }
    }],
  },
  {
    id: "5",
    name: "Business Card",
    category: "business-card",
    thumbnail: businessCardImg,
    pages: [{
      id: "page-1",
      elements: [],
      background: { type: "color", value: "#FFFFFF" }
    }],
  },
  {
    id: "6",
    name: "Certificate of Achievement",
    category: "certificate",
    thumbnail: certificateImg,
    pages: [{
      id: "page-1",
      elements: [],
      background: { type: "color", value: "#FFFFFF" }
    }],
  },
];

export function TemplatesPanel({ onUseTemplate }: TemplatesPanelProps) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<string>("all");

  const filteredTemplates = SAMPLE_TEMPLATES.filter((template) => {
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
              <p>No templates found</p>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </SidebarPanel>
  );
}
