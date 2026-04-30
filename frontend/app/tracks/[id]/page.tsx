"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

interface Feedback {
  agent_persona: string;
  overall_score: number;
  pros: string[];
  cons: string[];
  detailed_analysis: string;
}

interface TrackDetail {
  id: number;
  name: string;
  average_score: number;
  feedbacks: Feedback[];
}

export default function TrackDetailPage() {
  const { id } = useParams(); // Grabs the ID from the URL
  const router = useRouter();
  const [track, set_track] = useState<TrackDetail | null>(null);

  useEffect(() => {
    const fetch_details = async () => {
      const response = await fetch(`http://localhost:8000/tracks/${id}`);
      const data = await response.json();
      set_track(data);
    };
    fetch_details();
  }, [id]);

  if (!track) return <div className="p-8 text-center text-gray-500 font-bold">Loading...</div>;

  return (
  <main className="min-h-screen bg-slate-50 p-6 md:p-12">
    <div className="max-w-6xl mx-auto">
      {/* Back Button */}
      <button 
        onClick={() => router.push("/")}
        className="group mb-8 flex items-center gap-2 text-slate-400 hover:text-indigo-600 font-bold transition-colors"
      >
        <span className="text-xl group-hover:-translate-x-1 transition-transform">←</span> 
        Back to Dashboard
      </button>

      {/* Hero Header */}
      <div className="bg-white rounded-[2rem] p-10 shadow-xl shadow-slate-200/50 border border-slate-100 mb-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h1 className="text-5xl font-black text-slate-900 tracking-tight">{track.name}</h1>
            <p className="text-slate-400 mt-2 font-medium">Detailed Focus Group Analysis Report</p>
          </div>
          <div className="bg-indigo-600 text-white px-8 py-4 rounded-3xl text-center shadow-lg shadow-indigo-200">
            <div className="text-xs uppercase font-black tracking-widest opacity-70">Average Score</div>
            <div className="text-4xl font-black">{track.average_score} <span className="text-lg opacity-50">/ 10</span></div>
          </div>
        </div>
      </div>

      {/* Feedback Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {track.feedbacks.map((fb, index) => (
          <div key={index} className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-xl transition-shadow flex flex-col">
            <h2 className="text-2xl font-black text-slate-800 mb-1">{fb.agent_persona}</h2>
            <div className="text-3xl font-black text-indigo-500 mb-8">{fb.overall_score}/10</div>
            
            <div className="space-y-8 flex-grow">
              <section>
                <h3 className="text-xs font-black text-emerald-600 uppercase tracking-widest mb-4 flex items-center gap-2">
                  <span className="h-2 w-2 bg-emerald-500 rounded-full"></span> Pros
                </h3>
                <ul className="space-y-3">
                  {fb.pros.map((pro, i) => (
                    <li key={i} className="text-sm text-slate-600 leading-relaxed bg-emerald-50/50 p-3 rounded-xl border border-emerald-100/50 italic">
                      "{pro}"
                    </li>
                  ))}
                </ul>
              </section>
              
              <section>
                <h3 className="text-xs font-black text-rose-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                  <span className="h-2 w-2 bg-rose-500 rounded-full"></span> Areas for Improvement
                </h3>
                <ul className="space-y-3">
                  {fb.cons.map((con, i) => (
                    <li key={i} className="text-sm text-slate-600 leading-relaxed bg-rose-50/50 p-3 rounded-xl border border-rose-100/50 italic">
                      "{con}"
                    </li>
                  ))}
                </ul>
              </section>

              <div className="pt-6 border-t border-slate-100 mt-auto">
                <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-3 italic">Persona Analysis</h3>
                <p className="text-sm text-slate-500 leading-relaxed italic">
                  {fb.detailed_analysis}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </main>
);
}