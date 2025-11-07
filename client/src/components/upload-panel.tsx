import { useState, useCallback } from "react";
import { SidebarPanel } from "./sidebar-panel";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Upload, X, Image as ImageIcon } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface UploadPanelProps {
  onImageSelect: (url: string) => void;
}

export function UploadPanel({ onImageSelect }: UploadPanelProps) {
  const [uploadedImages, setUploadedImages] = useState<Array<{ id: string; url: string; name: string }>>([]);
  const { toast } = useToast();

  const handleFileUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    Array.from(files).forEach((file) => {
      if (!file.type.startsWith('image/')) {
        toast({
          title: "Invalid file type",
          description: "Please upload image files only.",
          variant: "destructive",
        });
        return;
      }

      const reader = new FileReader();
      reader.onload = (event) => {
        const url = event.target?.result as string;
        setUploadedImages((prev) => [
          ...prev,
          { id: Math.random().toString(), url, name: file.name },
        ]);
      };
      reader.readAsDataURL(file);
    });
  }, [toast]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    const files = e.dataTransfer.files;
    const input = document.createElement('input');
    input.type = 'file';
    input.multiple = true;
    const event = { target: { files } } as any;
    handleFileUpload(event);
  }, [handleFileUpload]);

  const removeImage = (id: string) => {
    setUploadedImages((prev) => prev.filter((img) => img.id !== id));
  };

  return (
    <SidebarPanel title="Upload">
      <div className="space-y-6">
        <div
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          className="border-2 border-dashed border-border rounded-lg p-8 text-center hover-elevate cursor-pointer transition-colors"
        >
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleFileUpload}
            className="hidden"
            id="file-upload"
            data-testid="input-file-upload"
          />
          <label htmlFor="file-upload" className="cursor-pointer flex flex-col items-center gap-3">
            <Upload className="h-10 w-10 text-muted-foreground" />
            <div>
              <p className="text-sm font-medium">Drop images here</p>
              <p className="text-xs text-muted-foreground mt-1">or click to browse</p>
            </div>
          </label>
        </div>

        {uploadedImages.length > 0 && (
          <div>
            <h3 className="text-sm font-medium mb-3 text-muted-foreground">Your Uploads</h3>
            <div className="grid grid-cols-2 gap-3">
              {uploadedImages.map((image) => (
                <Card key={image.id} className="group relative overflow-hidden hover-elevate cursor-pointer">
                  <div
                    onClick={() => onImageSelect(image.url)}
                    className="aspect-square"
                    data-testid={`img-uploaded-${image.id}`}
                  >
                    <img
                      src={image.url}
                      alt={image.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <Button
                    size="icon"
                    variant="destructive"
                    className="absolute top-2 right-2 h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={(e) => {
                      e.stopPropagation();
                      removeImage(image.id);
                    }}
                    data-testid={`button-remove-${image.id}`}
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </Card>
              ))}
            </div>
          </div>
        )}

        {uploadedImages.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            <ImageIcon className="h-12 w-12 mx-auto mb-3 opacity-50" />
            <p className="text-sm">No uploads yet</p>
          </div>
        )}
      </div>
    </SidebarPanel>
  );
}
