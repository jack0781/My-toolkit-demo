import { ScrollArea } from "@/components/ui/scroll-area";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { HexColorPicker } from "react-colorful";
import { CanvasElement } from "@shared/schema";
import { FONTS, FONT_SIZES } from "@/lib/canvas-utils";
import { Card } from "@/components/ui/card";

interface PropertiesPanelProps {
  selectedElement: CanvasElement | null;
  onUpdate: (updates: Partial<CanvasElement>) => void;
}

export function PropertiesPanel({ selectedElement, onUpdate }: PropertiesPanelProps) {
  if (!selectedElement) {
    return (
      <div className="w-80 bg-sidebar border-l border-sidebar-border flex items-center justify-center p-6">
        <div className="text-center text-muted-foreground">
          <p className="text-sm">Select an element</p>
          <p className="text-xs mt-1">to edit its properties</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-80 bg-sidebar border-l border-sidebar-border flex flex-col">
      <div className="p-6 border-b border-sidebar-border">
        <h2 className="text-lg font-semibold">Properties</h2>
        <p className="text-sm text-muted-foreground mt-1 capitalize">{selectedElement.type} Element</p>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-6 space-y-6">
          <Tabs defaultValue="design" className="w-full">
            <TabsList className="w-full grid grid-cols-3">
              <TabsTrigger value="design">Design</TabsTrigger>
              <TabsTrigger value="position">Position</TabsTrigger>
              <TabsTrigger value="effects">Effects</TabsTrigger>
            </TabsList>

            <TabsContent value="design" className="space-y-6 mt-6">
              {/* Text Properties */}
              {selectedElement.type === 'text' && (
                <>
                  <div className="space-y-3">
                    <Label>Text Content</Label>
                    <Input
                      value={selectedElement.text || ''}
                      onChange={(e) => onUpdate({ text: e.target.value })}
                      data-testid="input-text-content"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-3">
                      <Label>Font Family</Label>
                      <Select
                        value={selectedElement.fontFamily}
                        onValueChange={(value) => onUpdate({ fontFamily: value })}
                      >
                        <SelectTrigger data-testid="select-font-family">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {FONTS.map((font) => (
                            <SelectItem key={font} value={font}>
                              {font}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-3">
                      <Label>Font Size</Label>
                      <Select
                        value={selectedElement.fontSize?.toString()}
                        onValueChange={(value) => onUpdate({ fontSize: parseInt(value) })}
                      >
                        <SelectTrigger data-testid="select-font-size">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {FONT_SIZES.map((size) => (
                            <SelectItem key={size} value={size.toString()}>
                              {size}px
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label>Text Color</Label>
                    <HexColorPicker
                      color={selectedElement.color || '#000000'}
                      onChange={(color) => onUpdate({ color })}
                    />
                  </div>
                </>
              )}

              {/* Shape Properties */}
              {selectedElement.type === 'shape' && (
                <>
                  <div className="space-y-3">
                    <Label>Fill Color</Label>
                    <HexColorPicker
                      color={selectedElement.fill || '#8B5CF6'}
                      onChange={(color) => onUpdate({ fill: color })}
                    />
                  </div>

                  <div className="space-y-3">
                    <Label>Stroke Color</Label>
                    <HexColorPicker
                      color={selectedElement.stroke || '#7C3AED'}
                      onChange={(color) => onUpdate({ stroke: color })}
                    />
                  </div>

                  <div className="space-y-3">
                    <Label>Stroke Width: {selectedElement.strokeWidth}px</Label>
                    <Slider
                      value={[selectedElement.strokeWidth || 0]}
                      onValueChange={(value) => onUpdate({ strokeWidth: value[0] })}
                      min={0}
                      max={20}
                      step={1}
                      data-testid="slider-stroke-width"
                    />
                  </div>
                </>
              )}

              {/* Image Properties */}
              {selectedElement.type === 'image' && (
                <div className="space-y-3">
                  <Label>Image URL</Label>
                  <Input
                    value={selectedElement.src || ''}
                    onChange={(e) => onUpdate({ src: e.target.value })}
                    placeholder="Enter image URL"
                    data-testid="input-image-url"
                  />
                </div>
              )}
            </TabsContent>

            <TabsContent value="position" className="space-y-6 mt-6">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-3">
                  <Label>X Position</Label>
                  <Input
                    type="number"
                    value={selectedElement.x}
                    onChange={(e) => onUpdate({ x: parseFloat(e.target.value) })}
                    data-testid="input-x-position"
                  />
                </div>
                <div className="space-y-3">
                  <Label>Y Position</Label>
                  <Input
                    type="number"
                    value={selectedElement.y}
                    onChange={(e) => onUpdate({ y: parseFloat(e.target.value) })}
                    data-testid="input-y-position"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-3">
                  <Label>Width</Label>
                  <Input
                    type="number"
                    value={selectedElement.width}
                    onChange={(e) => onUpdate({ width: parseFloat(e.target.value) })}
                    data-testid="input-width"
                  />
                </div>
                <div className="space-y-3">
                  <Label>Height</Label>
                  <Input
                    type="number"
                    value={selectedElement.height}
                    onChange={(e) => onUpdate({ height: parseFloat(e.target.value) })}
                    data-testid="input-height"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <Label>Rotation: {selectedElement.rotation}°</Label>
                <Slider
                  value={[selectedElement.rotation]}
                  onValueChange={(value) => onUpdate({ rotation: value[0] })}
                  min={0}
                  max={360}
                  step={1}
                  data-testid="slider-rotation"
                />
              </div>
            </TabsContent>

            <TabsContent value="effects" className="space-y-6 mt-6">
              <div className="space-y-3">
                <Label>Opacity: {Math.round(selectedElement.opacity * 100)}%</Label>
                <Slider
                  value={[selectedElement.opacity * 100]}
                  onValueChange={(value) => onUpdate({ opacity: value[0] / 100 })}
                  min={0}
                  max={100}
                  step={1}
                  data-testid="slider-opacity"
                />
              </div>

              <div className="space-y-3">
                <Label>Z-Index (Layer)</Label>
                <Input
                  type="number"
                  value={selectedElement.zIndex}
                  onChange={(e) => onUpdate({ zIndex: parseInt(e.target.value) })}
                  data-testid="input-z-index"
                />
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </ScrollArea>
    </div>
  );
}
