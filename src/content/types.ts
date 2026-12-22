export type Language = "en" | "th";

export interface WorkItem {
    id: string;
    title: string;
    summary: string;
    problem: string;
    did: string[];
    tech: string[];
    /** Short steps for the simple flow drawing. */
    flow?: string[];
}

export interface Chapter {
    id: string;
    period: string;
    place: string;
    role: string;
    intro: string;
    items: WorkItem[];
}

export interface Lesson {
    title: string;
    body: string;
}

export interface SkillGroup {
    title: string;
    skills: string[];
}

export interface Content {
    ui: {
        nav: { history: string; lessons: string; skills: string; contact: string };
        languageLabel: string;
        themeLabel: string;
        skipToContent: string;
        problem: string;
        did: string;
        tech: string;
        flow: string;
        close: string;
        openDetails: string;
        viewResume: string;
        downloadPdf: string;
        email: string;
        opensNewTab: string;
        pauseMotion: string;
        playMotion: string;
    };
    hero: { name: string; role: string; line: string; note: string };
    history: { title: string; intro: string; chapters: Chapter[] };
    lessons: { title: string; intro: string; items: Lesson[] };
    skills: { title: string; intro: string; groups: SkillGroup[] };
    contact: { title: string; line: string };
}
