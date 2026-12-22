import type { ReactNode } from "react";

export function Section({ title, children }: { title: string; children: ReactNode }) {
    return (
        <section className="mt-[0.95em]">
            <h2 className="mb-[0.4em] break-after-avoid border-b border-neutral-300 pb-[0.2em] text-[1.15em] font-bold text-[#c2410c]">
                {title}
            </h2>
            {children}
        </section>
    );
}
