"use client";

import { useState } from "react";

interface UploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUploadSuccess: () => void;
}

export default function UploadModal({ isOpen, onClose, onUploadSuccess }: UploadModalProps) {
  const [file, set_file] = useState<File | null>(null);
  const [is_uploading, set_is_uploading] = useState(false);

  if (!isOpen) return null; // If it's not open, don't show anything

  const handle_submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;

    set_is_uploading(true);

    // 1. We use 'FormData' because we are sending a physical file (multipart/form-data)
    const formData = new FormData();
    formData.append("file", file);

    try {
      // 2. Send the file to our FastAPI endpoint
      const response = await fetch("http://localhost:8000/analyze-track/", {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        onUploadSuccess(); // Refresh the list of tracks
        onClose(); // Close the modal
      } else {
        alert("Upload failed. Make sure the file is an audio format.");
      }
    } catch (error) {
      console.error("Upload error:", error);
    } finally {
      set_is_uploading(false);
      set_file(null);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl">
        <h2 className="text-2xl font-bold mb-4">Analyze New Track</h2>
        
        <form onSubmit={handle_submit} className="space-y-6">
          <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 text-center hover:border-indigo-400 transition-colors">
            <input 
              type="file" 
              accept="audio/*"
              onChange={(e) => set_file(e.target.files?.[0] || null)}
              className="hidden"
              id="file-upload"
            />
            <label htmlFor="file-upload" className="cursor-pointer">
              <span className="text-indigo-600 font-bold block">
                {file ? file.name : "Click to select audio file"}
              </span>
              <span className="text-sm text-gray-400 block mt-1">MP3, WAV, or AAC</span>
            </label>
          </div>

          <div className="flex gap-4">
            <button 
              type="button" 
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-200 rounded-lg font-bold text-gray-600 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              disabled={!file || is_uploading}
              className={`flex-1 px-4 py-2 rounded-lg font-bold text-white transition-all ${
                !file || is_uploading ? 'bg-gray-300' : 'bg-indigo-600 hover:bg-indigo-700'
              }`}
            >
              {is_uploading ? "Analyzing..." : "Start Analysis"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}