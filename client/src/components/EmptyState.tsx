import { FileText, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";

interface EmptyStateProps {
  onUploadClick: () => void;
}

export function EmptyState({ onUploadClick }: EmptyStateProps) {
  return (
    <div className="flex min-h-[400px] flex-col items-center justify-center text-center">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-muted">
        <FileText className="h-10 w-10 text-muted-foreground" />
      </div>
      <h2 className="mt-6 text-2xl font-semibold">No entries yet</h2>
      <p className="mt-2 max-w-md text-muted-foreground">
        Start building your archive by uploading files or creating text entries.
        Everything will be automatically timestamped and organized for you.
      </p>
      <Button
        onClick={onUploadClick}
        className="mt-6 gap-2"
        data-testid="button-upload-empty"
      >
        <Upload className="h-4 w-4" />
        <span>Upload Your First Entry</span>
      </Button>
    </div>
  );
}
