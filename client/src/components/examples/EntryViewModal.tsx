import { EntryViewModal } from '../EntryViewModal';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

export default function EntryViewModalExample() {
  const [open, setOpen] = useState(false);

  const mockEntry = {
    id: "1",
    type: "text" as const,
    title: "Meeting Notes - Product Roadmap",
    content: "Discussed Q1 2025 priorities:\n\n1. Launch mobile app beta\n2. Implement advanced search\n3. Add collaboration features\n4. Performance optimizations\n\nAction items:\n- Schedule design review (John)\n- Prepare technical spec (Sarah)\n- Update timeline in project tracker",
    createdAt: new Date(),
  };

  return (
    <div className="p-6">
      <Button onClick={() => setOpen(true)}>View Entry</Button>
      <EntryViewModal
        open={open}
        onClose={() => setOpen(false)}
        entry={mockEntry}
        onDownload={(id) => console.log('Download:', id)}
        onDelete={(id) => console.log('Delete:', id)}
      />
    </div>
  );
}
