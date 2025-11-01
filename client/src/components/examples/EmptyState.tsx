import { EmptyState } from '../EmptyState';

export default function EmptyStateExample() {
  return (
    <div className="p-6">
      <EmptyState onUploadClick={() => console.log('Upload clicked')} />
    </div>
  );
}
