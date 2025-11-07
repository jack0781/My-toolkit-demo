import { useState, useRef, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ZoomIn, ZoomOut, Maximize2 } from "lucide-react";
import { CanvasElement, Page } from "@shared/schema";

interface CanvasWorkspaceProps {
  currentPage: Page;
  selectedElement: CanvasElement | null;
  onElementSelect: (element: CanvasElement | null) => void;
  onElementUpdate: (elementId: string, updates: Partial<CanvasElement>) => void;
  onElementMove: (elementId: string, x: number, y: number) => void;
}

export function CanvasWorkspace({
  currentPage,
  selectedElement,
  onElementSelect,
  onElementUpdate,
  onElementMove,
}: CanvasWorkspaceProps) {
  const [zoom, setZoom] = useState(100);
  const [isDragging, setIsDragging] = useState(false);
  const [draggedElement, setDraggedElement] = useState<string | null>(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const canvasRef = useRef<HTMLDivElement>(null);

  const handleZoomIn = () => setZoom((prev) => Math.min(prev + 25, 200));
  const handleZoomOut = () => setZoom((prev) => Math.max(prev - 25, 25));
  const handleZoomReset = () => setZoom(100);

  const handleElementMouseDown = (e: React.MouseEvent, element: CanvasElement) => {
    e.stopPropagation();
    onElementSelect(element);
    setIsDragging(true);
    setDraggedElement(element.id);
    setDragOffset({
      x: e.clientX - element.x * (zoom / 100),
      y: e.clientY - element.y * (zoom / 100),
    });
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging && draggedElement) {
        const newX = (e.clientX - dragOffset.x) / (zoom / 100);
        const newY = (e.clientY - dragOffset.y) / (zoom / 100);
        onElementMove(draggedElement, Math.max(0, newX), Math.max(0, newY));
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      setDraggedElement(null);
    };

    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, draggedElement, dragOffset, zoom, onElementMove]);

  const renderElement = (element: CanvasElement) => {
    const isSelected = selectedElement?.id === element.id;
    const style: React.CSSProperties = {
      position: 'absolute',
      left: `${element.x}px`,
      top: `${element.y}px`,
      width: `${element.width}px`,
      height: `${element.height}px`,
      transform: `rotate(${element.rotation}deg)`,
      opacity: element.opacity,
      zIndex: element.zIndex,
      cursor: isDragging && draggedElement === element.id ? 'grabbing' : 'grab',
      border: isSelected ? '2px solid hsl(var(--primary))' : 'none',
    };

    switch (element.type) {
      case 'text':
        return (
          <div
            key={element.id}
            style={{
              ...style,
              fontSize: `${element.fontSize}px`,
              fontFamily: element.fontFamily,
              fontWeight: element.fontWeight,
              textAlign: element.textAlign as any,
              color: element.color,
              display: 'flex',
              alignItems: 'center',
              padding: '8px',
            }}
            onMouseDown={(e) => handleElementMouseDown(e, element)}
            data-testid={`element-${element.id}`}
          >
            {element.text || 'Double click to edit'}
          </div>
        );

      case 'shape':
        const shapeStyle: React.CSSProperties = {
          ...style,
          backgroundColor: element.fill,
          border: `${element.strokeWidth}px solid ${element.stroke}`,
        };

        if (element.shape === 'circle') {
          shapeStyle.borderRadius = '50%';
        } else if (element.shape === 'line') {
          shapeStyle.height = `${element.strokeWidth}px`;
        }

        return (
          <div
            key={element.id}
            style={shapeStyle}
            onMouseDown={(e) => handleElementMouseDown(e, element)}
            data-testid={`element-${element.id}`}
          />
        );

      case 'image':
        return (
          <div
            key={element.id}
            style={style}
            onMouseDown={(e) => handleElementMouseDown(e, element)}
            data-testid={`element-${element.id}`}
          >
            {element.src ? (
              <img
                src={element.src}
                alt="Canvas element"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            ) : (
              <div className="w-full h-full bg-muted flex items-center justify-center text-muted-foreground text-sm">
                No image
              </div>
            )}
          </div>
        );

      default:
        return (
          <div
            key={element.id}
            style={style}
            onMouseDown={(e) => handleElementMouseDown(e, element)}
            data-testid={`element-${element.id}`}
            className="bg-muted"
          />
        );
    }
  };

  const backgroundColor = currentPage.background?.type === 'color'
    ? currentPage.background.value
    : '#FFFFFF';

  return (
    <div className="flex-1 flex flex-col bg-background">
      {/* Zoom Controls */}
      <div className="absolute bottom-6 right-6 z-10 flex gap-2">
        <Card className="flex items-center gap-1 p-2">
          <Button
            size="icon"
            variant="ghost"
            onClick={handleZoomOut}
            data-testid="button-zoom-out"
          >
            <ZoomOut className="h-4 w-4" />
          </Button>
          <span className="text-sm font-medium px-2 min-w-[60px] text-center" data-testid="text-zoom">
            {zoom}%
          </span>
          <Button
            size="icon"
            variant="ghost"
            onClick={handleZoomIn}
            data-testid="button-zoom-in"
          >
            <ZoomIn className="h-4 w-4" />
          </Button>
          <div className="w-px h-6 bg-border mx-1" />
          <Button
            size="icon"
            variant="ghost"
            onClick={handleZoomReset}
            data-testid="button-zoom-reset"
          >
            <Maximize2 className="h-4 w-4" />
          </Button>
        </Card>
      </div>

      {/* Canvas Area */}
      <div className="flex-1 overflow-auto p-12 flex items-center justify-center">
        <div
          ref={canvasRef}
          className="relative shadow-lg"
          style={{
            width: `${595 * (zoom / 100)}px`,
            height: `${842 * (zoom / 100)}px`,
            backgroundColor,
            transform: `scale(${zoom / 100})`,
            transformOrigin: 'center center',
          }}
          onClick={() => onElementSelect(null)}
          data-testid="canvas-artboard"
        >
          {currentPage.elements.map(renderElement)}
        </div>
      </div>
    </div>
  );
}
