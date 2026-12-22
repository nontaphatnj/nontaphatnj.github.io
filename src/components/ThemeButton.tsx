import { toggleTheme } from "@/utils/theme";

/** Both icons are in the page and CSS shows one, so the button is right before React starts. */
export function ThemeButton({ label }: { label: string }) {
    return (
        <button
            type="button"
            aria-label={label}
            title={label}
            className="press flex size-11 shrink-0 items-center justify-center rounded-full text-muted transition-colors hover:text-ink"
            onClick={toggleTheme}
        >
            <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="size-5"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <path className="theme-moon" d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
                <path
                    className="theme-sun"
                    d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"
                />
            </svg>
        </button>
    );
}
