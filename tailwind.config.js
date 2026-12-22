/** @type {import('tailwindcss').Config} */
export default {
    content: ["./src/**/*.{ts,tsx}"],
    theme: {
        extend: {
            colors: {
                page: "rgb(var(--page) / <alpha-value>)",
                card: "rgb(var(--card) / <alpha-value>)",
                fill: "rgb(var(--fill) / <alpha-value>)",
                line: "rgb(var(--line) / <alpha-value>)",
                ink: "rgb(var(--ink) / <alpha-value>)",
                muted: "rgb(var(--muted) / <alpha-value>)",
                accent: "rgb(var(--accent) / <alpha-value>)",
            },
        },
    },
};
