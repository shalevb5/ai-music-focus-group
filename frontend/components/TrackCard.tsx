import Link from "next/link";

interface TrackProps {
  id: number;
  name: string;
  score: number;
}

export default function TrackCard({ id, name, score }: TrackProps) {
  return (
    <Link href={`/tracks/${id}`}>
      <div className="group bg-white border border-slate-200 rounded-3xl p-6 transition-all hover:border-indigo-400 hover:shadow-2xl hover:-translate-y-1 flex flex-col h-full">
        <div className="flex justify-between items-start mb-8">
          <div className="h-12 w-12 bg-slate-100 rounded-2xl flex items-center justify-center text-2xl group-hover:bg-indigo-100 transition-colors">
            🎵
          </div>
          <div className={`px-4 py-1 rounded-full text-sm font-bold ${score >= 7 ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
            {score} / 10
          </div>
        </div>
        
        <h3 className="text-xl font-bold text-slate-800 leading-tight mb-2 group-hover:text-indigo-600 transition-colors">
          {name}
        </h3>
        <p className="text-slate-400 text-sm font-medium mt-auto">
          Click to view full report →
        </p>
      </div>
    </Link>
  );
}