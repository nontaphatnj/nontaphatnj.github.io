import { renderToString } from "react-dom/server";
import { EMAIL, GITHUB_URL } from "@/content/contact";
import { en } from "@/content/en";
import { Landing } from "@/modules/landing/Landing";
import { ResumePage } from "@/modules/resume/ResumePage";

export const pages = [
    { file: "index.html", path: "", type: "profile", render: () => renderToString(<Landing />) },
    { file: "resume.html", path: "resume.html", type: "article", render: () => renderToString(<ResumePage />) },
];

export const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: en.hero.name,
    jobTitle: en.hero.role,
    description: en.hero.line,
    email: `mailto:${EMAIL}`,
    sameAs: [GITHUB_URL],
    worksFor: { "@type": "Organization", name: "NIPA Cloud" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "Silpakorn University" },
    knowsAbout: en.skills.groups.flatMap((group) => group.skills),
};
