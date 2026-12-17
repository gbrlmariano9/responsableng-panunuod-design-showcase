import { useState } from "react";

export const guides = [
    {
        name: "Facebook", title: "Review Teen Account privacy",
        url: "https://about.fb.com/news/2025/04/introducing-new-built-in-restrictions-instagram-teen-accounts-expanding-facebook-messenger/",
        steps: [
            "With your teen, open Facebook’s Settings & privacy and go to Settings.",
            "Under Audience and visibility, check who can see future posts and stories. Choose Friends for a smaller audience.",
            "Review who can send friend requests and check Messenger’s message delivery settings together.",
        ],
    },
    {
        name: "YouTube", title: "Choose a supervised viewing level",
        url: "https://support.google.com/youtube/answer/13877231?hl=en",
        steps: [
            "Sign in as the parent and open Family Center from your YouTube settings.",
            "Select your child’s supervised account and choose Edit beside Content Settings.",
            "Compare Explore, Explore more and Most of YouTube. Choose a level and review the recommendations together.",
        ],
    },
    {
        name: "Netflix", title: "Set a profile’s maturity rating",
        url: "https://help.netflix.com/en/node/114276/",
        steps: [
            "In a browser, open your Netflix Account and select Profiles.",
            "Select Adjust parental controls, choose your child’s profile and verify your identity.",
            "Set the Profile Maturity Rating to the highest level you want to allow and save.",
        ],
    },
];

export function PlatformGuides() {
    const [active, select] = useState(() => Math.max(0,
        guides.findIndex(guide => window.location.hash === "#" + guide.name.toLowerCase())
    ));
    const [done, setDone] = useState<string[]>([]);
    const guide = guides[active];
    const pdf = `/guides/${guide.name.toLowerCase()}-parental-controls.pdf`;
    const completed = guide.steps.filter(step => done.includes(step)).length;
    return (
        <section id={guide.name.toLowerCase()} className="portal-section section-shell family-guides" data-platform={guide.name}>
            <div className="portal-section-heading mx-auto text-center">
                <h2>Which app does your family use?</h2>
                <p>Select the apps, streaming services, and digital platforms your family regularly uses.</p>
                <p className="pt-3">Follow the step-by-step guides to enable parental controls, set age restrictions, filter inappropriate content, manage screen time, restrict app access, and keep children safe online.</p>
            </div>
            <div className="rp-choices" role="group" aria-label="Choose a platform">
                {guides.map(({ name }, i) => (
                    <button key={name} aria-pressed={active === i} onClick={() => select(i)}>
                        <span aria-hidden="true">{name === "YouTube" ? "▶" : name === "Facebook" ? "f" : "N"}</span>
                        {name}
                    </button>
                ))}
            </div>
            <div className="rp-feature" key={guide.name}>
                <div className="rp-story">
                    <span className="section-eyebrow">{guide.name} · Family checklist</span>
                    <h3>{guide.title}</h3>
                    <div className="guide-downloads">
                        <a href={pdf} download aria-label={`Download ${guide.name} RP checklist PDF`}>
                            <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5" />
                            </svg>
                            Download PDF
                        </a>
                        <a href={pdf} target="_blank" rel="noreferrer" aria-label={`Preview ${guide.name} RP checklist PDF`}>Preview ↗</a>
                    </div>
                    <p>One-page RP checklist · Printable A4</p>
                    <a className="home-summary-link" href={guide.url} target="_blank" rel="noreferrer">Official {guide.name} guide ↗</a>
                </div>
                <div className="rp-checks">
                    <div className="guide-status">
                        <strong aria-live="polite">{completed} of {guide.steps.length} steps complete</strong>
                        <button type="button" disabled={!completed} onClick={() => setDone(prev => prev.filter(step => !guide.steps.includes(step)))}>Reset</button>
                    </div>
                    <progress aria-label="Guide progress" value={completed} max={guide.steps.length} />
                    {guide.steps.map((step, i) => (
                        <label key={step}>
                            <input type="checkbox" checked={done.includes(step)} onChange={() => setDone(prev => prev.includes(step) ? prev.filter(item => item !== step) : [...prev, step])} />
                            <span><strong>Step {i + 1}</strong>{step}</span>
                        </label>
                    ))}
                </div>
            </div>
        </section>
    );
}
