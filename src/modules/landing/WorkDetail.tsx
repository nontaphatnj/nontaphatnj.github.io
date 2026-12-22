import type { Content, WorkItem } from "@/content/types";

interface WorkDetailProps {
    item: WorkItem;
    ui: Content["ui"];
}

const HEADING = "mt-7 text-sm font-semibold text-muted";

export function WorkDetail({ item, ui }: WorkDetailProps) {
    return (
        <>
            <p className="text-lg">{item.summary}</p>
            {item.flow && (
                <>
                    <h3 className={HEADING}>{ui.flow}</h3>
                    <ol className="mt-3 flex flex-col sm:flex-row sm:items-stretch">
                        {item.flow.map((step, index) => (
                            <li
                                key={step}
                                style={{ animationDelay: `${0.25 + index * 0.14}s` }}
                                className="enter flex min-w-0 flex-col items-center sm:flex-1 sm:flex-row"
                            >
                                {index > 0 && (
                                    <span aria-hidden="true" className="px-1 py-1 text-muted">
                                        <span className="sm:hidden">↓</span>
                                        <span className="hidden sm:inline">→</span>
                                    </span>
                                )}
                                <span className="flex w-full min-w-0 items-center justify-center self-stretch rounded-xl bg-fill px-3 py-3 text-center text-sm font-medium">
                                    {step}
                                </span>
                            </li>
                        ))}
                    </ol>
                </>
            )}
            <h3 className={HEADING}>{ui.problem}</h3>
            <p className="mt-2">{item.problem}</p>
            <h3 className={HEADING}>{ui.did}</h3>
            <ul className="mt-2 list-disc space-y-2 pl-5 marker:text-muted">
                {item.did.map((line) => (
                    <li key={line}>{line}</li>
                ))}
            </ul>
            <h3 className={HEADING}>{ui.tech}</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
                {item.tech.map((tool) => (
                    <li key={tool} className="rounded-lg bg-fill px-3 py-1 text-sm">
                        {tool}
                    </li>
                ))}
            </ul>
        </>
    );
}
