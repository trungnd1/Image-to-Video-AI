
import React, { useCallback } from 'react';

interface ImageUploaderProps {
  onImagesUpload: (files: File[], base64s: string[]) => void;
  onImageRemove: (index: number) => void;
  onImageSelect: (index: number) => void;
  imagePreviews: string[];
  selectedIndex: number | null;
}

const UploadIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gray-500 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
    </svg>
);

const ImageUploader: React.FC<ImageUploaderProps> = ({ onImagesUpload, onImageRemove, onImageSelect, imagePreviews, selectedIndex }) => {
  const handleFileChange = (files: FileList | null) => {
    if (!files || files.length === 0) return;

    const newFiles: File[] = Array.from(files);
    const newBase64s: string[] = [];
    let filesProcessed = 0;

    newFiles.forEach((file) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        newBase64s.push(reader.result as string);
        filesProcessed++;
        if (filesProcessed === newFiles.length) {
          onImagesUpload(newFiles, newBase64s);
        }
      };
      reader.readAsDataURL(file);
    });
  };
  
  const onDrop = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    handleFileChange(event.dataTransfer.files);
  }, [onImagesUpload]);

  const onDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
  };
  
  const onFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    handleFileChange(event.target.files);
    // Reset the input value to allow uploading the same file again
    event.target.value = '';
  }

  return (
    <div>
        <label htmlFor="prompt" className="block text-sm font-medium text-gray-300 mb-2">
            1. Upload Your Starting Image(s)
        </label>
        <p className="text-xs text-gray-400 mb-4">You can upload multiple images and click to select which one to use for the video.</p>

        {imagePreviews.length > 0 && (
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4 mb-4 p-4 bg-gray-700/50 rounded-lg">
            {imagePreviews.map((src, index) => (
              <div key={src} className="relative group aspect-square">
                <button
                  type="button"
                  onClick={() => onImageSelect(index)}
                  className={`w-full h-full rounded-lg overflow-hidden focus:outline-none ring-offset-2 ring-offset-gray-800 transition-all duration-200 ${selectedIndex === index ? 'ring-2 ring-cyan-500' : 'ring-1 ring-gray-600 hover:ring-cyan-400'}`}
                  aria-label={`Select image ${index + 1}`}
                >
                  <img src={src} alt={`Preview ${index + 1}`} className="w-full h-full object-cover" />
                </button>
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); onImageRemove(index); }}
                  className="absolute top-1 right-1 bg-black bg-opacity-60 text-white rounded-full p-1 hover:bg-opacity-80 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black focus:ring-white transition-opacity opacity-0 group-hover:opacity-100"
                  aria-label={`Remove image ${index + 1}`}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        )}

        <div
          onDrop={onDrop}
          onDragOver={onDragOver}
          className="mt-2 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-600 border-dashed rounded-md cursor-pointer hover:border-cyan-500 transition-colors"
          onClick={() => document.getElementById('file-upload')?.click()}
        >
          <div className="space-y-1 text-center">
              <UploadIcon />
            <div className="flex text-sm text-gray-400">
              <p className="pl-1">Drag and drop images, or click to upload</p>
            </div>
            <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
          </div>
          <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={onFileSelect} accept="image/*" multiple/>
        </div>
    </div>
  );
};

export default ImageUploader;
