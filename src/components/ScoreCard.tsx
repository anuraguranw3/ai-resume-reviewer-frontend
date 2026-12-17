interface ScoreCardProps {
  score: number;
  summary: string;
}

export default function ScoreCard({ score, summary }: ScoreCardProps) {
  const safeScore = Math.min(100, Math.max(0, score));

  const bar =
    safeScore >= 75 ? "bg-green-500" : safeScore >= 50 ? "bg-yellow-500" : "bg-red-500";
  const label =
    safeScore >= 75 ? "Strong" : safeScore >= 50 ? "Needs work" : "Needs major work";

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6">
      <div className="flex items-end justify-between">
        <div className="flex items-end gap-2">
          <span className="text-5xl font-bold">{safeScore}</span>
          <span className="pb-1 text-gray-500">/ 100</span>
        </div>
        <span className="pb-1 text-sm font-medium text-gray-600">{label}</span>
      </div>

      <div
        className="mt-4 h-2 w-full rounded-full bg-gray-200"
        role="progressbar"
        aria-valuenow={safeScore}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Resume score"
      >
        <div
          className={`h-2 rounded-full transition-all ${bar}`}
          style={{ width: `${safeScore}%` }}
        />
      </div>

      <p className="mt-4 text-gray-700">{summary}</p>
    </div>
  );
}