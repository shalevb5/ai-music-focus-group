"use client"; // This tells Next.js this is a piece of code that runs in the browser

import { useEffect, useState } from "react";
import TrackCard from "../components/TrackCard";
import UploadModal from "../components/UploadModal"; // Add this line

// 1. Define what a "Track" looks like in TypeScript
interface Track {
  id: number;
  name: string;
  average_score: number;
  created_at: string;
}

export default function Home() {
  // 2. Set up our state (a place to store the tracks we get from the backend)
  const [tracks, set_tracks] = useState<Track[]>([]);
  const [loading, set_loading] = useState(true);
  const [is_modal_open, set_is_modal_open] = useState(false);

  // 3. This function calls our Backend API
  const fetch_tracks = async () => {
    try {
      const response = await fetch("http://localhost:8000/tracks/");
      const data = await response.json();
      set_tracks(data);
      set_loading(false);
    } catch (error) {
      console.error("Error fetching tracks:", error);
      set_loading(false);
    }
  };

  // 4. Run the fetch function as soon as the page loads
  useEffect(() => {
    fetch_tracks();
  }, []);

  return (
  <main className="min-h-screen p-8 max-w-6xl mx-auto">
    {/* Header Section */}
    <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
      <div>
        <h1 className="text-5xl font-black tracking-tighter text-slate-900">
          FOCUS<span className="text-indigo-600">GROUP</span>
        </h1>
        <p className="text-lg text-slate-500 font-medium mt-2">
          AI-powered feedback for music producers.
        </p>
      </div>
      <button 
        onClick={() => set_is_modal_open(true)}
        className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-indigo-700 transition-all hover:scale-105 active:scale-95 shadow-xl shadow-indigo-200"
      >
        + Analyze New Track
      </button>
    </header>

    {/* Stats / Info Bar */}
    <div className="bg-indigo-900 rounded-3xl p-8 mb-12 text-white flex flex-col md:flex-row gap-8 items-center justify-around shadow-2xl">
      <div className="text-center">
        <div className="text-4xl font-black">{tracks.length}</div>
        <div className="text-indigo-300 text-sm font-bold uppercase tracking-widest">Tracks Analyzed</div>
      </div>
      <div className="h-px md:h-12 w-12 md:w-px bg-indigo-700"></div>
      <div className="text-center">
        <div className="text-4xl font-black">
          {tracks.length > 0 ? (tracks.reduce((acc, t) => acc + t.average_score, 0) / tracks.length).toFixed(1) : "0"}
        </div>
        <div className="text-indigo-300 text-sm font-bold uppercase tracking-widest">Avg Group Score</div>
      </div>
    </div>

    {/* Tracks Grid */}
    {loading ? (
      <div className="flex justify-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600"></div>
      </div>
    ) : (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {tracks.map((track) => (
          <TrackCard key={track.id} id={track.id} name={track.name} score={track.average_score} />
        ))}
      </div>
    )}

    <UploadModal 
      isOpen={is_modal_open} 
      onClose={() => set_is_modal_open(false)} 
      onUploadSuccess={fetch_tracks} 
    />
  </main>
);
}