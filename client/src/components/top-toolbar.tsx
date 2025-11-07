import { Button } from "@/components/ui/button";
import { ThemeToggle } from "./theme-toggle";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Download, Undo, Redo, Copy, Trash2, ChevronLeft, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface TopToolbarProps {
  projectName: string;
  currentPage: number;
  totalPages: number;
  onUndo?: () => void;
  onRedo?: () => void;
  onDuplicate?: () => void;
  onDelete?: () => void;
  onPreviousPage: () => void;
  onNextPage: () => void;
  onExport: (format: 'pdf' | 'png' | 'jpg') => void;
  canUndo?: boolean;
  canRedo?: boolean;
}

export function TopToolbar({
  projectName,
  currentPage,
  totalPages,
  onUndo,
  onRedo,
  onDuplicate,
  onDelete,
  onPreviousPage,
  onNextPage,
  onExport,
  canUndo = false,
  canRedo = false,
}: TopToolbarProps) {
  return (
    <div className="h-16 bg-sidebar border-b border-sidebar-border px-6 flex items-center justify-between">
      {/* Left Section */}
      <div className="flex items-center gap-4">
        <h1 className="text-lg font-semibold text-sidebar-foreground" data-testid="text-project-name">
          {projectName}
        </h1>
        <Badge variant="secondary" data-testid="badge-page-count">
          {totalPages} {totalPages === 1 ? 'page' : 'pages'}
        </Badge>
      </div>

      {/* Center Section - Page Navigation */}
      <div className="flex items-center gap-2">
        <Button
          size="icon"
          variant="ghost"
          onClick={onPreviousPage}
          disabled={currentPage === 0}
          data-testid="button-previous-page"
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <span className="text-sm text-muted-foreground min-w-[100px] text-center" data-testid="text-page-indicator">
          Page {currentPage + 1} of {totalPages}
        </span>
        <Button
          size="icon"
          variant="ghost"
          onClick={onNextPage}
          disabled={currentPage >= totalPages - 1}
          data-testid="button-next-page"
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-2">
        {/* History Controls */}
        <div className="flex items-center gap-1 mr-2">
          <Button
            size="icon"
            variant="ghost"
            onClick={onUndo}
            disabled={!canUndo}
            data-testid="button-undo"
          >
            <Undo className="h-4 w-4" />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            onClick={onRedo}
            disabled={!canRedo}
            data-testid="button-redo"
          >
            <Redo className="h-4 w-4" />
          </Button>
        </div>

        {/* Element Actions */}
        <div className="flex items-center gap-1 mr-2 pl-2 border-l border-sidebar-border">
          <Button
            size="icon"
            variant="ghost"
            onClick={onDuplicate}
            data-testid="button-duplicate"
          >
            <Copy className="h-4 w-4" />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            onClick={onDelete}
            data-testid="button-delete"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>

        {/* Export */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button data-testid="button-export">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => onExport('pdf')} data-testid="menu-export-pdf">
              Export as PDF
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onExport('png')} data-testid="menu-export-png">
              Export as PNG
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onExport('jpg')} data-testid="menu-export-jpg">
              Export as JPG
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <ThemeToggle />
      </div>
    </div>
  );
}
