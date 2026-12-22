import { Section } from "@/components/Section";
import type { Content } from "@/content/types";

export function Skills({ content: { skills } }: { content: Content }) {
    return (
        <Section id="skills" title={skills.title} intro={skills.intro}>
            <dl className="reveal divide-y divide-line/60 rounded-3xl bg-card px-5 md:px-8">
                {skills.groups.map((group) => (
                    <div key={group.title} className="py-5 md:grid md:grid-cols-[12rem_1fr] md:items-center md:py-6">
                        <dt className="font-semibold">{group.title}</dt>
                        <dd className="mt-3 md:mt-0">
                            <ul className="flex flex-wrap gap-2">
                                {group.skills.map((skill) => (
                                    <li
                                        key={skill}
                                        className="rounded-full bg-fill px-4 py-1.5 transition-colors duration-300 hover:bg-ink hover:text-page"
                                    >
                                        {skill}
                                    </li>
                                ))}
                            </ul>
                        </dd>
                    </div>
                ))}
            </dl>
        </Section>
    );
}
