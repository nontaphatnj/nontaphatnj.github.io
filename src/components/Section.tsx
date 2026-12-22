import type { ReactNode } from "react";

interface SectionProps {
    id: string;
    title: string;
    intro?: string;
    children: ReactNode;
}

export function Section({ id, title, intro, children }: SectionProps) {
    return (
        <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-32 py-16 md:scroll-mt-24 md:py-24">
            <div className="reveal">
                <h2
                    id={`${id}-title`}
                    className="display text-[clamp(2rem,6vw,3.5rem)] font-semibold leading-tight tracking-[-0.02em]"
                >
                    {title}
                </h2>
                {intro && <p className="mt-3 max-w-2xl text-lg text-muted md:text-xl">{intro}</p>}
            </div>
            <div className="mt-10">{children}</div>
        </section>
    );
}
