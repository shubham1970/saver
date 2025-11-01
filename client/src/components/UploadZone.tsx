import { Upload, FileText } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState } from "react";

interface UploadZoneProps {
  onFileUpload: (files: FileList) => void;
  onTextEntryClick: () => void;
}

export function UploadZone({ onFileUpload, onTextEntryClick }: UploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files.length > 0) {
      onFileUpload(e.dataTransfer.files);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onFileUpload(e.target.files);
    }
  };

  return (
    <Card
      className={`border-2 border-dashed transition-colors ${
        isDragging ? "border-primary bg-primary/5" : "border-border"
      }`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <label
        htmlFor="file-upload"
        className="flex min-h-[200px] cursor-pointer flex-col items-center justify-center gap-4 p-8"
      >
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
          <Upload className="h-8 w-8 text-muted-foreground" />
        </div>
        <div className="text-center">
          <p className="text-base font-medium">Drop files here or click to browse</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Upload any file type - images, documents, videos, and more
          </p>
        </div>
        <input
          id="file-upload"
          type="file"
          multiple
          className="hidden"
          onChange={handleFileInput}
          data-testid="input-file-upload"
        />
      </label>
      
      <div className="border-t px-8 py-4">
        <Button
          variant="outline"
          onClick={(e) => {
            e.preventDefault();
            onTextEntryClick();
          }}
          data-testid="button-add-text"
          className="w-full gap-2"
        >
          <FileText className="h-4 w-4" />
          <span>Add text entry instead</span>
        </Button>
      </div>
    </Card>
  );
}
