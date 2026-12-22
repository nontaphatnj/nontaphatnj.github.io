import { useEffect, useRef, type ReactNode } from "react";
import "./sheet.css";

interface SheetProps {
    open: boolean;
    title: string;
    closeLabel: string;
    onClose: () => void;
    children: ReactNode;
}

export function Sheet({ open, title, closeLabel, onClose, children }: SheetProps) {
    const ref = useRef<HTMLDialogElement>(null);
    const body = useRef<HTMLDivElement>(null);
    // A text selection dragged out of the sheet must not count as a backdrop click.
    const pressedBackdrop = useRef(false);

    useEffect(() => {
        const dialog = ref.current;
        if (!dialog) return;
        if (open && !dialog.open) {
            dialog.showModal();
            body.current?.scrollTo({ top: 0, behavior: "instant" });
        }
        if (!open && dialog.open) dialog.close();
    }, [open]);

    return (
        <dialog
            ref={ref}
            aria-labelledby="sheet-title"
            className="sheet m-0 mt-auto max-h-[90dvh] w-full max-w-full flex-col overflow-hidden rounded-t-3xl bg-card p-0 text-ink shadow-2xl open:flex sm:m-auto sm:max-w-2xl sm:rounded-3xl"
            onClose={onClose}
            onPointerDown={(event) => (pressedBackdrop.current = event.target === ref.current)}
            onClick={(event) => {
                if (pressedBackdrop.current && event.target === ref.current) ref.current?.close();
            }}
        >
            <div className="flex items-start gap-4 border-b border-line px-5 py-4 sm:px-8">
                {title && (
                    <h2 id="sheet-title" className="display min-w-0 flex-1 self-center text-2xl font-bold">
                        {title}
                    </h2>
                )}
                <button
                    type="button"
                    className="min-h-11 min-w-11 shrink-0 rounded-full bg-fill px-4 text-sm font-semibold"
                    onClick={() => ref.current?.close()}
                >
                    {closeLabel}
                </button>
            </div>
            <div
                ref={body}
                tabIndex={0}
                className="min-h-0 overflow-y-auto overscroll-contain px-5 pb-8 pt-5 [outline-offset:-3px] sm:px-8"
            >
                {children}
            </div>
        </dialog>
    );
}
