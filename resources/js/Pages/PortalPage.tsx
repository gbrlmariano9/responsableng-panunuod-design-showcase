import { downloads, protectLetters, resourceLinks, ResourceIcon } from "./portalContent";
import { useRef, useState } from "react";
import { PageHero, PortalLayout } from "@/Components/PortalLayout";
import { ActivityStories } from "./ActivityStories";
import { PartnersPage } from "./PartnersPage";
import { PlatformGuides } from "./PlatformGuides";
import { videoSearchUrl } from "./activityData";

type PageKey = "activities" | "discover" | "resources" | "parental" | "partners";
type Props = { page: PageKey };

const tipActions = [
    [["👀", "Watch together"], ["💬", "Ask about feelings"], ["👂", "Listen closely"]],
    [["⏸", "Pause before sharing"], ["🔎", "Check the source"], ["💭", "Reflect together"]],
    [["💡", "Find a lesson"], ["🎨", "Create together"], ["🌍", "Explore cultures"]],
    [["⏰", "Set limits"], ["🍽", "Keep meals screen-free"], ["🌙", "Plan bedtime"]],
    [["🤝", "Model good habits"], ["💬", "Check in often"], ["🛡", "Practice online safety"]],
];

const protectRatings = [
    { label: "G", name: "General Patronage", color: "green", file: "Television/G.png" },
    { label: "PG", name: "Parental Guidance", color: "blue", file: "Television/PG.png" },
    { label: "SPG", name: "Strong Parental Guidance", color: "red", file: "Television/SPG WITH DESCRIPTORS.png" },
    { label: "R-13", name: "Restricted to ages 13+", color: "navy", file: "Movie/R-13.png" },
    { label: "R-16", name: "Restricted to ages 16+", color: "navy", file: "Movie/R-16.png" },
    { label: "R-18", name: "Restricted to ages 18+", color: "navy", file: "Movie/R-18.png" },
];

function ActivitiesPage() {
    return (
        <>
            <PageHero
                eyebrow="PROMOTING RESPONSIBLE VIEWING"
                title="Activities"
                slogan="Together, We Build a Culture of Responsible Viewing!"
                description="Through meaningful activities, information campaigns, and community engagement, we strengthen awareness and encourage responsible media consumption among parents, children, and the Filipino public."
                backgroundImage="/images/Family%20Vector%20arts/PG/Mother%20And%20Son%20(PG).png"
            />
            <section className="portal-section section-shell">
                <ActivityStories />
            </section>
            <section className="featured-video-section">
                <div className="section-shell featured-video-layout">
                    <div className="featured-video-copy">
                        <span className="section-eyebrow">FEATURED CAMPAIGN VIDEO</span>
                        <h2>Tara, Nood Tayo!</h2>
                        <p>Watch the MTRCB campaign video promoting responsible viewing and Filipino stories.</p>
                        <a className="button button-primary" href="https://www.youtube.com/watch?v=yGWK91dUfv0" target="_blank" rel="noreferrer">Watch on YouTube ↗</a>
                    </div>
                    <div className="featured-video-frame">
                        <iframe
                            src="https://www.youtube-nocookie.com/embed/yGWK91dUfv0?rel=0"
                            title="Tara, Nood Tayo! — MTRCB campaign video"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            referrerPolicy="strict-origin-when-cross-origin"
                            allowFullScreen
                        />
                    </div>
                </div>
            </section>
        </>
    );
}

function DiscoverPage() {
    const [selectedIndex, setSelectedIndex] = useState(() => {
        const match = /^#protect-([1-7])$/.exec(window.location.hash);
        return match ? Number(match[1]) - 1 : 0;
    });
    const letterButtons = useRef<Array<HTMLButtonElement | null>>([]);
    const selected = protectLetters[selectedIndex];
    const splitAt = selected.summary.indexOf(". ") + 1 || selected.summary.length;
    const lead = selected.summary.slice(0, splitAt);
    const explanation = selected.summary.slice(splitAt).trim();

    const selectTip = (index: number, moveFocus = false) => {
        const nextIndex = (index + protectLetters.length) % protectLetters.length;
        setSelectedIndex(nextIndex);
        if (moveFocus) letterButtons.current[nextIndex]?.focus();
    };

    return (
        <>
            <PageHero
                eyebrow="BUILDING RESPONSIBLE VIEWING HABITS"
                title="Discover RP"
                slogan="Learn, Understand, and Practice Responsible Viewing!"
                description="Explore seven practical reminders to help families make informed media choices, develop healthy viewing habits, and promote responsible media consumption at home."
                backgroundImage="/images/Family%20Vector%20arts/G/Father%20and%20Daughter%20(G).png"
            />
            <section className="portal-section section-shell protect-intro-section">
                <div className="protect-intro-copy">
                    <h2>The Responsableng Panonood Campaign</h2>
                    <p>The Responsableng Panonood (“Responsible Viewing”) Campaign or RP Campaign is an active call to action that empowers and equips parents, educators, persons exercising parental authority, and stakeholders alike in fostering awareness and guided discernment regarding age-appropriate media content to promote healthy viewing habits and media consumption for children.</p>
                    <p>The RP Campaign envisions a nation wherein every Filipino child grows to become informed, mindful, and perceptive of the media content they consume. Along with the guidance of their parents, guardians, and the Agency, the campaign provides resources and best practices in ensuring a safer viewing experience for the country’s child-viewers.</p>
                    <details className="protect-question-card" open>
                        <summary>
                            <svg aria-hidden="true" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
                                <path d="M12 2 3 6v5q0 7 9 11 9-4 9-11V6Z M8 12l3 3 5-6" />
                            </svg>
                            How can I protect my child from harmful content?
                            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="m5 9 7 7 7-7" />
                            </svg>
                        </summary>
                        <p>It is a core principle of the RP Campaign to recognize the active roles of key players in embodying and practicing self-regulatory measures—not only to protect children under their care, but to equip them with the necessary tools to discern content suitable for their age.</p>
                        <p>We compiled a list of practical tips so that you too can apply the RP Campaign at home. Just remember the term: <strong>PROTECT</strong>.</p>
                        <a className="protect-guide-link" href={`#protect-${selectedIndex + 1}`}
                            onClick={() => letterButtons.current[selectedIndex]?.focus({ preventScroll: true })}>
                            Explore the PROTECT guide <span aria-hidden="true">↓</span>
                        </a>
                    </details>
                </div>
            </section>
            <section className="portal-section section-shell">
                <div className="portal-section-heading">
                    <h2>Choose a letter. Explore its tip.</h2>
                </div>
                <div id={`protect-${selectedIndex + 1}`} className="protect-letter-row" role="tablist" aria-label="Choose a PROTECT letter">
                    {protectLetters.map((item, index) => (
                        <button
                            ref={(element) => { letterButtons.current[index] = element; }}
                            className={`protect-letter-button${selectedIndex === index ? " is-selected" : ""}`}
                            style={{ "--protect-accent": item.accent, "--protect-tint": item.tint } as React.CSSProperties}
                            id={`protect-tab-${index}`}
                            type="button"
                            role="tab"
                            aria-selected={selectedIndex === index}
                            aria-controls="protect-tip-panel"
                            aria-label={`Show ${item.letter}: ${item.title}`}
                            tabIndex={selectedIndex === index ? 0 : -1}
                            key={`${item.letter}-${item.title}`}
                            onClick={() => selectTip(index)}
                            onKeyDown={(event) => {
                                if (event.key === "ArrowRight") {
                                    event.preventDefault();
                                    selectTip(selectedIndex + 1, true);
                                } else if (event.key === "ArrowLeft") {
                                    event.preventDefault();
                                    selectTip(selectedIndex - 1, true);
                                } else if (event.key === "Home") {
                                    event.preventDefault();
                                    selectTip(0, true);
                                } else if (event.key === "End") {
                                    event.preventDefault();
                                    selectTip(protectLetters.length - 1, true);
                                }
                            }}
                        >
                            <img
                                src={`/images/PROTECT/Stack%20up%20Blocks/Blocks/${encodeURIComponent(item.image)}`}
                                alt=""
                                aria-hidden="true"
                            />
                        </button>
                    ))}
                </div>
                <article
                    className="protect-tip-panel"
                    style={{ "--protect-accent": selected.accent, "--protect-tint": selected.tint } as React.CSSProperties}
                    id="protect-tip-panel"
                    role="tabpanel"
                    aria-labelledby={`protect-tab-${selectedIndex}`}
                    key={selectedIndex}
                >
                    <div className="protect-tip-heading" aria-live="polite">
                        <span className="protect-tip-step">TIP {String(selectedIndex + 1).padStart(2, "0")} <i /> 07</span>
                        <span className="protect-tip-letter" aria-hidden="true">{selected.letter}</span>
                        <h3>{selected.title}</h3>
                        <p>{lead}</p>
                    </div>
                    <div className="protect-tip-copy">
                        {explanation && <p>{explanation}</p>}
                        {selected.letter === "P" && (
                            <div className="protect-rating-guide" aria-label="MTRCB ratings guide">
                                <div className="protect-rating-heading">
                                    <span className="protect-rating-icon" aria-hidden="true">✓</span>
                                    <div><strong>Know the ratings</strong><span>Use these labels to guide what children watch.</span></div>
                                </div>
                                <div className="protect-rating-grid">
                                    {protectRatings.map((rating) => (
                                        <div className={`protect-rating-card protect-rating-${rating.color}`} key={rating.label}>
                                            <img src={`/images/Ratings%20Pictogram/${rating.file.split("/").map(encodeURIComponent).join("/")}`} alt={`${rating.label} rating pictogram`} />
                                            <span><strong>{rating.label}</strong><small>{rating.name}</small></span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                        {selected.letter === "R" && (
                            <div className="screen-time-tools" aria-label="Examples of parental control tools">
                                <div className="screen-time-tool-group">
                                    <span className="screen-time-tool-icon" aria-hidden="true">▶</span>
                                    <div><strong>Streaming apps</strong><div className="screen-time-badges"><span className="tool-netflix">NETFLIX</span><span className="tool-youtube"><i>▶</i> YouTube Kids</span><span className="tool-disney">Disney<span>+</span></span></div></div>
                                </div>
                                <div className="screen-time-tool-group">
                                    <span className="screen-time-tool-icon" aria-hidden="true">▣</span>
                                    <div><strong>Phone &amp; tablet settings</strong><div className="screen-time-badges"><span className="tool-apple">● iOS</span><span className="tool-android">● Android</span></div></div>
                                </div>
                                <div className="screen-time-tool-group">
                                    <span className="screen-time-tool-icon" aria-hidden="true">⌘</span>
                                    <div><strong>Game consoles</strong><div className="screen-time-badges"><span className="tool-playstation">PlayStation</span><span className="tool-xbox">XBOX</span></div></div>
                                </div>
                            </div>
                        )}
                        {selectedIndex >= 2 && (
                            <div className="screen-time-tools">
                                {tipActions[selectedIndex - 2].map(([icon, label]) => (
                                    <div className="screen-time-tool-group" key={label}>
                                        <span aria-hidden="true" className="screen-time-tool-icon">{icon}</span>
                                        <strong>{label}</strong>
                                    </div>
                                ))}
                            </div>
                        )}
                        <ul aria-label="Key reminders">
                            {selected.points.map((point, index) => (
                                <li key={point}>
                                    <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                                    {point}
                                </li>
                            ))}
                        </ul>
                    </div>
                </article>
                <div className="protect-tip-controls">
                    <button type="button" onClick={() => selectTip(selectedIndex - 1)} aria-label="Previous PROTECT tip">← <span>Previous</span></button>
                    <div className="protect-progress" aria-label={`Tip ${selectedIndex + 1} of ${protectLetters.length}`}>
                        <span style={{ width: `${((selectedIndex + 1) / protectLetters.length) * 100}%` }} />
                    </div>
                    <button type="button" onClick={() => selectTip(selectedIndex + 1)} aria-label="Next PROTECT tip"><span>Next</span> →</button>
                </div>
            </section>
            <section className="featured-video-section discover-facts-section">
                <div className="section-shell featured-video-layout">
                    <div className="featured-video-copy">
                        <span className="section-eyebrow">FAST FACTS - SAMPLE VIDEO</span>
                        <h2>Responsible Viewing, in a minute</h2>
                        <p>A quick example video section for bite-sized RP tips. Replace this sample with the approved Fast and Facts video when it is ready.</p>
                        <a className="button button-primary" href={videoSearchUrl("Responsableng Panonood Fast Facts MTRCB")} target="_blank" rel="noreferrer">Find RP Fast Facts</a>
                    </div>
                    <div className="featured-video-frame">
                        <iframe src="https://www.youtube-nocookie.com/embed/nQDe50L2Jhw?rel=0" title="Sample RP Fast Facts video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
                    </div>
                </div>
            </section>
        </>
    );
}

const downloadTypes = { ALL: "All", VIDEO: "Videos", PDF: "PDF Guides", BROCHURE: "Brochures" };
const pageSize = 5;

function ResourcesPage() {
    const [category, setCategory] = useState("ALL");
    const [page, setPage] = useState(1);
    const heading = useRef<HTMLHeadingElement>(null);
    const [query, setQuery] = useState("");
    const search = useRef<HTMLInputElement>(null);
    const term = query.trim().toLowerCase();
    const matches = downloads.filter(item =>
        `download ${item.title} ${item.detail} ${downloadTypes[item.kind]} ${item.format}`.toLowerCase().includes(term),
    );
    const files = matches.filter(item => category === "ALL" || item.kind === category);
    const start = (page - 1) * pageSize;
    const pages = Math.ceil(files.length / pageSize);
    function changePage(next: number) {
        setPage(next);
        heading.current?.focus({ preventScroll: true });
        heading.current?.scrollIntoView({ block: "start" });
    }
    function updateSearch(value: string) {
        setQuery(value);
        setPage(1);
    }
    const channels = resourceLinks.filter(item =>
        item.kind !== "WATCH" && `official ${item.title} ${item.detail} ${item.href}`.toLowerCase().includes(term),
    );
    return (
        <>
            <PageHero
                eyebrow="ACCESSIBLE INFORMATION AND GUIDANCE"
                title="Resources"
                slogan="Everything You Need to Promote Responsible Viewing!"
                description="Explore and access helpful guides, educational videos, brochures, and official MTRCB information to help families make informed and responsible media choices."
                backgroundImage="/images/Family%20Vector%20arts/PG/Tatay%20(PG).png"
            />
            <section className="portal-section section-shell">
                <div className="resource-toolbar">
                    <div className="resource-search" role="search">
                        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round">
                            <circle cx="10" cy="10" r="7" /><path d="m15 15 6 6" />
                        </svg>
                        <input ref={search} type="search" value={query} onChange={(event) => updateSearch(event.target.value)} placeholder="Search downloads and official links" aria-label="Search resources" />
                        {query && <button type="button" onClick={() => { updateSearch(""); search.current?.focus(); }}>Clear</button>}
                    </div>
                    <p className="resource-result-count" aria-live="polite">{files.length ? `${start + 1}–${Math.min(start + pageSize, files.length)} of ${files.length}` : "0"} downloads</p>
                </div>
                <section className="resource-group">
                    <h2 ref={heading} tabIndex={-1}>Downloads</h2>
                    <div className="download-filters" role="group" aria-label="Filter downloads by type">
                        {Object.entries(downloadTypes).map(([key, label]) => (
                            <button key={key} type="button" aria-pressed={category === key} onClick={() => { setCategory(key); setPage(1); }}>
                                {label} ({key === "ALL" ? matches.length : matches.filter(item => item.kind === key).length})
                            </button>
                        ))}
                    </div>
                    {files.length === 0 && <div className="resource-empty">No matching downloads. Try another category or search term.</div>}
                    <ul className="download-list">
                        {files.slice(start, start + pageSize).map(file => (
                            <li className="resource-card" data-kind={file.kind} key={file.href}>
                                <span className="resource-icon"><ResourceIcon kind={file.kind} /></span>
                                <div>
                                    <span className="resource-kind">{file.kind} · {file.size}</span>
                                    <h3>{file.title}</h3>
                                    <p>{file.detail}</p>
                                </div>
                                <a className="resource-open" href={file.href} download aria-label={`Download ${file.format} – ${file.title}`}>
                                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5" />
                                    </svg>
                                    Download {file.format}
                                </a>
                            </li>
                        ))}
                    </ul>
                    {pages > 1 && (
                        <nav className="download-pages" aria-label="Download pages">
                            <button type="button" disabled={page === 1} onClick={() => changePage(page - 1)}>Previous</button>
                            <span>Page {page} of {pages}</span>
                            <button type="button" disabled={page === pages} onClick={() => changePage(page + 1)}>Next</button>
                        </nav>
                    )}
                </section>
                {channels.length > 0 && (
                    <section className="official-links">
                        <h2>Official Links</h2>
                        <div className="official-channels">
                            {channels.map(channel => (
                                <a className="resource-channel" data-kind={channel.kind} href={channel.href} target="_blank" rel="noreferrer" key={channel.href}>
                                    <span className="resource-icon"><ResourceIcon kind={channel.kind} /></span>
                                    <span>{channel.title}<small>{channel.href.replace("https://", "").replace("www.", "")}</small></span>
                                    <span aria-hidden="true">↗</span>
                                </a>
                            ))}
                        </div>
                    </section>
                )}
            </section>
        </>
    );
}

function ParentalPage() {
    return (
        <>
            <PageHero
                eyebrow="EMPOWERING PARENTS AND FAMILIES"
                title="Parental Controls"
                slogan="Together, We Keep Children Safe!"
                description="Explore practical guides and resources to help parents and families manage screen time, restrict inappropriate content, set age-appropriate viewing limits, and create a safer digital environment for children."
                backgroundImage="/images/Family%20Vector%20arts/PG/Lola%20(PG).png"
            />
            <section className="section-shell parental-intro" aria-label="About parental controls">
                <div>
                    <h2>
                        <svg aria-hidden="true" viewBox="0 0 24 24">
                            <path d="M3 7h4m4 0h10M3 17h10m4 0h4" />
                            <circle cx="9" cy="7" r="2" />
                            <circle cx="15" cy="17" r="2" />
                        </svg>
                        What are parental controls?
                    </h2>
                    <p>Parental Controls are settings or features that allow parents or guardians to manage, monitor, and restrict children's use of apps, streaming services, websites, and devices.</p>
                </div>
                <div>
                    <h2>
                        <svg aria-hidden="true" viewBox="0 0 24 24">
                            <path d="M12 2 4 5v6c0 5 4 9 8 11 4-2 8-6 8-11V5zM8.5 12l2.5 2.5 5-5" />
                        </svg>
                        Why do they matter?
                    </h2>
                    <p>These features help ensure that children are exposed only to age-appropriate content and use digital platforms safely and responsibly.</p>
                </div>
            </section>
            <PlatformGuides />
        </>
    );
}

const pageMeta: Record<PageKey, { title: string; active: string; content: () => JSX.Element }> = {
    activities: { title: "Activities", active: "activities", content: ActivitiesPage },
    discover: { title: "Discover RP", active: "discover", content: DiscoverPage },
    resources: { title: "Resources", active: "resources", content: ResourcesPage },
    parental: { title: "Parental Controls", active: "parental", content: ParentalPage },
    partners: { title: "Partners", active: "partners", content: PartnersPage },
};

export default function PortalPage({ page }: Props) {
    const config = pageMeta[page] ?? pageMeta.activities;
    const Content = config.content;
    return (
        <PortalLayout title={config.title} active={config.active}>
            <Content />
        </PortalLayout>
    );
}
