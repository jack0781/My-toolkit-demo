import { useState } from "react";
import { TemplatesPanel } from "@/components/templates-panel";
import { ElementsPanel } from "@/components/elements-panel";
import { TextPanel } from "@/components/text-panel";
import { UploadPanel } from "@/components/upload-panel";
import { BackgroundPanel } from "@/components/background-panel";
import { AIToolsPanel } from "@/components/ai-tools-panel";
import { CanvasWorkspace } from "@/components/canvas-workspace";
import { PropertiesPanel } from "@/components/properties-panel";
import { TopToolbar } from "@/components/top-toolbar";
import { PageThumbnails } from "@/components/page-thumbnails";
import { AIGeneratorModal } from "@/components/ai-generator-modal";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Template, CanvasElement, Page } from "@shared/schema";
import { createNewElement, createNewPage, duplicateElement } from "@/lib/canvas-utils";
import { useToast } from "@/hooks/use-toast";
import { nanoid } from "nanoid";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import {
  LayoutTemplate,
  Shapes,
  Type,
  Upload,
  Palette,
  Sparkles,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";

export default function Editor() {
  const [leftPanel, setLeftPanel] = useState<'templates' | 'elements' | 'text' | 'upload' | 'background' | 'ai'>('templates');
  const [showLeftPanel, setShowLeftPanel] = useState(true);
  const [projectName, setProjectName] = useState('Untitled Project');
  const [pages, setPages] = useState<Page[]>([createNewPage()]);
  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  const [selectedElement, setSelectedElement] = useState<CanvasElement | null>(null);
  const [aiModalOpen, setAiModalOpen] = useState(false);
  const [aiType, setAiType] = useState<'cv' | 'biodata'>('cv');
  const { toast } = useToast();

  const currentPage = pages[currentPageIndex];

  const updateCurrentPage = (updates: Partial<Page>) => {
    setPages((prev) => {
      const newPages = [...prev];
      newPages[currentPageIndex] = { ...newPages[currentPageIndex], ...updates };
      return newPages;
    });
  };

  const handleUseTemplate = (template: Template) => {
    setPages(template.pages.map(page => ({
      ...page,
      id: nanoid(),
      elements: page.elements.map(el => ({ ...el, id: nanoid() }))
    })));
    setCurrentPageIndex(0);
    setProjectName(template.name);
    toast({
      title: "Template loaded",
      description: `${template.name} has been loaded successfully.`,
    });
  };

  const handleAddElement = (type: CanvasElement['type'], data?: Partial<CanvasElement>) => {
    const newElement = { ...createNewElement(type), ...data };
    updateCurrentPage({
      elements: [...currentPage.elements, newElement],
    });
    setSelectedElement(newElement);
    toast({
      title: "Element added",
      description: `${type} element has been added to the canvas.`,
    });
  };

  const handleAddText = (data: Partial<CanvasElement>) => {
    const newElement = { ...createNewElement('text'), ...data };
    updateCurrentPage({
      elements: [...currentPage.elements, newElement],
    });
    setSelectedElement(newElement);
  };

  const handleImageSelect = (url: string) => {
    if (selectedElement && selectedElement.type === 'image') {
      handleElementUpdate(selectedElement.id, { src: url });
    } else {
      handleAddElement('image', { src: url });
    }
  };

  const handleBackgroundChange = (background: { type: 'color' | 'image'; value: string }) => {
    updateCurrentPage({ background });
    toast({
      title: "Background updated",
      description: "Page background has been changed.",
    });
  };

  const handleElementUpdate = (elementId: string, updates: Partial<CanvasElement>) => {
    updateCurrentPage({
      elements: currentPage.elements.map((el) =>
        el.id === elementId ? { ...el, ...updates } : el
      ),
    });
  };

  const handleElementMove = (elementId: string, x: number, y: number) => {
    handleElementUpdate(elementId, { x, y });
  };

  const handleDuplicate = () => {
    if (selectedElement) {
      const duplicated = duplicateElement(selectedElement);
      updateCurrentPage({
        elements: [...currentPage.elements, duplicated],
      });
      setSelectedElement(duplicated);
      toast({
        title: "Element duplicated",
        description: "A copy has been created.",
      });
    }
  };

  const handleDelete = () => {
    if (selectedElement) {
      updateCurrentPage({
        elements: currentPage.elements.filter((el) => el.id !== selectedElement.id),
      });
      setSelectedElement(null);
      toast({
        title: "Element deleted",
        description: "The element has been removed.",
      });
    }
  };

  const handlePageAdd = () => {
    const newPage = createNewPage();
    setPages([...pages, newPage]);
    setCurrentPageIndex(pages.length);
    toast({
      title: "Page added",
      description: "A new page has been added to your project.",
    });
  };

  const handlePageDuplicate = (index: number) => {
    const duplicatedPage = {
      ...pages[index],
      id: nanoid(),
      elements: pages[index].elements.map(el => ({ ...el, id: nanoid() }))
    };
    setPages([...pages.slice(0, index + 1), duplicatedPage, ...pages.slice(index + 1)]);
    toast({
      title: "Page duplicated",
      description: "The page has been duplicated.",
    });
  };

  const handlePageDelete = (index: number) => {
    if (pages.length > 1) {
      setPages(pages.filter((_, i) => i !== index));
      if (currentPageIndex >= pages.length - 1) {
        setCurrentPageIndex(Math.max(0, currentPageIndex - 1));
      }
      toast({
        title: "Page deleted",
        description: "The page has been removed.",
      });
    }
  };

  const handleOpenAIGenerator = (type: 'cv' | 'biodata') => {
    setAiType(type);
    setAiModalOpen(true);
  };

  const handleAIGenerate = (data: any) => {
    // Create a new page with AI-generated content
    const newPage = createNewPage();
    const textElement = createNewElement('text', 100, 100);
    textElement.text = `${data.fullName}\n${data.email}\n${data.phone}`;
    textElement.fontSize = 18;
    newPage.elements = [textElement];
    
    setPages([...pages, newPage]);
    setCurrentPageIndex(pages.length);
    toast({
      title: "AI content generated",
      description: "Your content has been added to a new page.",
    });
  };

  const handleExport = async (format: 'pdf' | 'png' | 'jpg') => {
    toast({
      title: "Exporting...",
      description: `Preparing your ${format.toUpperCase()} file...`,
    });

    try {
      if (format === 'pdf') {
        const pdf = new jsPDF({
          orientation: 'portrait',
          unit: 'px',
          format: [595, 842],
        });

        for (let i = 0; i < pages.length; i++) {
          if (i > 0) pdf.addPage();
          
          const canvas = document.querySelector(`[data-testid="canvas-artboard"]`) as HTMLElement;
          if (canvas) {
            const canvasImage = await html2canvas(canvas);
            const imgData = canvasImage.toDataURL('image/png');
            pdf.addImage(imgData, 'PNG', 0, 0, 595, 842);
          }
        }

        pdf.save(`${projectName}.pdf`);
        toast({
          title: "Export successful",
          description: `Your PDF has been downloaded.`,
        });
      } else {
        const canvas = document.querySelector(`[data-testid="canvas-artboard"]`) as HTMLElement;
        if (canvas) {
          const canvasImage = await html2canvas(canvas);
          const link = document.createElement('a');
          link.download = `${projectName}.${format}`;
          link.href = canvasImage.toDataURL(`image/${format}`);
          link.click();
          toast({
            title: "Export successful",
            description: `Your ${format.toUpperCase()} has been downloaded.`,
          });
        }
      }
    } catch (error) {
      toast({
        title: "Export failed",
        description: "Please try again.",
        variant: "destructive",
      });
    }
  };

  const renderLeftPanel = () => {
    switch (leftPanel) {
      case 'templates':
        return <TemplatesPanel onUseTemplate={handleUseTemplate} />;
      case 'elements':
        return <ElementsPanel onAddElement={handleAddElement} />;
      case 'text':
        return <TextPanel onAddText={handleAddText} />;
      case 'upload':
        return <UploadPanel onImageSelect={handleImageSelect} />;
      case 'background':
        return (
          <BackgroundPanel
            currentBackground={currentPage.background}
            onBackgroundChange={handleBackgroundChange}
          />
        );
      case 'ai':
        return <AIToolsPanel onOpenAIGenerator={handleOpenAIGenerator} />;
      default:
        return <TemplatesPanel onUseTemplate={handleUseTemplate} />;
    }
  };

  return (
    <div className="h-screen flex flex-col bg-background">
      <TopToolbar
        projectName={projectName}
        currentPage={currentPageIndex}
        totalPages={pages.length}
        onDuplicate={handleDuplicate}
        onDelete={handleDelete}
        onPreviousPage={() => setCurrentPageIndex(Math.max(0, currentPageIndex - 1))}
        onNextPage={() => setCurrentPageIndex(Math.min(pages.length - 1, currentPageIndex + 1))}
        onExport={handleExport}
      />

      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar Toggle */}
        <div className="flex">
          <div className="w-16 bg-sidebar border-r border-sidebar-border flex flex-col items-center py-4 gap-2">
            <Button
              size="icon"
              variant="ghost"
              onClick={() => setShowLeftPanel(!showLeftPanel)}
              data-testid="button-toggle-sidebar"
            >
              {showLeftPanel ? <PanelLeftClose className="h-5 w-5" /> : <PanelLeftOpen className="h-5 w-5" />}
            </Button>
            <div className="h-px w-8 bg-sidebar-border my-2" />
            <Tabs value={leftPanel} onValueChange={(v) => setLeftPanel(v as any)} orientation="vertical">
              <TabsList className="flex flex-col gap-2 bg-transparent">
                <TabsTrigger value="templates" className="data-[state=active]:bg-sidebar-accent" data-testid="tab-templates">
                  <LayoutTemplate className="h-5 w-5" />
                </TabsTrigger>
                <TabsTrigger value="elements" className="data-[state=active]:bg-sidebar-accent" data-testid="tab-elements">
                  <Shapes className="h-5 w-5" />
                </TabsTrigger>
                <TabsTrigger value="text" className="data-[state=active]:bg-sidebar-accent" data-testid="tab-text">
                  <Type className="h-5 w-5" />
                </TabsTrigger>
                <TabsTrigger value="upload" className="data-[state=active]:bg-sidebar-accent" data-testid="tab-upload">
                  <Upload className="h-5 w-5" />
                </TabsTrigger>
                <TabsTrigger value="background" className="data-[state=active]:bg-sidebar-accent" data-testid="tab-background">
                  <Palette className="h-5 w-5" />
                </TabsTrigger>
                <TabsTrigger value="ai" className="data-[state=active]:bg-sidebar-accent" data-testid="tab-ai">
                  <Sparkles className="h-5 w-5" />
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          {/* Left Panel Content */}
          {showLeftPanel && <div className="w-80">{renderLeftPanel()}</div>}
        </div>

        {/* Canvas */}
        <CanvasWorkspace
          currentPage={currentPage}
          selectedElement={selectedElement}
          onElementSelect={setSelectedElement}
          onElementUpdate={handleElementUpdate}
          onElementMove={handleElementMove}
        />

        {/* Right Panel */}
        <PropertiesPanel
          selectedElement={selectedElement}
          onUpdate={(updates) => selectedElement && handleElementUpdate(selectedElement.id, updates)}
        />
      </div>

      {/* Page Thumbnails */}
      <PageThumbnails
        pages={pages}
        currentPageIndex={currentPageIndex}
        onPageSelect={setCurrentPageIndex}
        onPageAdd={handlePageAdd}
        onPageDuplicate={handlePageDuplicate}
        onPageDelete={handlePageDelete}
      />

      {/* AI Generator Modal */}
      <AIGeneratorModal
        open={aiModalOpen}
        type={aiType}
        onClose={() => setAiModalOpen(false)}
        onGenerate={handleAIGenerate}
      />
    </div>
  );
}
