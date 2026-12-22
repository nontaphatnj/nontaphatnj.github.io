import { useState } from "react";
import { Sheet } from "@/components/Sheet";
import { en } from "@/content/en";
import { th } from "@/content/th";
import { useLanguage } from "@/utils/hooks/useLanguage";
import { Contact } from "./Contact";
import { Hero } from "./Hero";
import { History } from "./History";
import { Lessons } from "./Lessons";
import { Skills } from "./Skills";
import { TopBar } from "./TopBar";
import { WorkDetail } from "./WorkDetail";
import "./art/art.css";
import "./landing.css";

export function Landing() {
    const [language, setLanguage] = useLanguage();
    // Only the id is kept, so an open sheet follows the language. It stays set while the sheet moves away.
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [sheetOpen, setSheetOpen] = useState(false);
    const [paused, setPaused] = useState(false);
    const content = language === "th" ? th : en;
    const { ui } = content;
    const selected = content.history.chapters
        .flatMap((chapter) => chapter.items)
        .find((item) => item.id === selectedId);

    const openSheet = (id: string) => {
        setSelectedId(id);
        setSheetOpen(true);
    };

    return (
        <div data-paused={paused}>
            <a
                href="#main"
                className="sr-only z-20 rounded-full bg-card font-semibold text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:px-5 focus:py-3"
            >
                {ui.skipToContent}
            </a>
            <TopBar content={content} language={language} onLanguageChange={setLanguage} />
            <main id="main" tabIndex={-1} className="mx-auto max-w-5xl px-5 focus:outline-none sm:px-8">
                <Hero content={content} paused={paused} onPausedChange={setPaused} />
                <History content={content} onOpen={openSheet} />
                <Lessons content={content} />
                <Skills content={content} />
                <Contact content={content} />
            </main>
            <Sheet
                open={sheetOpen}
                title={selected?.title ?? ""}
                closeLabel={ui.close}
                onClose={() => setSheetOpen(false)}
            >
                {selected && <WorkDetail item={selected} ui={ui} />}
            </Sheet>
        </div>
    );
}
