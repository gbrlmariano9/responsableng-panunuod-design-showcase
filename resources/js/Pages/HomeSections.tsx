import { useState } from "react";
import { Link } from "@inertiajs/react";
import { ActivityPreview } from "./ActivityStories";
import { guides } from "./PlatformGuides";
import { groups, cards } from "./PartnerStories";
import { protectLetters, resourceLinks, ResourceIcon } from "./portalContent";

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
                    <h2 id="home-protect-title">The PROTECT guide</h2>
                    <p>Choose a letter for a viewing tip you can try with your family today.</p>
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

function HomeGuides() {
    const [active, choose] = useState(0);
    const guide = guides[active];
    const slug = guide.name.toLowerCase();
    return (
        <section className="family-strip" aria-labelledby="family-title">
            <div className="section-shell home-split">
                <div className="home-page-intro">
                    <span className="section-eyebrow">Parental controls</span>
                    <h2 id="family-title">Set up your family’s apps</h2>
                    <p>Choose an app to start a three-step checklist or save a copy for later.</p>
                </div>
                <div className="family-preview">
                    <div role="group" aria-label="Choose an app">
                        {guides.map((item, i) => (
                            <button key={item.name} aria-pressed={active === i} onClick={() => choose(i)}>
                                {item.name}
                            </button>
                        ))}
                    </div>
                    <h3 aria-live="polite">{guide.title}</h3>
                    <div className="preview-actions">
                        <a href={`/parental-guidance#${slug}`}>Start checklist →</a>
                        <a href={`/guides/${slug}-parental-controls.pdf`} download aria-label={`Download ${guide.name} PDF`}>
                            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5" />
                            </svg>
                            Download PDF
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}

function HomePartners() {
    const [active, select] = useState(cards.length - 1);
    const card = cards[active];
    const move = (step: number) => select(i => (i + step + cards.length) % cards.length);
    return (
        <section className="section-shell home-split story-preview" aria-label="Partner highlights">
            <img key={card.image} className={card.group === 2 ? "seal-preview" : ""} src={card.image} alt={card.alt} loading="lazy" />
            <div className="home-page-intro">
                <span className="section-eyebrow">Partners · {groups[card.group]}</span>
                <div aria-live="polite">
                    <h2>{card.title}</h2>
                    <p>{card.text}</p>
                </div>
                <Link className="home-summary-link" href="/partners">Meet our partners →</Link>
                <div className="story-controls">
                    <button aria-label="Previous partner story" onClick={() => move(-1)}>←</button>
                    <span>{active + 1} / {cards.length}</span>
                    <button aria-label="Next partner story" onClick={() => move(1)}>→</button>
                </div>
            </div>
        </section>
    );
}

export function HomeSections() {
    return (
        <>
            <section className="home-spotlight-section section-shell" aria-labelledby="home-spotlight-title">
                <div className="home-section-heading">
                    <span className="section-eyebrow">RP Programs</span>
                    <h2 id="home-spotlight-title">Explore activities</h2>
                    <Link className="home-summary-link" href="/activities">View all activities →</Link>
                </div>
                <ActivityPreview />
            </section>
            <HomeProtect />
            <section className="section-shell home-split" aria-labelledby="home-resources-title">
                <div className="home-page-intro">
                    <span className="section-eyebrow">Resources</span>
                    <h2 id="home-resources-title">Official links and guides</h2>
                    <p>Find campaign videos, announcements, and viewing advice from MTRCB.</p>
                    <Link className="home-summary-link" href="/resources">Browse resources →</Link>
                </div>
                <div className="resource-shortcuts">
                    {resourceLinks.map(item => (
                        <a key={item.kind} href={item.href} target="_blank" rel="noreferrer" data-kind={item.kind}>
                            <ResourceIcon kind={item.kind} />
                            {item.title}
                            <span aria-hidden="true">↗</span>
                        </a>
                    ))}
                </div>
            </section>
            <HomeGuides />
            <HomePartners />
        </>
    );
}
