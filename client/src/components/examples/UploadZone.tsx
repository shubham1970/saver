import { UploadZone } from '../UploadZone';

export default function UploadZoneExample() {
  return (
    <UploadZone
      onFileUpload={(files) => console.log('Files uploaded:', files)}
      onTextEntryClick={() => console.log('Text entry clicked')}
    />
  );
}
