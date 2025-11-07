import { SidebarPanel } from "./sidebar-panel";
import { Button } from "@/components/ui/button";
import { Type, Heading1, Heading2, Heading3 } from "lucide-react";
import { CanvasElement } from "@shared/schema";

interface TextPanelProps {
  onAddText: (data: Partial<CanvasElement>) => void;
}

export function TextPanel({ onAddText }: TextPanelProps) {
  const textPresets = [
    {
      id: 'heading',
      icon: Heading1,
      label: 'Heading',
      fontSize: 48,
      fontWeight: '600',
      text: 'Add a heading',
    },
    {
      id: 'subheading',
      icon: Heading2,
      label: 'Subheading',
      fontSize: 32,
      fontWeight: '500',
      text: 'Add a subheading',
    },
    {
      id: 'body',
      icon: Type,
      label: 'Body Text',
      fontSize: 18,
      fontWeight: '400',
      text: 'Add body text',
    },
    {
      id: 'caption',
      icon: Heading3,
      label: 'Caption',
      fontSize: 14,
      fontWeight: '400',
      text: 'Add a caption',
    },
  ];

  return (
    <SidebarPanel title="Text">
      <div className="space-y-4">
        <div>
          <h3 className="text-sm font-medium mb-3 text-muted-foreground">Text Presets</h3>
          <div className="grid grid-cols-1 gap-3">
            {textPresets.map((preset) => (
              <Button
                key={preset.id}
                variant="outline"
                className="h-auto py-4 justify-start hover-elevate"
                onClick={() => onAddText({
                  text: preset.text,
                  fontSize: preset.fontSize,
                  fontWeight: preset.fontWeight,
                  fontFamily: 'Inter',
                  color: '#000000',
                })}
                data-testid={`button-add-${preset.id}`}
              >
                <preset.icon className="h-5 w-5 mr-3" />
                <div className="flex flex-col items-start">
                  <span className="text-sm font-medium">{preset.label}</span>
                  <span className="text-xs text-muted-foreground">{preset.fontSize}px</span>
                </div>
              </Button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-medium mb-3 text-muted-foreground">Font Combinations</h3>
          <div className="space-y-2">
            <Button
              variant="outline"
              className="w-full h-auto py-3 flex-col items-start hover-elevate"
              onClick={() => onAddText({
                text: 'Classic Elegance',
                fontSize: 32,
                fontFamily: 'Playfair Display',
                fontWeight: '600',
                color: '#000000',
              })}
              data-testid="button-add-classic"
            >
              <span className="font-serif text-lg">Playfair Display</span>
              <span className="text-xs text-muted-foreground">Serif - Elegant</span>
            </Button>
            <Button
              variant="outline"
              className="w-full h-auto py-3 flex-col items-start hover-elevate"
              onClick={() => onAddText({
                text: 'Modern Clean',
                fontSize: 32,
                fontFamily: 'Poppins',
                fontWeight: '600',
                color: '#000000',
              })}
              data-testid="button-add-modern"
            >
              <span style={{ fontFamily: 'Poppins' }} className="text-lg">Poppins</span>
              <span className="text-xs text-muted-foreground">Sans-serif - Modern</span>
            </Button>
          </div>
        </div>
      </div>
    </SidebarPanel>
  );
}
