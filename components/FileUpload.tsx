
import React, { useState } from 'react';
import { Upload, FileText, Image as ImageIcon, Loader2, AlertCircle } from 'lucide-react';

interface FileUploadProps {
  onProcess: (data: { text?: string; base64?: string; mimeType?: string }) => void;
  isProcessing: boolean;
}

const FileUpload: React.FC<FileUploadProps> = ({ onProcess, isProcessing }) => {
  const [inputText, setInputText] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError(null);
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      // Basic size check (Gemini limit is high but browsers/network can struggle)
      if (file.size > 20 * 1024 * 1024) {
        setError("File size exceeds 20MB. Please use a smaller file or paste text.");
        return;
      }
      setSelectedFile(file);
    }
  };

  const handleSubmit = async () => {
    setError(null);
    if (selectedFile) {
      // Gemini natively supports PDF and Images in inlineData
      if (selectedFile.type.startsWith('image/') || selectedFile.type === 'application/pdf') {
        const reader = new FileReader();
        reader.onload = () => {
          const res = reader.result as string;
          const base64 = res.split(',')[1];
          onProcess({ base64, mimeType: selectedFile.type });
        };
        reader.onerror = () => setError("Failed to read file.");
        reader.readAsDataURL(selectedFile);
      } 
      // Handle plain text files
      else if (selectedFile.type === 'text/plain' || selectedFile.name.endsWith('.txt')) {
        const textReader = new FileReader();
        textReader.onload = () => onProcess({ text: textReader.result as string });
        textReader.onerror = () => setError("Failed to read text file.");
        textReader.readAsText(selectedFile);
      }
      // Warning for .doc/docx as they require complex parsing not native to browser FileReader
      else {
        setError("Direct .doc/.docx upload is not supported yet. Please export to PDF or paste the text content directly.");
      }
    } else if (inputText.trim()) {
      onProcess({ text: inputText });
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-2xl shadow-xl border border-gray-100">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Prepare Your Exam Material</h2>
      
      {error && (
        <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-xl text-amber-800 flex items-start gap-3 text-sm">
          <AlertCircle className="shrink-0 mt-0.5" size={18} />
          <div>{error}</div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Text Input */}
        <div className="flex flex-col space-y-4">
          <label className="text-sm font-semibold text-gray-600 flex items-center gap-2">
            <FileText size={18} /> Paste Text Content
          </label>
          <textarea
            className="flex-1 p-4 border border-gray-200 rounded-xl bg-white text-gray-900 focus:ring-2 focus:ring-indigo-500 outline-none min-h-[200px] resize-none transition-all"
            placeholder="Paste your notes, essay, or book excerpts here..."
            value={inputText}
            onChange={(e) => {
              setInputText(e.target.value);
              if (e.target.value.trim()) setSelectedFile(null);
            }}
          />
        </div>

        {/* File Upload */}
        <div className="flex flex-col space-y-4">
          <label className="text-sm font-semibold text-gray-600 flex items-center gap-2">
            <ImageIcon size={18} /> Upload Image/Document
          </label>
          <div className={`flex-1 flex flex-col items-center justify-center border-2 border-dashed rounded-xl transition-colors bg-gray-50 group ${selectedFile ? 'border-indigo-500' : 'border-gray-200 hover:border-indigo-400'}`}>
            <input
              type="file"
              id="file-upload"
              className="hidden"
              accept="image/*,application/pdf,text/plain"
              onChange={handleFileChange}
            />
            <label htmlFor="file-upload" className="cursor-pointer flex flex-col items-center p-8 text-center w-full h-full">
              <Upload className={`${selectedFile ? 'text-indigo-600' : 'text-gray-400'} group-hover:text-indigo-500 mb-4 transition-transform group-hover:-translate-y-1`} size={48} />
              <p className="text-sm text-gray-600 font-medium">
                {selectedFile ? selectedFile.name : "Click to browse or drag and drop"}
              </p>
              <p className="text-xs text-gray-400 mt-2">Supports JPG, PNG, PDF, TXT</p>
              {selectedFile && (
                <button 
                  type="button" 
                  onClick={(e) => { e.preventDefault(); setSelectedFile(null); }}
                  className="mt-4 text-xs text-red-500 font-bold hover:underline"
                >
                  Remove File
                </button>
              )}
            </label>
          </div>
        </div>
      </div>

      <div className="mt-8 flex justify-center">
        <button
          onClick={handleSubmit}
          disabled={isProcessing || (!inputText.trim() && !selectedFile)}
          className={`px-12 py-4 rounded-full font-bold text-white shadow-lg flex items-center gap-3 transition-all transform hover:scale-105 active:scale-95 ${
            isProcessing || (!inputText.trim() && !selectedFile)
              ? 'bg-gray-400 cursor-not-allowed shadow-none'
              : 'bg-indigo-600 hover:bg-indigo-700'
          }`}
        >
          {isProcessing ? (
            <><Loader2 className="animate-spin" /> Studying Content...</>
          ) : (
            "Generate Study Guide"
          )}
        </button>
      </div>
    </div>
  );
};

export default FileUpload;
