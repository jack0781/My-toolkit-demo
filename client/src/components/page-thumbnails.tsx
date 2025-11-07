import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Page } from "@shared/schema";
import { Plus, Copy, Trash2 } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

interface PageThumbnailsProps {
  pages: Page[];
  currentPageIndex: number;
  onPageSelect: (index: number) => void;
  onPageAdd: () => void;
  onPageDuplicate: (index: number) => void;
  onPageDelete: (index: number) => void;
}

export function PageThumbnails({
  pages,
  currentPageIndex,
  onPageSelect,
  onPageAdd,
  onPageDuplicate,
  onPageDelete,
}: PageThumbnailsProps) {
  return (
    <div className="h-32 bg-sidebar border-t border-sidebar-border px-6 py-3">
      <div className="flex items-center gap-3 h-full">
        <ScrollArea className="flex-1" orientation="horizontal">
          <div className="flex gap-3">
            {pages.map((page, index) => (
              <Card
                key={page.id}
                className={`group relative flex-shrink-0 w-20 h-full cursor-pointer hover-elevate ${
                  index === currentPageIndex ? 'ring-2 ring-primary' : ''
                }`}
                onClick={() => onPageSelect(index)}
                data-testid={`page-thumbnail-${index}`}
              >
                <div
                  className="w-full h-full rounded-lg"
                  style={{
                    backgroundColor: page.background?.type === 'color' ? page.background.value : '#FFFFFF',
                  }}
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg">
                  <div className="flex gap-1">
                    <Button
                      size="icon"
                      variant="secondary"
                      className="h-6 w-6"
                      onClick={(e) => {
                        e.stopPropagation();
                        onPageDuplicate(index);
                      }}
                      data-testid={`button-duplicate-page-${index}`}
                    >
                      <Copy className="h-3 w-3" />
                    </Button>
                    {pages.length > 1 && (
                      <Button
                        size="icon"
                        variant="destructive"
                        className="h-6 w-6"
                        onClick={(e) => {
                          e.stopPropagation();
                          onPageDelete(index);
                        }}
                        data-testid={`button-delete-page-${index}`}
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    )}
                  </div>
                </div>
                <div className="absolute bottom-1 left-0 right-0 text-center">
                  <span className="text-xs bg-background/80 px-1 rounded" data-testid={`text-page-number-${index}`}>
                    {index + 1}
                  </span>
                </div>
              </Card>
            ))}
          </div>
        </ScrollArea>

        <Button
          size="icon"
          onClick={onPageAdd}
          className="flex-shrink-0"
          data-testid="button-add-page"
        >
          <Plus className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
