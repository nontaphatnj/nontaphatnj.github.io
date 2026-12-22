import { createRoot, hydrateRoot } from "react-dom/client";
import { Landing } from "@/modules/landing/Landing";
import "@/styles.css";

const root = document.getElementById("root");
if (root?.hasChildNodes()) hydrateRoot(root, <Landing />);
else if (root) createRoot(root).render(<Landing />);
