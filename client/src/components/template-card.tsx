import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Template } from "@shared/schema";
import { Eye } from "lucide-react";

interface TemplateCardProps {
  template: Template;
  onUseTemplate: (template: Template) => void;
  onPreview?: (template: Template) => void;
}

export function TemplateCard({ template, onUseTemplate, onPreview }: TemplateCardProps) {
  const categoryLabels: Record<string, string> = {
    wedding: 'Wedding',
    birthday: 'Birthday',
    cv: 'Resume/CV',
    biodata: 'Biodata',
    certificate: 'Certificate',
    'business-card': 'Business Card',
  };

  return (
    <Card className="group overflow-hidden hover-elevate" data-testid={`card-template-${template.id}`}>
      <div className="relative aspect-[3/4] overflow-hidden bg-muted">
        <img
          src={template.thumbnail}
          alt={template.name}
          className="h-full w-full object-cover transition-transform group-hover:scale-105"
          data-testid={`img-template-${template.id}`}
        />
        <div className="absolute inset-0 flex items-center justify-center gap-2 bg-black/60 opacity-0 transition-opacity group-hover:opacity-100">
          <Button
            size="sm"
            onClick={() => onUseTemplate(template)}
            data-testid={`button-use-template-${template.id}`}
          >
            Use Template
          </Button>
          {onPreview && (
            <Button
              size="sm"
              variant="secondary"
              onClick={() => onPreview(template)}
              data-testid={`button-preview-${template.id}`}
            >
              <Eye className="h-4 w-4 mr-1" />
              Preview
            </Button>
          )}
        </div>
      </div>
      <div className="p-3 space-y-2">
        <h3 className="font-medium text-sm line-clamp-1" data-testid={`text-template-name-${template.id}`}>
          {template.name}
        </h3>
        <Badge variant="secondary" className="text-xs" data-testid={`badge-category-${template.id}`}>
          {categoryLabels[template.category] || template.category}
        </Badge>
      </div>
    </Card>
  );
}
