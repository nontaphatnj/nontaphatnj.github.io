import { Section } from "@/components/Section";
import type { Content } from "@/content/types";

export function Lessons({ content: { lessons } }: { content: Content }) {
    return (
        <Section id="lessons" title={lessons.title} intro={lessons.intro}>
            <ul className="space-y-10 md:space-y-14">
                {lessons.items.map((lesson) => (
                    <li key={lesson.title} className="lit md:grid md:grid-cols-[3fr_2fr] md:items-baseline md:gap-10">
                        <h3 className="display text-[clamp(1.75rem,4.4vw,3rem)] font-semibold leading-[1.1] tracking-tight">
                            {lesson.title}
                        </h3>
                        <p className="mt-2 text-lg text-muted">{lesson.body}</p>
                    </li>
                ))}
            </ul>
        </Section>
    );
}
