import { useEffect, useLayoutEffect, useRef, useState } from "react";

const storageKey = "rp-display-v1";
const themes = ["Light", "Dark", "System"] as const;
const sizes = ["Small", "Default", "Large"] as const;
type Preferences = {
    theme: typeof themes[number];
    size: typeof sizes[number];
    contrast: boolean;
    motion: boolean;
};
const defaults: Preferences = { theme: "Light", size: "Default", contrast: false, motion: false };

function readPreferences(): Preferences {
    try {
        const value = JSON.parse(localStorage.getItem(storageKey) || "{}");
        return {
            theme: themes.includes(value.theme) ? value.theme : defaults.theme,
            size: sizes.includes(value.size) ? value.size : defaults.size,
            contrast: value.contrast === true,
            motion: value.motion === true,
        };
    } catch {
        return defaults;
    }
}

function useMedia(query: string) {
    const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
    useEffect(() => {
        const media = window.matchMedia(query);
        const sync = () => setMatches(media.matches);
        sync();
        media.addEventListener("change", sync);
        return () => media.removeEventListener("change", sync);
    }, [query]);
    return matches;
}

export function DisplaySettings({ closeMenu }: { closeMenu: () => void }) {
    const dialog = useRef<HTMLDialogElement>(null);
    const [prefs, setPrefs] = useState(readPreferences);
    const [temporary, setTemporary] = useState(false);
    const systemDark = useMedia("(prefers-color-scheme: dark)");
    const systemMotion = useMedia("(prefers-reduced-motion: reduce)");
    const dark = prefs.theme === "Dark" || (prefs.theme === "System" && systemDark);
    const reduce = systemMotion || prefs.motion;

    useLayoutEffect(() => {
        const root = document.documentElement;
        root.dataset.rpTheme = dark ? "dark" : "light";
        root.dataset.rpSize = prefs.size;
        root.toggleAttribute("data-rp-contrast", prefs.contrast);
        root.toggleAttribute("data-rp-reduce", reduce);
        return () => {
            for (const key of ["rpTheme", "rpSize", "rpContrast", "rpReduce"]) delete root.dataset[key];
        };
    }, [dark, prefs.size, prefs.contrast, reduce]);

    useLayoutEffect(() => {
        const video = document.querySelector<HTMLVideoElement>(".hero-video-embed");
        if (!video) return;
        video.autoplay = !reduce;
        if (reduce) video.pause();
    }, [reduce]);

    useEffect(() => {
        const sync = (event: StorageEvent) => {
            if (event.key === storageKey || event.key === null) setPrefs(readPreferences());
        };
        window.addEventListener("storage", sync);
        return () => window.removeEventListener("storage", sync);
    }, []);

    function update(change: Partial<Preferences>) {
        const next = { ...prefs, ...change };
        setPrefs(next);
        try {
            localStorage.setItem(storageKey, JSON.stringify(next));
            setTemporary(false);
        } catch {
            setTemporary(true);
        }
    }

    return (
        <>
            <button type="button" className="display-trigger" title="Display settings" aria-label="Display settings"
                aria-haspopup="dialog" onClick={() => { closeMenu(); dialog.current?.showModal(); }}>
                <svg width="24" height="24" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                    <circle cx="12" cy="12" r="10" />
                    <circle cx="12" cy="6.5" r="1.4" fill="currentColor" stroke="none" />
                    <path d="M6 9l6 1 6-1m-6 1v3m-3 5 3-5 3 5" />
                </svg>
            </button>
            <dialog className="display-panel" ref={dialog} aria-labelledby="display-title"
                onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
                <div>
                    <header>
                        <h2 id="display-title">Display settings</h2>
                        <button type="button" aria-label="Close display settings" onClick={() => dialog.current?.close()}>×</button>
                    </header>
                    <fieldset>
                        <legend>Appearance</legend>
                        <div>
                            {themes.map((theme, i) => (
                                <button type="button" key={theme} aria-pressed={prefs.theme === theme} onClick={() => update({ theme })}>
                                    <svg width="21" height="21" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7" fill="none" strokeLinecap="round" strokeLinejoin="round">
                                        <path d={[
                                            "M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1",
                                            "M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z",
                                            "M3 4h18v13H3zM12 17v3m-4 0h8",
                                        ][i]} />
                                    </svg>
                                    {theme}
                                </button>
                            ))}
                        </div>
                    </fieldset>
                    <fieldset>
                        <legend>Text size</legend>
                        <div>
                            {sizes.map((size, i) => (
                                <button type="button" key={size} aria-label={size + " text size"} aria-pressed={prefs.size === size}
                                    onClick={() => update({ size })}>{["A−", "A", "A+"][i]}</button>
                            ))}
                        </div>
                    </fieldset>
                    <label>High contrast<input type="checkbox" checked={prefs.contrast} onChange={e => update({ contrast: e.target.checked })} /></label>
                    <label>Reduce motion<input type="checkbox" checked={reduce} disabled={systemMotion} onChange={e => update({ motion: e.target.checked })} /></label>
                    {systemMotion && <small>Reduced motion is enabled on your device.</small>}
                    {temporary && <small role="status">Your browser could not save these settings.</small>}
                    <button className="display-reset" type="button" onClick={() => update(defaults)}>Reset to defaults</button>
                </div>
            </dialog>
        </>
    );
}
