import { EMAIL, GITHUB_LABEL, GITHUB_URL, PORTFOLIO_LABEL, PORTFOLIO_URL } from "@/content/contact";
import { en } from "@/content/en";
import { resume } from "@/content/resume";
import type { Chapter } from "@/content/types";
import { Entry, EntryHeading } from "@/modules/resume/components/Entry";
import { Section } from "@/modules/resume/components/Section";
import { usePrivateContact } from "@/modules/resume/usePrivateContact";

const WORK_IDS = ["nipa", "virtualmed", "know-raise"];
const EDUCATION_ID = "silpakorn";

const chapter = (id: string): Chapter => en.history.chapters.find((item) => item.id === id)!;

export function ResumePage() {
    const { phone, line } = usePrivateContact();
    const { hero, skills, ui } = en;
    const education = chapter(EDUCATION_ID);

    return (
        <>
            <nav className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-300 px-5 py-3 text-sm print:hidden">
                <a href="./index.html" className="underline">
                    Back to portfolio
                </a>
                <a href="./resume.pdf" download className="rounded-full bg-black px-4 py-1.5 text-white">
                    {ui.downloadPdf}
                </a>
            </nav>
            <main className="mx-auto max-w-[210mm] break-words p-5 text-sm leading-[1.42] sm:px-[14mm] sm:py-[12mm] sm:text-[10.5pt] print:max-w-none print:p-0 print:text-[10.5pt] print:leading-[1.33]">
                <header>
                    <h1 className="text-[2.4em] font-bold leading-none tracking-tight">{hero.name}</h1>
                    <p className="mt-[0.3em] text-[1.4em] font-bold leading-tight text-[#c2410c]">{hero.role}</p>
                    <p className="mt-[0.6em] text-neutral-600">
                        {phone && `${phone} | `}
                        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                        {" | "}
                        <a href={PORTFOLIO_URL}>{PORTFOLIO_LABEL}</a>
                        {" | "}
                        <a href={GITHUB_URL}>{GITHUB_LABEL}</a>
                        {line && ` | LINE: ${line}`}
                    </p>
                    <p className="mt-[0.7em]">{resume.summary}</p>
                </header>

                <Section title="Experience">
                    {WORK_IDS.map(chapter).map(({ id, role, place, period }) => (
                        <Entry key={id} role={role} place={place} period={period} {...resume.work[id]} />
                    ))}
                </Section>

                <Section title="Skills">
                    {skills.groups.map((group) => (
                        <p key={group.title} className="break-inside-avoid">
                            <strong>{group.title}:</strong> {group.skills.join(", ")}
                        </p>
                    ))}
                </Section>

                <Section title="Education">
                    <EntryHeading role={education.role} place={education.place} period={education.period} />
                    <p>{resume.thesis}</p>
                </Section>
            </main>
        </>
    );
}
