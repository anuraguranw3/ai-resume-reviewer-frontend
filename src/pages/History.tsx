import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api, getErrorMessage } from "../lib/api";
import { formatDate, scoreBadgeClass } from "../lib/utils";
import type { HistoryResponse, SavedAnalysis } from "../types";

export default function History() {
    const [analyses, setAnalyses] = useState<SavedAnalysis[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const load = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const { data } = await api.get<HistoryResponse>("/api/resume");
            setAnalyses(data.analyses);
        } catch (err) {
            setError(getErrorMessage(err));
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        load();
    }, [load]);

    return (
        <main className="mx-auto max-w-3xl px-4 py-10">
            <h1 className="text-3xl font-bold">Your analyses</h1>

            {loading && (
                <div className="mt-8 space-y-3">
                    {[0, 1, 2].map((i) => (
                        <div key={i} className="h-20 animate-pulse rounded-xl bg-gray-200" />
                    ))}
                </div>
            )}

            {!loading && error && (
                <div className="mt-8 rounded-xl border border-red-200 bg-red-50 p-6 text-center">
                    <p className="text-sm text-red-700">{error}</p>
                    <button
                        onClick={load}
                        className="mt-3 rounded-lg bg-white px-4 py-2 text-sm font-medium text-red-700 ring-1 ring-red-200 hover:bg-red-100"
                    >
                        Try again
                    </button>
                </div>
            )}

            {!loading && !error && analyses.length === 0 && (
                <div className="mt-8 rounded-xl border border-dashed border-gray-300 bg-white p-10 text-center">
                    <p className="font-medium">No analyses yet</p>
                    <p className="mt-1 text-sm text-gray-600">
                        Analyze your first resume to see it here.
                    </p>
                    <Link
                        to="/analyze"
                        className="mt-4 inline-block rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
                    >
                        Analyze a resume
                    </Link>
                </div>
            )}

            {!loading && !error && analyses.length > 0 && (
                <ul className="mt-8 space-y-3">
                    {analyses.map((a) => (
                        <li key={a.id}>
                            <Link
                                to={`/history/${a.id}`}
                                className="flex items-start gap-4 rounded-xl border border-gray-200 bg-white p-4 hover:border-indigo-300"
                            >
                                <span
                                    className={`shrink-0 rounded-lg px-3 py-2 text-lg font-bold ${scoreBadgeClass(a.score)}`}
                                >
                                    {a.score}
                                </span>
                                <div className="min-w-0">
                                    <p className="text-xs text-gray-500">{formatDate(a.createdAt)}</p>
                                    <p className="mt-1 line-clamp-2 text-sm text-gray-700">
                                        {a.summary}
                                    </p>
                                </div>
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
        </main>
    );
}