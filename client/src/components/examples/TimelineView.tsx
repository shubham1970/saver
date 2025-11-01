import { TimelineView } from '../TimelineView';

export default function TimelineViewExample() {
  const mockEntries = [
    {
      id: "1",
      type: "text" as const,
      title: "Project Ideas",
      content: "Brainstorming session for new features: dark mode, export functionality, search improvements, and mobile responsive design.",
      createdAt: new Date(),
    },
    {
      id: "2",
      type: "file" as const,
      title: "Budget Report",
      fileName: "Q4-budget-2024.xlsx",
      fileSize: 45678,
      fileType: "application/vnd.ms-excel",
      createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    },
    {
      id: "3",
      type: "text" as const,
      title: "Quick Reminder",
      content: "Don't forget to review the pull requests before EOD.",
      createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
    },
    {
      id: "4",
      type: "file" as const,
      title: "Design Mockup",
      fileName: "homepage-redesign.png",
      fileSize: 1234567,
      fileType: "image/png",
      createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
    },
  ];

  return (
    <div className="p-6">
      <TimelineView
        entries={mockEntries}
        onView={(id) => console.log('View entry:', id)}
        onDownload={(id) => console.log('Download file:', id)}
      />
    </div>
  );
}
