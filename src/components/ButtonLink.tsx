import type { AnchorHTMLAttributes } from "react";

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
    primary?: boolean;
}

export function ButtonLink({ primary, ...props }: ButtonLinkProps) {
    const tone = primary ? "bg-ink text-page" : "bg-fill text-ink";
    return (
        <a
            {...props}
            className={`inline-flex min-h-12 items-center justify-center rounded-full px-6 py-2 text-center font-semibold press hover:brightness-95 ${tone}`}
        />
    );
}
