import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, Copy, Trash2, FileText, File, Image as ImageIcon, Video, Music, Archive } from "lucide-react";
import { format } from "date-fns";

interface EntryViewModalProps {
  open: boolean;
  onClose: () => void;
  entry: {
    id: string;
    type: "text" | "file";
    title: string;
    content?: string;
    fileName?: string;
    fileSize?: number;
    fileType?: string;
    createdAt: Date;
  } | null;
  onDownload?: (id: string) => void;
  onDelete?: (id: string) => void;
}

export function EntryViewModal({ open, onClose, entry, onDownload, onDelete }: EntryViewModalProps) {
  if (!entry) return null;

  const getFileIcon = () => {
    if (entry.type === "text") return FileText;
    if (!entry.fileType) return File;
    
    if (entry.fileType.startsWith("image/")) return ImageIcon;
    if (entry.fileType.startsWith("video/")) return Video;
    if (entry.fileType.startsWith("audio/")) return Music;
    if (entry.fileType.includes("zip") || entry.fileType.includes("archive")) return Archive;
    
    return File;
  };

  const Icon = getFileIcon();

  const formatFileSize = (bytes?: number) => {
    if (!bytes) return "";
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const handleCopy = () => {
    if (entry.content) {
      navigator.clipboard.writeText(entry.content);
      console.log('Content copied to clipboard');
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-3xl">
        <DialogHeader>
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3 flex-1 min-w-0">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-muted">
                <Icon className="h-6 w-6 text-muted-foreground" />
              </div>
              <div className="flex-1 min-w-0">
                <DialogTitle className="text-xl">{entry.title}</DialogTitle>
                <div className="mt-2 flex items-center gap-2 flex-wrap">
                  <Badge variant="secondary">
                    {entry.type === "text" ? "TEXT" : entry.fileType?.split("/")[1]?.toUpperCase() || "FILE"}
                  </Badge>
                  <time className="font-mono text-sm text-muted-foreground">
                    {format(entry.createdAt, "MMMM d, yyyy 'at' h:mm:ss a")}
                  </time>
                </div>
              </div>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {entry.fileName && (
            <div>
              <h3 className="mb-2 text-sm font-medium text-muted-foreground">File Name</h3>
              <p className="font-mono text-sm">{entry.fileName}</p>
            </div>
          )}

          {entry.fileSize && (
            <div>
              <h3 className="mb-2 text-sm font-medium text-muted-foreground">File Size</h3>
              <p className="text-sm">{formatFileSize(entry.fileSize)}</p>
            </div>
          )}

          {entry.content && (
            <div>
              <h3 className="mb-2 text-sm font-medium text-muted-foreground">Content</h3>
              <div className="rounded-lg border bg-muted/30 p-4">
                <p className="whitespace-pre-wrap text-sm">{entry.content}</p>
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t pt-4">
          <div className="flex items-center gap-2">
            {entry.type === "text" && (
              <Button
                variant="outline"
                size="sm"
                onClick={handleCopy}
                data-testid="button-copy"
                className="gap-2"
              >
                <Copy className="h-4 w-4" />
                <span>Copy</span>
              </Button>
            )}
            {entry.type === "file" && onDownload && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => onDownload(entry.id)}
                data-testid="button-download-entry"
                className="gap-2"
              >
                <Download className="h-4 w-4" />
                <span>Download</span>
              </Button>
            )}
          </div>
          
          {onDelete && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                onDelete(entry.id);
                onClose();
              }}
              data-testid="button-delete"
              className="gap-2 text-destructive hover:bg-destructive hover:text-destructive-foreground"
            >
              <Trash2 className="h-4 w-4" />
              <span>Delete</span>
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
