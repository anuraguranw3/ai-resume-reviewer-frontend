import { useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { api, getErrorMessage } from "../lib/api";
import type { AnalyzeResponse } from "../types";
import ScoreCard from "../components/ScoreCard";
import ResultSections from "../components/ResultSections";

const MAX_SIZE = 5 * 1024 * 1024;
const ALLOWED_TYPES = [
    "application/pdf",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

export default function Analyze() {
    const [file, setFile] = useState<File | null>(null);
    const [jobDescription, setJobDescription] = useState("");
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<AnalyzeResponse["analysis"] | null>(null);

    const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const f = e.target.files?.[0] ?? null;
        setFile(null);
        if (!f) return;

        if (!ALLOWED_TYPES.includes(f.type)) {
            toast.error("Only PDF and DOCX files are allowed.");
            e.target.value = "";
            return;
        }
        if (f.size > MAX_SIZE) {
            toast.error("File is too large. Maximum size is 5MB.");
            e.target.value = "";
            return;
        }
        setFile(f);
    };

    const onSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!file) {
            toast.error("Please choose a resume file.");
            return;
        }

        setLoading(true);
        setResult(null);

        try {
            const formData = new FormData();
            formData.append("resume", file);
            if (jobDescription.trim()) {
                formData.append("jobDescription", jobDescription.trim());
            }

            const { data } = await api.post<AnalyzeResponse>("/api/resume/upload", formData);
            setResult(data.analysis);
            toast.success("Resume analyzed!");
        } catch (err) {
            toast.error(getErrorMessage(err));
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="mx-auto max-w-3xl px-4 py-10">
            <h1 className="text-3xl font-bold">Analyze your resume</h1>
            <p className="mt-2 text-gray-600">
                Upload a PDF or DOCX file (max 5MB) and get a score with specific feedback.
            </p>

            <form onSubmit={onSubmit} className="mt-8 space-y-5">
                <div>
                    <label htmlFor="resume" className="block text-sm font-medium">
                        Resume (PDF or DOCX)
                    </label>
                    <input
                        id="resume"
                        type="file"
                        accept=".pdf,.docx"
                        onChange={onFileChange}
                        disabled={loading}
                        className="mt-2 block w-full rounded-lg border border-gray-300 bg-white p-2 text-sm"
                    />
                    {file && (
                        <p className="mt-1 text-xs text-gray-500">Selected: {file.name}</p>
                    )}
                </div>

                <div>
                    <label htmlFor="jd" className="block text-sm font-medium">
                        Job description <span className="text-gray-400">(optional)</span>
                    </label>
                    <textarea
                        id="jd"
                        value={jobDescription}
                        onChange={(e) => setJobDescription(e.target.value)}
                        disabled={loading}
                        rows={6}
                        maxLength={5000}
                        placeholder="Paste a job description to see how well your resume matches it"
                        className="mt-2 block w-full rounded-lg border border-gray-300 bg-white p-3 text-sm"
                    />
                    <p className="mt-1 text-right text-xs text-gray-400">
                        {jobDescription.length} / 5000
                    </p>
                </div>

                <button
                    type="submit"
                    disabled={loading || !file}
                    className="rounded-lg bg-indigo-600 px-5 py-2.5 font-medium text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {loading ? "Analyzing... this can take up to 20 seconds" : "Analyze resume"}
                </button>
            </form>

            {result && (
                <section className="mt-10 space-y-6">
                    <ScoreCard score={result.score} summary={result.summary} />
                    <ResultSections
                        strengths={result.strengths}
                        weaknesses={result.weaknesses}
                        suggestions={result.suggestions}
                    />
                    {result.id && (
                        <Link
                            to={`/history/${result.id}`}
                            className="inline-block text-sm font-medium text-indigo-600 hover:underline"
                        >
                            View this analysis in your history
                        </Link>
                    )}
                </section>
            )}
        </main>
    );
}