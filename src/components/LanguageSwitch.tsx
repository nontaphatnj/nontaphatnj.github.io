import type { Language } from "@/content/types";

const OPTIONS: { value: Language; label: string }[] = [
    { value: "en", label: "EN" },
    { value: "th", label: "ไทย" },
];

interface LanguageSwitchProps {
    value: Language;
    label: string;
    onChange: (language: Language) => void;
}

export function LanguageSwitch({ value, label, onChange }: LanguageSwitchProps) {
    return (
        <fieldset className="shrink-0">
            <legend className="sr-only">{label}</legend>
            <div className="relative grid grid-cols-2 rounded-full bg-fill p-0.5">
                <span
                    aria-hidden="true"
                    className={`absolute inset-y-0.5 left-0.5 w-[calc(50%-2px)] rounded-full bg-card shadow transition-transform duration-300 ease-out ${value === "th" ? "translate-x-full" : ""}`}
                />
                {OPTIONS.map((option) => (
                    <label key={option.value} className="relative cursor-pointer">
                        <input
                            type="radio"
                            name="language"
                            className="peer sr-only"
                            checked={value === option.value}
                            onChange={() => onChange(option.value)}
                        />
                        <span
                            lang={option.value}
                            className="flex min-h-10 min-w-12 items-center justify-center rounded-full px-3 text-sm font-semibold text-muted transition-colors peer-checked:text-ink peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-accent"
                        >
                            {option.label}
                        </span>
                    </label>
                ))}
            </div>
        </fieldset>
    );
}
