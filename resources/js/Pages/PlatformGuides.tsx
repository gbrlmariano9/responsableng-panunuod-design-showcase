import { useState } from "react";

export const guides = [
    {
        name: "Facebook", slug: "facebook", hasPdf: true, title: "Review Teen Account privacy",
        url: "https://about.fb.com/news/2025/04/introducing-new-built-in-restrictions-instagram-teen-accounts-expanding-facebook-messenger/",
        steps: [
            "With your teen, open Facebook’s Settings & privacy and go to Settings.",
            "Under Audience and visibility, check who can see future posts and stories. Choose Friends for a smaller audience.",
            "Review who can send friend requests and check Messenger’s message delivery settings together.",
        ],
    },
    {
        name: "Instagram", slug: "instagram", title: "Set a daily time limit",
        url: "https://about.fb.com/news/2024/09/instagram-teen-accounts/",
        steps: [
            "Open the menu on your Instagram profile and find Family Center or Supervision.",
            "Invite your teen to connect their account. Ask them to accept the invitation in Instagram.",
            "Select your teen in Family Center and set a daily limit together. Review the limit after a week.",
        ],
    },
    {
        name: "TikTok", slug: "tiktok", title: "Link accounts with Family Pairing",
        url: "https://support.tiktok.com/en/safety-hc/account-and-user-safety/family-pairing",
        steps: [
            "On both devices, open TikTok, tap Profile, then open the menu and choose Settings and privacy.",
            "Select Family Pairing. Choose Parent on your device and Teen on your teen’s device, then follow the prompts to link accounts.",
            "On your device, select your teen in Family Pairing and choose a daily screen time limit together.",
        ],
    },
    {
        name: "Messenger", slug: "messenger", title: "Review who can contact your teen",
        url: "https://about.fb.com/news/2023/06/parental-supervision-and-teen-time-management-on-metas-apps/",
        steps: [
            "Open Family Center from Messenger settings and find the supervision options for Messenger.",
            "Send a supervision invitation to your teen and ask them to accept it from their account.",
            "Review your teen’s contacts and message delivery settings together. Discuss how to block or report unwanted messages.",
        ],
    },
    {
        name: "YouTube", slug: "youtube", hasPdf: true, title: "Choose a supervised viewing level",
        url: "https://support.google.com/youtube/answer/13877231?hl=en",
        steps: [
            "Sign in as the parent and open Family Center from your YouTube settings.",
            "Select your child’s supervised account and choose Edit beside Content Settings.",
            "Compare Explore, Explore more and Most of YouTube. Choose a level and review the recommendations together.",
        ],
    },
    {
        name: "YouTube Kids", slug: "youtube-kids", title: "Choose what your child can watch",
        url: "https://support.google.com/youtubekids/answer/6172308?hl=en",
        steps: [
            "Open YouTube Kids on your child’s device. Go to Settings and complete the parent check.",
            "Select your child’s profile, enter your parent password if asked, and choose Edit settings.",
            "Choose Approve content yourself. Follow the prompts to select videos, channels, or collections, then tap Done.",
        ],
    },
    {
        name: "Netflix", slug: "netflix", hasPdf: true, title: "Set a profile’s maturity rating",
        url: "https://help.netflix.com/en/node/114276/",
        steps: [
            "In a browser, open your Netflix Account and select Profiles.",
            "Select Adjust parental controls, choose your child’s profile and verify your identity.",
            "Set the Profile Maturity Rating to the highest level you want to allow and save.",
        ],
    },
    {
        name: "Disney+", slug: "disney-plus", title: "Set a content rating for a profile",
        url: "https://help.disneyplus.com/en-US/article/disneyplus-parental-controls",
        steps: [
            "Open Disney+ and choose Edit Profiles from the profile menu.",
            "Choose your child’s profile. Under Parental Controls, select Content Rating and enter your password if prompted.",
            "Choose the highest rating you want to allow and save. Check whether the profile also allows unrated titles.",
        ],
    },
];

export function PlatformGuides() {
    const [active, select] = useState(() => Math.max(0,
        guides.findIndex(guide => window.location.hash === "#" + guide.slug)
    ));
    const [done, setDone] = useState<string[]>([]);
    const guide = guides[active];
    const pdf = guide.hasPdf ? `/guides/${guide.slug}-parental-controls.pdf` : null;
    const completed = guide.steps.filter(step => done.includes(step)).length;
    return (
        <section id={guide.slug} className="portal-section section-shell family-guides" data-platform={guide.name} aria-label="Parental control guides">
            <div className="platform-picker" role="group" aria-labelledby="platform-instructions">
                <p id="platform-instructions">Select the apps, streaming services, and digital platforms your family uses, then follow the step-by-step guides to enable parental controls and help keep children safe online.</p>
                <div className="rp-choices">
                    {guides.map(({ name, slug }, i) => (
                        <button type="button" key={name} aria-pressed={active === i} aria-controls="platform-guide" onClick={() => select(i)}>
                            <img src={`/images/platforms/${slug}.jpg`} alt="" width="48" height="48" />
                            {name}
                        </button>
                    ))}
                </div>
            </div>
            <div className="rp-feature" key={guide.name} id="platform-guide">
                <div className="rp-story">
                    <span className="section-eyebrow">{guide.name} · Family checklist</span>
                    <h3>{guide.title}</h3>
                    {pdf && <div className="guide-downloads">
                        <a href={pdf} download aria-label={`Download ${guide.name} RP checklist PDF`}>
                            <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5" />
                            </svg>
                            Download PDF
                        </a>
                        <a href={pdf} target="_blank" rel="noreferrer" aria-label={`Preview ${guide.name} RP checklist PDF`}>Preview ↗</a>
                    </div>}
                    {pdf && <p>One-page RP checklist · Printable A4</p>}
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
