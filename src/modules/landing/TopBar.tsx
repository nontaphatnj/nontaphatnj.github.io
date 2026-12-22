import { LanguageSwitch } from "@/components/LanguageSwitch";
import { ThemeButton } from "@/components/ThemeButton";
import type { Content, Language } from "@/content/types";
import { useActiveSection } from "./hooks/useActiveSection";

const SECTIONS = ["history", "lessons", "skills", "contact"] as const;

interface TopBarProps {
    content: Content;
    language: Language;
    onLanguageChange: (language: Language) => void;
}

export function TopBar({ content, language, onLanguageChange }: TopBarProps) {
    const active = useActiveSection(SECTIONS);
    return (
        <header className="sticky top-0 z-10 bg-page/75 backdrop-blur-xl backdrop-saturate-150">
            <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-2 px-5 py-2 sm:px-8">
                <a href="#main" className="mr-auto flex min-h-11 items-center font-semibold">
                    {content.hero.name}
                </a>
                <nav className="order-last w-full min-w-0 overflow-x-auto md:order-none md:w-auto">
                    <ul className="relative flex p-1">
                        <li aria-hidden="true" className="nav-pill rounded-full bg-fill" />
                        {SECTIONS.map((section) => (
                            <li key={section}>
                                <a
                                    href={`#${section}`}
                                    aria-current={active === section ? "true" : undefined}
                                    className="nav-link relative flex min-h-11 min-w-11 items-center justify-center whitespace-nowrap rounded-full px-3 text-sm text-muted transition-colors hover:text-ink aria-[current]:text-ink"
                                >
                                    {content.ui.nav[section]}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
                <div className="flex items-center md:gap-1">
                    <ThemeButton label={content.ui.themeLabel} />
                    <LanguageSwitch value={language} label={content.ui.languageLabel} onChange={onLanguageChange} />
                </div>
            </div>
        </header>
    );
}
