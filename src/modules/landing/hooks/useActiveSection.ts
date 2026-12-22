import { useEffect, useState } from "react";

/** The id of the section that crosses the middle of the screen. */
export function useActiveSection(ids: readonly string[]) {
    const [active, setActive] = useState<string | null>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                for (const { isIntersecting, target } of entries) {
                    setActive((current) => {
                        if (isIntersecting) return target.id;
                        return current === target.id ? null : current;
                    });
                }
            },
            { rootMargin: "-50% 0px -50% 0px" },
        );
        for (const id of ids) {
            const section = document.getElementById(id);
            if (section) observer.observe(section);
        }
        return () => observer.disconnect();
    }, [ids]);

    return active;
}
