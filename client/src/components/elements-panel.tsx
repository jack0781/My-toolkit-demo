import { SidebarPanel } from "./sidebar-panel";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Square, Circle, Triangle, Minus, Image, Frame, Sparkles } from "lucide-react";
import { CanvasElement } from "@shared/schema";

interface ElementsPanelProps {
  onAddElement: (type: CanvasElement['type'], data?: Partial<CanvasElement>) => void;
}

export function ElementsPanel({ onAddElement }: ElementsPanelProps) {
  const shapes = [
    { id: 'rectangle', icon: Square, label: 'Rectangle', fill: '#8B5CF6' },
    { id: 'circle', icon: Circle, label: 'Circle', fill: '#06B6D4' },
    { id: 'triangle', icon: Triangle, label: 'Triangle', fill: '#F59E0B' },
    { id: 'line', icon: Minus, label: 'Line', fill: '#000000' },
  ];

  return (
    <SidebarPanel title="Elements">
      <Accordion type="multiple" defaultValue={['shapes', 'decorative']} className="space-y-2">
        <AccordionItem value="shapes" className="border-none">
          <AccordionTrigger className="py-3 hover:no-underline text-sm font-medium">
            Shapes
          </AccordionTrigger>
          <AccordionContent>
            <div className="grid grid-cols-2 gap-3">
              {shapes.map((shape) => (
                <Button
                  key={shape.id}
                  variant="outline"
                  className="h-24 flex flex-col gap-2 hover-elevate"
                  onClick={() => onAddElement('shape', { 
                    shape: shape.id as any,
                    fill: shape.fill,
                    stroke: shape.fill,
                    strokeWidth: 2
                  })}
                  data-testid={`button-add-${shape.id}`}
                >
                  <shape.icon className="h-8 w-8" style={{ color: shape.fill }} />
                  <span className="text-xs">{shape.label}</span>
                </Button>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="decorative" className="border-none">
          <AccordionTrigger className="py-3 hover:no-underline text-sm font-medium">
            Decorative
          </AccordionTrigger>
          <AccordionContent>
            <div className="grid grid-cols-2 gap-3">
              <Button
                variant="outline"
                className="h-24 flex flex-col gap-2 hover-elevate"
                onClick={() => onAddElement('frame')}
                data-testid="button-add-frame"
              >
                <Frame className="h-8 w-8 text-primary" />
                <span className="text-xs">Frame</span>
              </Button>
              <Button
                variant="outline"
                className="h-24 flex flex-col gap-2 hover-elevate"
                onClick={() => onAddElement('image')}
                data-testid="button-add-image"
              >
                <Image className="h-8 w-8 text-primary" />
                <span className="text-xs">Image</span>
              </Button>
              <Button
                variant="outline"
                className="h-24 flex flex-col gap-2 hover-elevate"
                data-testid="button-add-sticker"
              >
                <Sparkles className="h-8 w-8 text-primary" />
                <span className="text-xs">Sticker</span>
              </Button>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </SidebarPanel>
  );
}
