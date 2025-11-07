import { useState, useCallback } from "react";
import { SidebarPanel } from "./sidebar-panel";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Upload, X, Image as ImageIcon, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, apiRequestFormData, queryClient } from "@/lib/queryClient";
import { Asset } from "@shared/schema";

interface UploadPanelProps {
  onImageSelect: (url: string) => void;
}

export function UploadPanel({ onImageSelect }: UploadPanelProps) {
  const [isUploading, setIsUploading] = useState(false);
  const { toast } = useToast();

  const { data: assets = [] } = useQuery<Asset[]>({
    queryKey: ['/api/assets'],
  });

  // File upload mutation using apiRequestFormData for multipart/form-data
  // This maintains consistency with the stack contract while properly handling file uploads
  const uploadMutation = useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append('file', file);
      
      const response = await apiRequestFormData('POST', '/api/assets/upload', formData);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/assets'] });
      toast({
        title: "Upload successful",
        description: "Your image has been uploaded.",
      });
      setIsUploading(false);
    },
    onError: () => {
      toast({
        title: "Upload failed",
        description: "Please try again.",
        variant: "destructive",
      });
      setIsUploading(false);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest('DELETE', `/api/assets/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/assets'] });
      toast({
        title: "Image deleted",
        description: "The image has been removed.",
      });
    },
  });

  const handleFileUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    setIsUploading(true);
    
    Array.from(files).forEach((file) => {
      if (!file.type.startsWith('image/')) {
        toast({
          title: "Invalid file type",
          description: "Please upload image files only.",
          variant: "destructive",
        });
        setIsUploading(false);
        return;
      }

      uploadMutation.mutate(file);
    });
  }, [toast, uploadMutation]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    const files = e.dataTransfer.files;
    const event = { target: { files } } as any;
    handleFileUpload(event);
  }, [handleFileUpload]);

  return (
    <SidebarPanel title="Upload">
      <div className="space-y-6">
        <div
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          className="border-2 border-dashed border-border rounded-lg p-8 text-center hover-elevate cursor-pointer transition-colors"
          data-testid="dropzone-upload"
        >
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleFileUpload}
            className="hidden"
            id="file-upload"
            data-testid="input-file-upload"
            disabled={isUploading}
          />
          <label htmlFor="file-upload" className="cursor-pointer flex flex-col items-center gap-3" data-testid="label-upload-trigger">
            {isUploading ? (
              <Loader2 className="h-10 w-10 text-primary animate-spin" />
            ) : (
              <Upload className="h-10 w-10 text-muted-foreground" />
            )}
            <div>
              <p className="text-sm font-medium">
                {isUploading ? 'Uploading...' : 'Drop images here'}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                {isUploading ? 'Please wait' : 'or click to browse'}
              </p>
            </div>
          </label>
        </div>

        {assets.length > 0 && (
          <div>
            <h3 className="text-sm font-medium mb-3 text-muted-foreground">Your Uploads</h3>
            <div className="grid grid-cols-2 gap-3">
              {assets.map((asset) => (
                <Card key={asset.id} className="group relative overflow-hidden hover-elevate cursor-pointer">
                  <div
                    onClick={() => onImageSelect(asset.url)}
                    className="aspect-square"
                    data-testid={`img-uploaded-${asset.id}`}
                  >
                    <img
                      src={asset.url}
                      alt={asset.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <Button
                    size="icon"
                    variant="destructive"
                    className="absolute top-2 right-2 h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteMutation.mutate(asset.id);
                    }}
                    disabled={deleteMutation.isPending}
                    data-testid={`button-remove-${asset.id}`}
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </Card>
              ))}
            </div>
          </div>
        )}

        {assets.length === 0 && !isUploading && (
          <div className="text-center py-8 text-muted-foreground">
            <ImageIcon className="h-12 w-12 mx-auto mb-3 opacity-50" />
            <p className="text-sm">No uploads yet</p>
          </div>
        )}
      </div>
    </SidebarPanel>
  );
}
