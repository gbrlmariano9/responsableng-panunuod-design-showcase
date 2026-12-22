import { useState } from "react";
import { Link } from "@inertiajs/react";
import { RecentPosts } from "./ActivityStories";
import { protectLetters, ResourceIcon } from "./portalContent";

const channels = [
    { title: "Website", kind: "MTRCB", href: "https://mtrcb.gov.ph" },
    { title: "Facebook", kind: "SOCIAL", href: "https://www.facebook.com/MTRCBgov" },
    { title: "YouTube", kind: "VIDEO", href: "https://www.youtube.com/@MTRCBgov" },
    { title: "TikTok", kind: "TIKTOK", href: "https://www.tiktok.com/@mtrcbgov" },
    { title: "X", kind: "X", href: "https://x.com/MTRCBgov" },
];

const reminders = [
    "Check the rating together before choosing a show.",
    "Agree on a stopping time before pressing play.",
    "Ask your child how a scene made them feel.",
    "Check who shared a story before passing it on.",
    "Turn something you watched into a drawing or a new skill.",
    "Pick a screen-free time the whole family can enjoy.",
    "Put your own phone away during family conversations.",
];

function HomeProtect() {
    const [active, choose] = useState(0);
    const tip = protectLetters[active];
    return (
        <section className="home-protect-section" aria-labelledby="home-protect-title">
            <div className="section-shell home-protect-layout">
                <div className="home-protect-copy">
                    <span className="section-eyebrow">Discover RP</span>
                    <h2 id="home-protect-title">What is PROTECT?</h2>
                    <p>A parental guidance and responsible viewing framework that encourages parents and caregivers to take an active role in protecting children from inappropriate or harmful media content.</p>
                </div>
                <div className="quick-tips">
                    <div role="group" aria-label="Choose a PROTECT tip">
                        {protectLetters.map(({ title, image }, i) => (
                            <button key={title} aria-label={title} aria-pressed={active === i} onClick={() => choose(i)}>
                                <img src={`/images/PROTECT/Stack%20up%20Blocks/Blocks/${encodeURIComponent(image)}`} alt="" loading="lazy" />
                            </button>
                        ))}
                    </div>
                    <div aria-live="polite">
                        <h3>{tip.title}</h3>
                        <p>{reminders[active]}</p>
                    </div>
                    <a href={`/discover#protect-${active + 1}`}>Explore this tip →</a>
                </div>
            </div>
        </section>
    );
}

export function HomeSections() {
    return (
        <>
            <HomeProtect />
            <section className="home-spotlight-section section-shell" aria-labelledby="home-spotlight-title">
                <div className="home-section-heading">
                    <h2 id="home-spotlight-title">Recent Posts</h2>
                    <Link className="home-summary-link" href="/activities">View all activities →</Link>
                </div>
                <RecentPosts />
            </section>
            <section className="section-shell home-channels" aria-labelledby="home-resources-title">
                <div className="home-page-intro">
                    <h2 id="home-resources-title">STAY CONNECTED WITH MTRCB!</h2>
                    <p>Follow our official communication channels for the latest news, announcements, updates, and Responsableng Panonood advocacy campaigns.</p>
                </div>
                <div className="resource-shortcuts">
                    {channels.map(item => (
                        <a key={item.kind} href={item.href} target="_blank" rel="noreferrer" data-kind={item.kind}>
                            <ResourceIcon kind={item.kind} />
                            {item.title}
                            <span aria-hidden="true">↗</span>
                        </a>
                    ))}
                </div>
                <Link className="home-summary-link" href="/resources">Browse resources →</Link>
            </section>
        </>
    );
}
