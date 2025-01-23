'use client';
import { useState } from 'react';

interface CustomAudioFileUploaderProps {
  value?: string | File[] | null;
  onValueChange: (file: File | null) => void;
  accept?: string;
  maxSize?: number;
}

const CustomAudioFileUploader: React.FC<CustomAudioFileUploaderProps> = ({
  value,
  onValueChange,
  accept = 'audio/*',
  maxSize = 1024 * 1024 * 5, 
}) => {
  const [audioPreview, setAudioPreview] = useState<string | null>(
    typeof value === 'string' ? value : null
  );

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > maxSize) {
        alert(`File size exceeds the limit of ${maxSize / (1024 * 1024)} MB.`);
        return;
      }
      setAudioPreview(URL.createObjectURL(file));
      onValueChange(file);
    } else {
      setAudioPreview(null);
      onValueChange(null);
    }
  };

  return (
    <div className="flex flex-col space-y-4">
      <label className="text-sm font-medium text-muted-foreground">
        Upload Audio File
      </label>
      <input
        type="file"
        accept={accept}
        onChange={handleFileChange}
        className="block w-full text-sm text-muted-foreground file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20"
      />
      {audioPreview && (
        <div className="flex flex-col items-start space-y-2">
          <p className="text-sm text-muted-foreground">Preview:</p>
          <audio
            controls
            src={audioPreview}
            className="w-full rounded-md border border-muted-foreground/30 p-2"
          >
            Your browser does not support the audio element.
          </audio>
        </div>
      )}
      {typeof value === 'string' && !audioPreview && (
        <div className="flex flex-col items-start space-y-2">
          <p className="text-sm text-muted-foreground">Existing Audio:</p>
          <audio
            controls
            src={value}
            className="w-full rounded-md border border-muted-foreground/30 p-2"
          >
            Your browser does not support the audio element.
          </audio>
        </div>
      )}
    </div>
  );
};

export default CustomAudioFileUploader;
