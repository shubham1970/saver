import { GridView } from '../GridView';

export default function GridViewExample() {
  const mockEntries = [
    {
      id: "1",
      type: "text" as const,
      title: "Sprint Planning Notes",
      content: "Reviewed backlog items and prioritized features for next sprint. Focus on user authentication and dashboard improvements.",
      createdAt: new Date(),
    },
    {
      id: "2",
      type: "file" as const,
      title: "Invoice",
      fileName: "invoice-2024-11.pdf",
      fileSize: 123456,
      fileType: "application/pdf",
      createdAt: new Date(Date.now() - 3600000),
    },
    {
      id: "3",
      type: "file" as const,
      title: "Presentation",
      fileName: "product-demo.pptx",
      fileSize: 8901234,
      fileType: "application/vnd.ms-powerpoint",
      createdAt: new Date(Date.now() - 7200000),
    },
    {
      id: "4",
      type: "text" as const,
      title: "Research Findings",
      content: "User feedback analysis shows strong demand for mobile app and better notification system.",
      createdAt: new Date(Date.now() - 86400000),
    },
    {
      id: "5",
      type: "file" as const,
      title: "Screenshot",
      fileName: "bug-report.png",
      fileSize: 567890,
      fileType: "image/png",
      createdAt: new Date(Date.now() - 172800000),
    },
    {
      id: "6",
      type: "text" as const,
      title: "Daily Standup",
      content: "Completed API integration. Working on frontend components. Blockers: waiting for design review.",
      createdAt: new Date(Date.now() - 259200000),
    },
  ];

  return (
    <div className="p-6">
      <GridView
        entries={mockEntries}
        onView={(id) => console.log('View entry:', id)}
        onDownload={(id) => console.log('Download file:', id)}
      />
    </div>
  );
}
