import { ButtonLink } from "@/components/ButtonLink";
import { EMAIL } from "@/content/contact";
import type { Content } from "@/content/types";

interface HeroProps {
    content: Content;
    paused: boolean;
    onPausedChange: (paused: boolean) => void;
}

export function Hero({ content: { hero, ui }, paused, onPausedChange }: HeroProps) {
    return (
        <div className="hero relative flex min-h-[78svh] flex-col items-center justify-center py-16 text-center">
            <h1 className="display enter text-[clamp(3.25rem,11vw,7.5rem)] font-semibold leading-[1.04] tracking-[-0.03em]">
                {hero.name}
            </h1>
            <p className="display enter mt-2 text-[clamp(1.375rem,3.4vw,2.125rem)] font-semibold text-accent [--delay:0.08s]">
                {hero.role}
            </p>
            <p className="enter mt-4 max-w-xl text-balance text-lg text-muted md:text-xl [--delay:0.16s]">
                <span className="block text-balance text-ink">{hero.line}</span>
                <span className="block text-balance">{hero.note}</span>
            </p>
            <div className="enter mt-7 flex flex-wrap justify-center gap-3 [--delay:0.24s]">
                <ButtonLink primary href="./resume.html">
                    {ui.viewResume}
                </ButtonLink>
                <ButtonLink href={`mailto:${EMAIL}`}>{ui.email}</ButtonLink>
            </div>
            <button
                type="button"
                aria-label={paused ? ui.playMotion : ui.pauseMotion}
                className="press absolute bottom-3 right-0 flex size-11 shrink-0 items-center justify-center rounded-full bg-fill text-ink motion-reduce:hidden"
                onClick={() => onPausedChange(!paused)}
            >
                <svg viewBox="0 0 16 16" aria-hidden="true" className="size-4" fill="currentColor">
                    <path d={paused ? "M4 2.5v11l9.5-5.5z" : "M3.5 2.5h3v11h-3zM9.5 2.5h3v11h-3z"} />
                </svg>
            </button>
        </div>
    );
}
