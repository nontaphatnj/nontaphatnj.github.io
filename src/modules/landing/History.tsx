import { Section } from "@/components/Section";
import type { Content } from "@/content/types";
import { WORK_ART } from "./art/workArt";
import { WorkRows, WorkTiles } from "./WorkTiles";

interface HistoryProps {
    content: Content;
    onOpen: (id: string) => void;
}

export function History({ content: { history, ui }, onOpen }: HistoryProps) {
    return (
        <Section id="history" title={history.title} intro={history.intro}>
            <div className="relative">
                {/* One line for all jobs, from the first dot down. */}
                <span
                    aria-hidden="true"
                    className="track-line absolute bottom-0 left-0 top-3 w-0.5 [--color:var(--line)]"
                />
                <span
                    aria-hidden="true"
                    className="track-line track absolute bottom-0 left-0 top-3 w-0.5 [--color:var(--accent)]"
                />
                <ol>
                    {history.chapters.map((chapter) => {
                        const WorkList = chapter.items.every((item) => item.id in WORK_ART) ? WorkTiles : WorkRows;
                        return (
                            <li key={chapter.id} className="relative pb-20 pl-6 last:pb-0 md:pl-12">
                                <span
                                    aria-hidden="true"
                                    className="track-dot absolute -left-[5px] top-1.5 size-3 rounded-full"
                                />
                                <div className="reveal">
                                    <p className="font-semibold text-muted">{chapter.period}</p>
                                    <h3 className="display mt-1 text-3xl font-semibold tracking-tight md:text-4xl">
                                        {chapter.place}
                                    </h3>
                                    <p className="mt-2 max-w-2xl text-lg text-muted">
                                        <span className="font-semibold text-ink">{chapter.role}.</span> {chapter.intro}
                                    </p>
                                </div>
                                <WorkList items={chapter.items} openLabel={ui.openDetails} onOpen={onOpen} />
                            </li>
                        );
                    })}
                </ol>
            </div>
        </Section>
    );
}
