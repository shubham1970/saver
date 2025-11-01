import { EntryCard } from "./EntryCard";
import { format, isToday, isYesterday, isSameDay } from "date-fns";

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

interface TimelineViewProps {
  entries: Entry[];
  onView: (id: string) => void;
  onDownload?: (id: string) => void;
}

export function TimelineView({ entries, onView, onDownload }: TimelineViewProps) {
  const groupedEntries = entries.reduce((groups, entry) => {
    const date = format(entry.createdAt, "yyyy-MM-dd");
    if (!groups[date]) {
      groups[date] = [];
    }
    groups[date].push(entry);
    return groups;
  }, {} as Record<string, Entry[]>);

  const getDateLabel = (dateStr: string) => {
    const date = new Date(dateStr);
    if (isToday(date)) return "Today";
    if (isYesterday(date)) return "Yesterday";
    return format(date, "EEEE, MMMM d, yyyy");
  };

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      {Object.entries(groupedEntries)
        .sort(([a], [b]) => new Date(b).getTime() - new Date(a).getTime())
        .map(([dateStr, dateEntries]) => (
          <div key={dateStr}>
            <div className="sticky top-16 z-10 mb-4 bg-background/95 backdrop-blur py-2">
              <h2 className="text-lg font-semibold" data-testid={`text-date-${dateStr}`}>
                {getDateLabel(dateStr)}
              </h2>
            </div>
            <div className="space-y-4">
              {dateEntries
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
          </div>
        ))}
    </div>
  );
}
