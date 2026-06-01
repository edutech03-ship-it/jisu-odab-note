'use client';

import { useRef, useState } from 'react';

interface Props {
  onUpload: (base64: string) => void;
  uploaded: string | null;
}

export default function ImageUpload({ onUpload, uploaded }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const processFile = (file: File) => {
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result) onUpload(e.target.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) processFile(file);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  };

  if (uploaded) {
    return (
      <div className="relative rounded-2xl overflow-hidden border-2 border-sky-200 shadow-md max-w-md">
        <img src={uploaded} alt="업로드된 문제" className="w-full max-h-80 object-contain bg-gray-50" />
        <button
          onClick={() => { onUpload(''); if (inputRef.current) inputRef.current.value = ''; }}
          className="absolute top-3 right-3 bg-sky-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold hover:bg-sky-600 transition-colors shadow"
        >
          ✕
        </button>
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-sky-500/80 to-transparent p-3">
          <p className="text-white text-sm font-medium">📸 사진이 업로드되었어요!</p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`upload-dashed rounded-2xl p-10 text-center cursor-pointer ${isDragging ? 'drag-over' : ''} max-w-md`}
      onClick={() => inputRef.current?.click()}
      onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleChange}
      />
      <div className="text-6xl mb-4">
        {isDragging ? '✨' : '📸'}
      </div>
      <p className="text-gray-700 font-semibold text-lg mb-1">
        {isDragging ? '여기에 놓아주세요!' : '문제 사진을 올려주세요'}
      </p>
      <p className="text-gray-500 text-sm">클릭하거나 사진을 끌어다 놓으세요</p>
      <p className="text-gray-400 text-xs mt-2">JPG, PNG, WEBP 등 이미지 파일 지원</p>
    </div>
  );
}
