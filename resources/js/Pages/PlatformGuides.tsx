import { useState } from "react";

const guides = [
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
            "Select your child’s supervised account and open the YouTube content settings.",
            "Compare Explore, Explore more and Most of YouTube. Choose a level and review the recommendations together.",
        ],
    },
    {
        name: "Netflix", title: "Set a profile’s maturity rating",
        url: "https://help.netflix.com/en/node/114276/",
        steps: [
            "In a browser, open your Netflix Account and select Profiles.",
            "Choose your child’s profile, open Viewing Restrictions and verify your account if prompted.",
            "Choose the highest maturity rating you want to allow, add any specific titles to block and save.",
        ],
    },
];

export function PlatformGuides() {
    const [active, select] = useState(0);
    const [done, setDone] = useState<string[]>([]);
    const guide = guides[active];
    const completed = guide.steps.filter(step => done.includes(step)).length;
    return (
        <section className="portal-section section-shell rp-explorer">
            <div className="portal-section-heading">
                <h2>Which app does your family use?</h2>
                <p>Follow along in the app. These checklists only track your progress while this page is open. Menus may vary by device and account.</p>
            </div>
            <div className="rp-choices" role="group" aria-label="Choose a platform">
                {guides.map(({ name }, i) => <button key={name} aria-pressed={active === i} onClick={() => select(i)}>{name}</button>)}
            </div>
            <div className="rp-feature" key={guide.name}>
                <div className="rp-story">
                    <span className="section-eyebrow">{guide.name}</span>
                    <h3>{guide.title}</h3>
                    <progress aria-label="Guide progress" value={completed} max={guide.steps.length} />
                    <p aria-live="polite">{completed} of {guide.steps.length} steps complete</p>
                    <a className="home-summary-link" href={guide.url} target="_blank" rel="noreferrer">Official {guide.name} guide ↗</a>
                </div>
                <div className="rp-checks">
                    {guide.steps.map(step => (
                        <label key={step}>
                            <input type="checkbox" checked={done.includes(step)} onChange={() => setDone(prev => prev.includes(step) ? prev.filter(item => item !== step) : [...prev, step])} />
                            {step}
                        </label>
                    ))}
                </div>
            </div>
        </section>
    );
}
