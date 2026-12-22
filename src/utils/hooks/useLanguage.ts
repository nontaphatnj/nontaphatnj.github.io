import { useEffect, useState } from "react";
import type { Language } from "@/content/types";

const STORAGE_KEY = "language";

export function useLanguage() {
    const [language, setLanguage] = useState<Language>("en");

    // Read after mount, so the first render matches the prerendered HTML.
    useEffect(() => {
        try {
            if (localStorage.getItem(STORAGE_KEY) === "th") setLanguage("th");
        } catch {
            // Storage can be blocked; the page stays in English.
        }
    }, []);

    useEffect(() => {
        document.documentElement.lang = language;
    }, [language]);

    const changeLanguage = (next: Language) => {
        setLanguage(next);
        try {
            localStorage.setItem(STORAGE_KEY, next);
        } catch {
            // Storage can be blocked; the choice then lasts for this visit only.
        }
    };

    return [language, changeLanguage] as const;
}
