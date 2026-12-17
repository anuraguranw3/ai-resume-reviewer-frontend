import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { isAxiosError } from "axios";
import { api, getErrorMessage } from "../lib/api";
import { formatDate } from "../lib/utils";
import type { AnalysisResponse, SavedAnalysis } from "../types";
import ScoreCard from "../components/ScoreCard";
import ResultSections from "../components/ResultSections";

export default function AnalysisDetail() {
    const { id } = useParams<{ id: string }>();
    const [analysis, setAnalysis] = useState<SavedAnalysis | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [notFound, setNotFound] = useState(false);

    const load = useCallback(async () => {
        setLoading(true);
        setError(null);
        setNotFound(false);
        try {
            const { data } = await api.get<AnalysisResponse>(`/api/resume/${id}`);
            setAnalysis(data.analysis);
        } catch (err) {
            if (isAxiosError(err) && err.response?.status === 404) {
                setNotFound(true);
            } else {
                setError(getErrorMessage(err));
            }
        } finally {
            setLoading(false);
        }
    }, [id]);

    useEffect(() => {
        load();
    }, [load]);

    const back = (
        <Link to="/history" className="text-sm font-medium text-indigo-600 hover:underline">
            Back to history
        </Link>
    );

    return (
        <main className="mx-auto max-w-3xl px-4 py-10">
            {back}

            {loading && (
                <div className="mt-6 space-y-4">
                    <div className="h-40 animate-pulse rounded-xl bg-gray-200" />
                    <div className="h-32 animate-pulse rounded-xl bg-gray-200" />
                    <div className="h-32 animate-pulse rounded-xl bg-gray-200" />
                </div>
            )}

            {!loading && notFound && (
                <div className="mt-6 rounded-xl border border-gray-200 bg-white p-10 text-center">
                    <p className="font-medium">Analysis not found</p>
                    <p className="mt-1 text-sm text-gray-600">
                        It may have been removed, or it belongs to another account.
                    </p>
                </div>
            )}

            {!loading && error && (
                <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-6 text-center">
                    <p className="text-sm text-red-700">{error}</p>
                    <button
                        onClick={load}
                        className="mt-3 rounded-lg bg-white px-4 py-2 text-sm font-medium text-red-700 ring-1 ring-red-200 hover:bg-red-100"
                    >
                        Try again
                    </button>
                </div>
            )}

            {!loading && analysis && (
                <section className="mt-6 space-y-6">
                    <p className="text-sm text-gray-500">
                        Analyzed on {formatDate(analysis.createdAt)}
                    </p>
                    <ScoreCard score={analysis.score} summary={analysis.summary} />
                    <ResultSections
                        strengths={analysis.strengths}
                        weaknesses={analysis.weaknesses}
                        suggestions={analysis.suggestions}
                    />
                </section>
            )}
        </main>
    );
}