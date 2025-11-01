import { Header } from '../Header';

export default function HeaderExample() {
  return (
    <Header
      currentView="timeline"
      onViewChange={(view) => console.log('View changed to:', view)}
      onUploadClick={() => console.log('Upload clicked')}
      onSearchChange={(query) => console.log('Search query:', query)}
    />
  );
}
