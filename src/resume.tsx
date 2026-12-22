import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { ResumePage } from "@/modules/resume/ResumePage";
import "@/styles.css";
import "@/modules/resume/resume.css";

const root = document.getElementById("root")!;
const app = (
    <StrictMode>
        <ResumePage />
    </StrictMode>
);

if (root.hasChildNodes()) {
    hydrateRoot(root, app);
} else {
    createRoot(root).render(app);
}
