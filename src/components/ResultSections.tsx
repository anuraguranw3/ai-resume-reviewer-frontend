interface ResultSectionsProps {
    strengths: string[];
    weaknesses: string[];
    suggestions: string[];
}

interface SectionProps {
    title: string;
    items: string[];
    accent: string;
}

function Section({ title, items, accent }: SectionProps) {
    return (
        <div className={`rounded-xl border-l-4 bg-white p-5 shadow-sm ${accent}`}>
            <h2 className="text-lg font-semibold">{title}</h2>
            {items.length === 0 ? (
                <p className="mt-3 text-sm text-gray-500">Nothing to show here.</p>
            ) : (
                <ul className="mt-3 list-disc space-y-2 pl-5 text-gray-700">
                    {items.map((item, i) => (
                        <li key={i}>{item}</li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default function ResultSections({
    strengths,
    weaknesses,
    suggestions,
}: ResultSectionsProps) {
    return (
        <div className="space-y-4">
            <Section title="Strengths" items={strengths} accent="border-green-500" />
            <Section title="Weaknesses" items={weaknesses} accent="border-red-500" />
            <Section title="Suggestions" items={suggestions} accent="border-indigo-500" />
        </div>
    );
}