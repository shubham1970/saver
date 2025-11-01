import { EntryCard } from '../EntryCard';

export default function EntryCardExample() {
  return (
    <div className="grid gap-6 p-6">
      <EntryCard
        id="1"
        type="text"
        title="Meeting Notes - Q4 Planning"
        content="Discussed the roadmap for Q4 including new feature launches, team expansion, and budget allocation. Key priorities: customer feedback integration, performance improvements, and mobile app development."
        createdAt={new Date('2024-11-01T14:30:00')}
        onView={(id) => console.log('View entry:', id)}
      />
      
      <EntryCard
        id="2"
        type="file"
        title="Presentation Slides"
        fileName="Q4-Strategy-2024.pdf"
        fileSize={2456789}
        fileType="application/pdf"
        createdAt={new Date('2024-11-01T09:15:22')}
        onView={(id) => console.log('View entry:', id)}
        onDownload={(id) => console.log('Download file:', id)}
      />
      
      <EntryCard
        id="3"
        type="file"
        title="Team Photo"
        fileName="team-retreat-2024.jpg"
        fileSize={4567890}
        fileType="image/jpeg"
        createdAt={new Date('2024-10-28T16:45:10')}
        onView={(id) => console.log('View entry:', id)}
        onDownload={(id) => console.log('Download file:', id)}
      />
    </div>
  );
}
