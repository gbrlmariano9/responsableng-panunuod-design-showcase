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

const homeTips = [
    {
        title: "PROVIDE GUIDANCE",
        description: "Guides parents and caregivers in choosing age-appropriate content and promoting safe and responsible media viewing for children.",
    },
    {
        title: "REGULATE SCREEN TIME",
        description: "Establish healthy limits on the time children spend watching TV or using digital devices.",
    },
    {
        title: "OBSERVE CO-VIEWING",
        description: "Watch movies and television programs with children and discuss what they see.",
    },
    {
        title: "TEACH MEDIA LITERACY",
        description: "Help children understand, evaluate, and think critically about the content they watch and encounter online.",
    },
    {
        title: "EDUCATE ON THE IMPACT OF MEDIA",
        description: "Explain how media content can influence children's thoughts, feelings, attitudes, and behavior.",
    },
    {
        title: "CREATE A FAMILY VIEWING PLAN",
        description: "Agree on family rules about what to watch, when to watch, and which platforms to use.",
    },
    {
        title: "TAKE THE LEAD",
        description: "Be a good role model by practicing responsible viewing and responsible digital habits.",
    },
];

function HomeProtect() {
    const [active, choose] = useState(0);
    const tip = homeTips[active];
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
                        {homeTips.map(({ title }, i) => (
                            <button key={title} aria-label={title} aria-pressed={active === i} onClick={() => choose(i)}>
                                <img src={`/images/PROTECT/Stack%20up%20Blocks/Blocks/${encodeURIComponent(protectLetters[i].image)}`} alt="" loading="lazy" />
                            </button>
                        ))}
                    </div>
                    <div aria-live="polite">
                        <h3>{tip.title}</h3>
                        <p>{tip.description}</p>
                    </div>
                    <a href={`/discover#protect-${active + 1}`}>Learn more about PROTECT →</a>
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
                            <div className="channel-watermark" aria-hidden="true">
                                <ResourceIcon kind={item.kind} />
                            </div>
                            <ResourceIcon kind={item.kind} />
                            {item.title}
                            <span aria-hidden="true">↗</span>
                        </a>
                    ))}
                </div>
            </section>
        </>
    );
}
