import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { UploadZone } from "@/components/UploadZone";
import { TimelineView } from "@/components/TimelineView";
import { GridView } from "@/components/GridView";
import { TextEditorModal } from "@/components/TextEditorModal";
import { EntryViewModal } from "@/components/EntryViewModal";
import { EmptyState } from "@/components/EmptyState";
import { useToast } from "@/hooks/use-toast";
import type { Entry } from "@shared/schema";

interface ClientEntry {
  id: string;
  type: "text" | "file";
  title: string;
  content?: string;
  fileName?: string;
  fileSize?: number;
  fileType?: string;
  createdAt: Date;
}

export default function Home() {
  const [currentView, setCurrentView] = useState<"timeline" | "grid" | "calendar">("timeline");
  const [showHero, setShowHero] = useState(true);
  const [showTextEditor, setShowTextEditor] = useState(false);
  const [selectedEntry, setSelectedEntry] = useState<ClientEntry | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const { toast } = useToast();

  const { data: entries = [], isLoading } = useQuery<Entry[]>({
    queryKey: ["/api/entries"],
  });

  const createTextMutation = useMutation({
    mutationFn: async (data: { title: string; content: string }) => {
      return apiRequest("POST", "/api/entries/text", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/entries"] });
      toast({
        title: "Success",
        description: "Text entry created successfully",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to create text entry",
        variant: "destructive",
      });
    },
  });

  const uploadFileMutation = useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append("file", file);

      return fetch("/api/entries/file", {
        method: "POST",
        body: formData,
      }).then((res) => {
        if (!res.ok) throw new Error("Upload failed");
        return res.json();
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/entries"] });
      toast({
        title: "Success",
        description: "File uploaded successfully",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to upload file",
        variant: "destructive",
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      return apiRequest("DELETE", `/api/entries/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/entries"] });
      toast({
        title: "Success",
        description: "Entry deleted successfully",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete entry",
        variant: "destructive",
      });
    },
  });

  const handleGetStarted = () => {
    setShowHero(false);
  };

  const handleUploadClick = () => {
    setShowHero(false);
    setShowTextEditor(true);
  };

  const handleFileUpload = async (files: FileList) => {
    for (let i = 0; i < files.length; i++) {
      await uploadFileMutation.mutateAsync(files[i]);
    }
  };

  const handleTextSave = async (title: string, content: string) => {
    await createTextMutation.mutateAsync({ title, content });
  };

  const handleViewEntry = (id: string) => {
    const entry = entries.find((e) => e.id === id);
    if (entry) {
      setSelectedEntry({
        id: entry.id,
        type: entry.type as "text" | "file",
        title: entry.title,
        content: entry.content || undefined,
        fileName: entry.fileName || undefined,
        fileSize: entry.fileSize || undefined,
        fileType: entry.fileType || undefined,
        createdAt: new Date(entry.createdAt),
      });
    }
  };

  const handleDownload = (id: string) => {
    window.open(`/api/files/${id}`, "_blank");
  };

  const handleDelete = async (id: string) => {
    await deleteMutation.mutateAsync(id);
  };

  const processedEntries: ClientEntry[] = entries.map(entry => ({
    id: entry.id,
    type: entry.type as "text" | "file",
    title: entry.title,
    content: entry.content || undefined,
    fileName: entry.fileName || undefined,
    fileSize: entry.fileSize || undefined,
    fileType: entry.fileType || undefined,
    createdAt: new Date(entry.createdAt),
  }));

  const filteredEntries = searchQuery
    ? processedEntries.filter(
        (entry) =>
          entry.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          entry.content?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          entry.fileName?.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : processedEntries;

  const hasAnyEntries = entries.length > 0;

  return (
    <div className="min-h-screen bg-background">
      <Header
        currentView={currentView}
        onViewChange={setCurrentView}
        onUploadClick={handleUploadClick}
        onSearchChange={setSearchQuery}
      />

      {showHero && !hasAnyEntries && <HeroSection onGetStarted={handleGetStarted} />}

      <main className="container mx-auto px-6 py-8">
        {(!showHero || hasAnyEntries) && (
          <>
            <div className="mb-8">
              <UploadZone
                onFileUpload={handleFileUpload}
                onTextEntryClick={() => setShowTextEditor(true)}
              />
            </div>

            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <p className="text-muted-foreground">Loading entries...</p>
              </div>
            ) : filteredEntries.length === 0 ? (
              <EmptyState onUploadClick={handleUploadClick} />
            ) : (
              <>
                {currentView === "timeline" && (
                  <TimelineView
                    entries={filteredEntries}
                    onView={handleViewEntry}
                    onDownload={handleDownload}
                  />
                )}
                {currentView === "grid" && (
                  <GridView
                    entries={filteredEntries}
                    onView={handleViewEntry}
                    onDownload={handleDownload}
                  />
                )}
              </>
            )}
          </>
        )}
      </main>

      <TextEditorModal
        open={showTextEditor}
        onClose={() => setShowTextEditor(false)}
        onSave={handleTextSave}
      />

      <EntryViewModal
        open={!!selectedEntry}
        onClose={() => setSelectedEntry(null)}
        entry={selectedEntry}
        onDownload={handleDownload}
        onDelete={handleDelete}
      />
    </div>
  );
}
