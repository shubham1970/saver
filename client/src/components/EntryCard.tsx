import { FileText, File, Image as ImageIcon, Video, Music, Archive, Download, Eye } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";

interface EntryCardProps {
  id: string;
  type: "text" | "file";
  title: string;
  content?: string;
  fileName?: string;
  fileSize?: number;
  fileType?: string;
  createdAt: Date;
  onView: (id: string) => void;
  onDownload?: (id: string) => void;
}

export function EntryCard({
  id,
  type,
  title,
  content,
  fileName,
  fileSize,
  fileType,
  createdAt,
  onView,
  onDownload,
}: EntryCardProps) {
  const getFileIcon = () => {
    if (type === "text") return FileText;
    if (!fileType) return File;
    
    if (fileType.startsWith("image/")) return ImageIcon;
    if (fileType.startsWith("video/")) return Video;
    if (fileType.startsWith("audio/")) return Music;
    if (fileType.includes("zip") || fileType.includes("archive")) return Archive;
    
    return File;
  };

  const Icon = getFileIcon();

  const formatFileSize = (bytes?: number) => {
    if (!bytes) return "";
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const getFileTypeLabel = () => {
    if (type === "text") return "TEXT";
    if (!fileType) return "FILE";
    
    const ext = fileType.split("/")[1]?.toUpperCase();
    return ext || "FILE";
  };

  return (
    <Card className="group hover-elevate transition-all duration-200" data-testid={`card-entry-${id}`}>
      <CardHeader className="flex flex-row items-start justify-between gap-2 space-y-0 pb-3">
        <div className="flex items-start gap-3 flex-1 min-w-0">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-muted">
            <Icon className="h-5 w-5 text-muted-foreground" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold leading-tight truncate" data-testid={`text-title-${id}`}>
              {title}
            </h3>
            {fileName && (
              <p className="mt-1 text-sm text-muted-foreground truncate">{fileName}</p>
            )}
          </div>
        </div>
        <Badge variant="secondary" className="shrink-0 text-xs">
          {getFileTypeLabel()}
        </Badge>
      </CardHeader>

      <CardContent className="pb-3">
        {content && (
          <div className="relative">
            <p className="text-sm text-muted-foreground line-clamp-3">
              {content}
            </p>
            <div className="absolute bottom-0 left-0 right-0 h-6 bg-gradient-to-t from-card to-transparent" />
          </div>
        )}
        {fileSize && (
          <p className="text-sm text-muted-foreground">
            Size: {formatFileSize(fileSize)}
          </p>
        )}
      </CardContent>

      <CardFooter className="flex items-center justify-between border-t pt-4">
        <time className="font-mono text-sm font-medium" data-testid={`text-timestamp-${id}`}>
          {format(createdAt, "MMM d, yyyy · HH:mm:ss")}
        </time>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onView(id)}
            data-testid={`button-view-${id}`}
          >
            <Eye className="h-4 w-4" />
          </Button>
          {type === "file" && onDownload && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onDownload(id)}
              data-testid={`button-download-${id}`}
            >
              <Download className="h-4 w-4" />
            </Button>
          )}
        </div>
      </CardFooter>
    </Card>
  );
}
