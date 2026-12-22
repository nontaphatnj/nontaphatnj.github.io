import type { ResumeGroup } from "@/content/resume";

interface HeadingProps {
    role: string;
    place: string;
    period: string;
}

interface EntryProps extends HeadingProps {
    about: string;
    groups: ResumeGroup[];
}

export function Entry({ about, groups, ...heading }: EntryProps) {
    return (
        <div
            className={`relative ml-[0.4em] ${groups.length === 1 ? "break-inside-avoid" : ""} border-l border-neutral-300 pb-[0.8em] pl-[1.2em] last:pb-0`}
        >
            <span className="absolute -left-[0.32em] top-[0.45em] h-[0.6em] w-[0.6em] rounded-full bg-[#c2410c]" />
            <EntryHeading {...heading} />
            <p className="break-after-avoid text-neutral-600">{about}</p>
            {groups.map(({ name, tools, points }) => (
                <div key={name ?? "all"} className={name ? "mt-[0.5em] break-inside-avoid" : "mt-[0.4em]"}>
                    {name && (
                        <h4>
                            <strong>{name}</strong> <span className="text-neutral-600">({tools})</span>
                        </h4>
                    )}
                    <ul className="mt-[0.15em] list-disc pl-[1.2em] marker:text-neutral-500">
                        {points.map((point) => (
                            <li key={point} className="break-inside-avoid">
                                {point}
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>
    );
}

export function EntryHeading({ role, place, period }: HeadingProps) {
    return (
        <div className="flex break-after-avoid flex-wrap items-baseline justify-between gap-x-3">
            <h3 className="text-[1.15em]">
                <strong>{place}</strong>, {role}
            </h3>
            <p className="text-neutral-600">{period}</p>
        </div>
    );
}
