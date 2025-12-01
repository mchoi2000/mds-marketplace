import React, { useRef, useState } from 'react';

interface UploaderProps {
  onFileSelect: (base64: string, mimeType: string) => void;
  selectedImage: string | null;
}

export const Uploader: React.FC<UploaderProps> = ({ onFileSelect, selectedImage }) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = (file: File) => {
    if (!file.type.startsWith('image/')) return;
    
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result as string;
      // Remove data URL prefix for API
      const base64 = result.split(',')[1];
      onFileSelect(base64, file.type);
    };
    reader.readAsDataURL(file);
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files?.[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="w-full">
      <div
        onClick={() => inputRef.current?.click()}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        className={`
          relative group cursor-pointer overflow-hidden rounded-3xl border transition-all duration-500 ease-out
          ${selectedImage 
            ? 'border-white/0 h-[400px] shadow-2xl shadow-slate-200/50' 
            : `h-[300px] border-dashed ${isDragging ? 'border-slate-400 bg-slate-50 scale-[1.01]' : 'border-slate-200 bg-white/40 hover:border-slate-300 hover:bg-white/60'}`
          }
        `}
      >
        <input
          type="file"
          ref={inputRef}
          className="hidden"
          accept="image/*"
          onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
        />

        {selectedImage ? (
          <div className="w-full h-full relative">
            <img 
              src={`data:image/jpeg;base64,${selectedImage}`} 
              alt="Preview" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 flex items-center justify-center">
               <span className="opacity-0 group-hover:opacity-100 bg-white/90 backdrop-blur-md px-6 py-2 rounded-full text-sm font-medium shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                 Change Image
               </span>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-slate-400 gap-4">
            <div className={`p-6 rounded-full bg-gradient-to-tr from-slate-50 to-white shadow-[0_4px_20px_rgba(0,0,0,0.05)] transition-transform duration-500 ${isDragging ? 'scale-110' : ''}`}>
              <svg className="w-10 h-10 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <div className="text-center space-y-1">
              <p className="font-medium text-slate-600">Upload an image</p>
              <p className="text-sm text-slate-400 font-light">Drag and drop or click to browse</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
