type TagTone = "blue-800" | "neutral-900" | "neutral-100";

const tones: Record<TagTone, string> = {
    "blue-800": "bg-blue-800 text-neutral-50",
    "neutral-900": "bg-neutral-900 text-neutral-50",
    "neutral-100": "bg-neutral-100 text-neutral-900",
};

export default function Tag({ children, tone = "blue-800" }: { children: React.ReactNode; tone?: TagTone }) {
    return (
        <span className={`inline-flex w-fit rounded-md p-md button-text uppercase ${tones[tone]}`}>
            {children}
        </span>
    );
}

export function TagList({ label, items, tone }: { label: string; items: string[]; tone?: TagTone }) {
    if (!items.length) return null;
    return (
        <ul aria-label={label} className="flex flex-wrap gap-sm">
            {items.map((item) => (
                <li key={item}>
                    <Tag tone={tone}>{item}</Tag>
                </li>
            ))}
        </ul>
    );
}
