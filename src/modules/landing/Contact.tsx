import { ButtonLink } from "@/components/ButtonLink";
import { EMAIL, GITHUB_LABEL, GITHUB_URL } from "@/content/contact";
import type { Content } from "@/content/types";

export function Contact({ content: { contact, ui } }: { content: Content }) {
    return (
        <section id="contact" aria-labelledby="contact-title" className="scroll-mt-32 py-16 md:scroll-mt-24 md:py-24">
            <div className="reveal rounded-[2rem] bg-card px-5 py-14 text-center md:py-20">
                <h2
                    id="contact-title"
                    className="display text-[clamp(2.5rem,8vw,5rem)] font-semibold leading-tight tracking-[-0.03em]"
                >
                    {contact.title}
                </h2>
                <p className="mt-2 text-lg text-muted md:text-xl">{contact.line}</p>
                <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
                    <ButtonLink primary href={`mailto:${EMAIL}`}>
                        {ui.email}
                    </ButtonLink>
                    <ButtonLink href="./resume.html">{ui.viewResume}</ButtonLink>
                    <ButtonLink href="./resume.pdf" download>
                        {ui.downloadPdf}
                    </ButtonLink>
                    <ButtonLink href={GITHUB_URL} target="_blank" rel="noreferrer">
                        GitHub
                        <span className="sr-only">
                            {" "}
                            {GITHUB_LABEL} ({ui.opensNewTab})
                        </span>
                    </ButtonLink>
                </div>
                <p className="mt-6 break-all text-muted">{EMAIL}</p>
            </div>
        </section>
    );
}
