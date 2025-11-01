import { EntryCard } from "./EntryCard";

interface Entry {
  id: string;
  type: "text" | "file";
  title: string;
  content?: string;
  fileName?: string;
  fileSize?: number;
  fileType?: string;
  createdAt: Date;
}

interface GridViewProps {
  entries: Entry[];
  onView: (id: string) => void;
  onDownload?: (id: string) => void;
}

export function GridView({ entries, onView, onDownload }: GridViewProps) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {entries
        .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
        .map((entry) => (
          <EntryCard
            key={entry.id}
            {...entry}
            onView={onView}
            onDownload={onDownload}
          />
        ))}
    </div>
  );
}
