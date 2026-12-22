import { useSyncExternalStore } from "react";

function subscribe(onChange: () => void) {
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
}

/** Read only from the URL hash, so these values are never part of the site. */
export function usePrivateContact() {
    const hash = useSyncExternalStore(
        subscribe,
        () => window.location.hash,
        () => "",
    );
    // A typed "+" must stay a "+", not turn into a space.
    const params = new URLSearchParams(hash.slice(1).replaceAll("+", "%2B"));
    return { phone: params.get("phone"), line: params.get("line") };
}
