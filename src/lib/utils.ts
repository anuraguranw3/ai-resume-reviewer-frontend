export const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });

export const scoreBadgeClass = (score: number) =>
    score >= 75
        ? "bg-green-100 text-green-700"
        : score >= 50
          ? "bg-yellow-100 text-yellow-700"
          : "bg-red-100 text-red-700";