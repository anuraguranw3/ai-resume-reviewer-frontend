export interface ResumeAnalysis {
    score: number;
    summary: string;
    strengths: string[];
    weaknesses: string[];
    suggestions: string[];
}

export interface SavedAnalysis extends ResumeAnalysis {
    id: string;
    createdAt: string;
}

export interface AnalyzeResponse {
    success: boolean;
    message: string;
    analysis: ResumeAnalysis & { id?: string };
}

export interface HistoryResponse {
    success: boolean;
    analyses: SavedAnalysis[];
}

export interface AnalysisResponse {
    success: boolean;
    analysis: SavedAnalysis;
}