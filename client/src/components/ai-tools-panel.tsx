import { SidebarPanel } from "./sidebar-panel";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Sparkles, FileText, User } from "lucide-react";

interface AIToolsPanelProps {
  onOpenAIGenerator: (type: 'cv' | 'biodata') => void;
}

export function AIToolsPanel({ onOpenAIGenerator }: AIToolsPanelProps) {
  return (
    <SidebarPanel title="AI Tools">
      <div className="space-y-4">
        <p className="text-sm text-muted-foreground">
          Generate professional content using AI
        </p>

        <Card className="p-6 space-y-4 hover-elevate">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <FileText className="h-6 w-6 text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="font-medium mb-1">AI CV Generator</h3>
              <p className="text-sm text-muted-foreground mb-3">
                Create a professional resume with AI-powered content suggestions
              </p>
              <Button
                onClick={() => onOpenAIGenerator('cv')}
                className="w-full"
                data-testid="button-generate-cv"
              >
                <Sparkles className="h-4 w-4 mr-2" />
                Generate CV
              </Button>
            </div>
          </div>
        </Card>

        <Card className="p-6 space-y-4 hover-elevate">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <User className="h-6 w-6 text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="font-medium mb-1">AI Biodata Generator</h3>
              <p className="text-sm text-muted-foreground mb-3">
                Generate a personalized biodata with structured information
              </p>
              <Button
                onClick={() => onOpenAIGenerator('biodata')}
                className="w-full"
                data-testid="button-generate-biodata"
              >
                <Sparkles className="h-4 w-4 mr-2" />
                Generate Biodata
              </Button>
            </div>
          </div>
        </Card>

        <div className="pt-4 border-t border-border">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Sparkles className="h-3 w-3" />
            <span>Powered by AI</span>
          </div>
        </div>
      </div>
    </SidebarPanel>
  );
}
