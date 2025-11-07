import { SidebarPanel } from "./sidebar-panel";
import { Button } from "@/components/ui/button";
import { HexColorPicker } from "react-colorful";
import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface BackgroundPanelProps {
  currentBackground?: { type: 'color' | 'image'; value: string };
  onBackgroundChange: (background: { type: 'color' | 'image'; value: string }) => void;
}

export function BackgroundPanel({ currentBackground, onBackgroundChange }: BackgroundPanelProps) {
  const [color, setColor] = useState(currentBackground?.type === 'color' ? currentBackground.value : '#FFFFFF');

  const presetColors = [
    '#FFFFFF', '#F3F4F6', '#E5E7EB', '#D1D5DB',
    '#000000', '#1F2937', '#374151', '#4B5563',
    '#EF4444', '#F59E0B', '#10B981', '#3B82F6',
    '#8B5CF6', '#EC4899', '#F97316', '#14B8A6',
  ];

  const handleColorChange = (newColor: string) => {
    setColor(newColor);
    onBackgroundChange({ type: 'color', value: newColor });
  };

  return (
    <SidebarPanel title="Background">
      <Tabs defaultValue="color" className="w-full">
        <TabsList className="w-full grid grid-cols-2 mb-6">
          <TabsTrigger value="color" data-testid="tab-color">Color</TabsTrigger>
          <TabsTrigger value="gradient" data-testid="tab-gradient">Gradient</TabsTrigger>
        </TabsList>

        <TabsContent value="color" className="space-y-6">
          <div>
            <h3 className="text-sm font-medium mb-3 text-muted-foreground">Color Picker</h3>
            <div className="flex justify-center">
              <HexColorPicker color={color} onChange={handleColorChange} />
            </div>
            <div className="mt-4 p-3 bg-card rounded-lg border border-card-border">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Current:</span>
                <div className="flex items-center gap-2">
                  <div
                    className="w-8 h-8 rounded border border-border"
                    style={{ backgroundColor: color }}
                  />
                  <span className="text-sm font-mono">{color}</span>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-medium mb-3 text-muted-foreground">Preset Colors</h3>
            <div className="grid grid-cols-4 gap-2">
              {presetColors.map((presetColor) => (
                <button
                  key={presetColor}
                  onClick={() => handleColorChange(presetColor)}
                  className="w-full aspect-square rounded-lg border-2 hover-elevate transition-all"
                  style={{
                    backgroundColor: presetColor,
                    borderColor: color === presetColor ? 'hsl(var(--primary))' : 'hsl(var(--border))',
                  }}
                  data-testid={`button-preset-${presetColor}`}
                />
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="gradient" className="space-y-4">
          <p className="text-sm text-muted-foreground text-center py-8">
            Gradient backgrounds coming soon!
          </p>
        </TabsContent>
      </Tabs>
    </SidebarPanel>
  );
}
