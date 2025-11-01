import { TextEditorModal } from '../TextEditorModal';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

export default function TextEditorModalExample() {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-6">
      <Button onClick={() => setOpen(true)}>Open Text Editor</Button>
      <TextEditorModal
        open={open}
        onClose={() => setOpen(false)}
        onSave={(title, content) => {
          console.log('Saved:', { title, content });
        }}
      />
    </div>
  );
}
