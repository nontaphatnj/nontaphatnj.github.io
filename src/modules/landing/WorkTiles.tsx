import { Chevron } from "@/components/Chevron";
import type { WorkItem } from "@/content/types";
import { WORK_ART } from "./art/workArt";

interface WorkListProps {
    items: WorkItem[];
    openLabel: string;
    onOpen: (id: string) => void;
}

export function WorkTiles({ items, openLabel, onOpen }: WorkListProps) {
    return (
        <ul className="mt-6 grid gap-4 sm:grid-cols-6">
            {items.map(({ id, title, summary }, index) => (
                <li key={id} className={`reveal ${index < 2 ? "sm:col-span-3" : "sm:col-span-2"}`}>
                    <button
                        type="button"
                        aria-haspopup="dialog"
                        className="tile press flex h-full w-full flex-col overflow-hidden rounded-3xl bg-card text-left"
                        onClick={(event) => {
                            // Safari does not focus clicked buttons; the sheet returns focus here.
                            event.currentTarget.focus();
                            onOpen(id);
                        }}
                    >
                        <span className="flex w-full items-start gap-2 p-5 pb-2 lg:p-6 lg:pb-2">
                            <span className="min-w-0 flex-1">
                                <span
                                    className={`display block font-semibold leading-snug ${index < 2 ? "text-xl" : "text-lg"}`}
                                >
                                    {title}
                                </span>
                                <span className="mt-1 block text-balance text-muted">{summary}</span>
                            </span>
                            <span className="sr-only">{openLabel}</span>
                            <svg viewBox="0 0 28 28" aria-hidden="true" className="tile-open size-7 shrink-0">
                                <circle cx={14} cy={14} r={14} />
                                <path
                                    d="M12 9L17 14L12 19"
                                    fill="none"
                                    strokeWidth={2}
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </span>
                        <svg viewBox="0 0 320 150" aria-hidden="true" className="art tile-art mt-auto block w-full">
                            {WORK_ART[id]}
                        </svg>
                    </button>
                </li>
            ))}
        </ul>
    );
}

export function WorkRows({ items, openLabel, onOpen }: WorkListProps) {
    return (
        <ul className="reveal mt-6 overflow-hidden rounded-3xl bg-card">
            {items.map(({ id, title, summary }) => (
                <li key={id} className="group">
                    <button
                        type="button"
                        aria-haspopup="dialog"
                        className="row block w-full pl-5 text-left transition-colors [outline-offset:-3px] hover:bg-fill/50 active:bg-fill"
                        onClick={(event) => {
                            event.currentTarget.focus();
                            onOpen(id);
                        }}
                    >
                        <span className="flex min-h-[4.5rem] items-center gap-4 border-b border-line/60 py-3 pr-5 group-last:border-b-0">
                            <span className="min-w-0 flex-1">
                                <span className="block font-semibold">{title}</span>
                                <span className="block text-sm text-muted">{summary}</span>
                            </span>
                            <span className="sr-only">{openLabel}</span>
                            <Chevron />
                        </span>
                    </button>
                </li>
            ))}
        </ul>
    );
}
