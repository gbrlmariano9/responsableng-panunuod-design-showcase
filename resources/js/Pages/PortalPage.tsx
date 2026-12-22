import { downloads, protectLetters, resourceLinks, ResourceIcon } from "./portalContent";
import { useRef, useState } from "react";
import { PageHero, PortalLayout } from "@/Components/PortalLayout";
import { ActivityStories } from "./ActivityStories";
import { PartnerStories } from "./PartnerStories";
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
            <PageHero eyebrow="LEARN · JOIN · SHARE" title="Activities" description="Browse Responsableng Panonood initiatives, learning sessions, community conversations, and creative advocacy." backgroundImage="/images/Family%20Vector%20arts/PG/Mother%20And%20Son%20(PG).png" />
            <section className="portal-section section-shell">
                <div className="portal-section-heading rp-programs-intro">
                    <h2>RP Programs</h2>
                    <p>
                        <strong>Responsableng Panonood (RP) Program</strong> is one of the MTRCB's flagship advocacy programs that promotes
                        responsible media consumption, strengthens child protection, and empowers parents, educators, and
                        communities to make informed and responsible decisions regarding the media content they watch,
                        access, and share, both on traditional and digital platforms.
                    </p>
                </div>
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

    const selectTip = (index: number, moveFocus = false) => {
        const nextIndex = (index + protectLetters.length) % protectLetters.length;
        setSelectedIndex(nextIndex);
        if (moveFocus) letterButtons.current[nextIndex]?.focus();
    };

    return (
        <>
            <PageHero eyebrow="A PRACTICAL FAMILY VIEWING GUIDE" title="Discover RP PROTECT" description="Seven reminders to help families build thoughtful viewing habits and stronger media awareness." backgroundImage="/images/Family%20Vector%20arts/G/Father%20and%20Daughter%20(G).png" />
            <section className="portal-section section-shell protect-intro-section">
                <div className="protect-intro-copy">
                    <span className="section-eyebrow">RESPONSABLENG PANONOOD · RESPONSIBLE VIEWING CAMPAIGN</span>
                    <h2>Guidance that helps protect child-viewers</h2>
                    <p>The Movie and Television Review and Classification Board (MTRCB), created by virtue of Presidential Decree No. 1986, is a government agency under the Office of the President mandated to review film and television, assigning such materials with age-appropriate classifications not just for the guidance of all audiences, but primarily for the protection of child-viewers.</p>
                    <p>No rule can replace responsibility. This is why the MTRCB believes that fostering a safe viewing culture requires a close-knit partnership with parents and educators who are at the forefront of child-rearing and care.</p>
                    <h3>The Responsableng Panonood Campaign</h3>
                    <p>The Responsableng Panonood (“Responsible Viewing”) Campaign or RP Campaign is an active call to action that empowers and equips parents, educators, persons exercising parental authority, and stakeholders alike in fostering awareness and guided discernment regarding age-appropriate media content to promote healthy viewing habits and media consumption for children.</p>
                    <p>The RP Campaign envisions a nation wherein every Filipino child grows to become informed, mindful, and perceptive of the media content they consume. Along with the guidance of their parents, guardians, and the Agency, the campaign provides resources and best practices in ensuring a safer viewing experience for the country’s child-viewers.</p>
                    <div className="protect-question-card">
                        <h3>How can I protect my child from harmful content?</h3>
                        <p>It is a core principle of the RP Campaign to recognize the active roles of key players in embodying and practicing self-regulatory measures—not only to protect children under their care, but to equip them with the necessary tools to discern content suitable for their age.</p>
                        <p>We compiled a list of practical tips so that you too can apply the RP Campaign at home. Just remember the term: <strong>PROTECT</strong>.</p>
                    </div>
                </div>
            </section>
            <section className="portal-section section-shell">
                <div className="portal-section-heading">
                    <span className="section-eyebrow">THE PROTECT GUIDE</span>
                    <h2>Choose a letter. Explore its tip.</h2>
                    <p>Choose a colored letter to read its guidance and key reminders.</p>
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
                        <p>PROTECT family viewing guide</p>
                    </div>
                    <div className="protect-tip-copy">
                        <p>{selected.summary}</p>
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
                        <ul>{selected.points.map((point) => <li key={point}>{point}</li>)}</ul>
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
            <PageHero eyebrow="USEFUL LINKS AND GUIDES" title="Resources" description="Download guides, videos, and brochures for your family or visit the official MTRCB channels." backgroundImage="/images/Family%20Vector%20arts/PG/Tatay%20(PG).png" />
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
            <PageHero eyebrow="TOOLS FOR PARENTS AND GUARDIANS" title="Parental Controls" backgroundImage="/images/Family%20Vector%20arts/PG/Lola%20(PG).png" />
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

function PartnersPage() {
    return (
        <>
            <PageHero eyebrow="A SHARED COMMITMENT" title="Partners" description="Responsible viewing grows through the support of families, educators, communities, and public partners." backgroundImage="/images/Family%20Vector%20arts/R13/Teacher%20(R-13).png" />
            <section className="portal-section section-shell">
                <div className="portal-section-heading">
                    <span className="section-eyebrow">CAMPAIGNS AND PARTNERS</span>
                    <h2>Working together for informed viewing</h2>
                    <p>Meet the people and organizations bringing responsible viewing into homes, schools, and communities.</p>
                </div>
                <div className="partner-logo-grid">
                    <a className="partner-logo-card" href="https://mtrcb.gov.ph" target="_blank" rel="noreferrer">
                        <img src="/images/Logos/MTRCB/MTRCB%20LOGO%20BLACK%20TEXT%20HIGH%20RES.png" alt="MTRCB" loading="lazy" />
                        <span>Campaign lead</span>
                    </a>
                    <div className="partner-logo-card partner-bp-card">
                        <img src="/images/Logos/Partners/Bagong%20PIlipinas/BP%20LOGO%20Blue.png" alt="Bagong Pilipinas" loading="lazy" />
                        <span>Bagong Pilipinas</span>
                    </div>
                    <div className="partner-logo-card">
                        <img src="/images/Logos/PROTECT/PROTECT%20RP%20BLUE%20TEXT.png" alt="PROTECT RP" loading="lazy" />
                        <span>PROTECT RP</span>
                    </div>
                    <div className="partner-logo-card">
                        <img src="/images/Logos/Always%20Check%20Parent%20Protect/ACPPRP%20BLACK.png" alt="Always Check Parent Protect" loading="lazy" />
                        <span>Always Check Parent Protect</span>
                    </div>
                    <a className="partner-logo-card" href="https://lu.edu.ph/" target="_blank" rel="noreferrer">
                        <img src="/images/partners/laguna-university.webp" alt="Laguna University seal" loading="lazy" />
                        <span>Laguna University</span>
                    </a>
                    <a className="partner-logo-card" href="https://malabon.gov.ph/" target="_blank" rel="noreferrer">
                        <img src="/images/partners/malabon.png" alt="City of Malabon seal" loading="lazy" />
                        <span>City of Malabon</span>
                    </a>
                </div>
                <PartnerStories />
                <div className="partner-contact">
                    <div>
                        <span className="section-eyebrow">JOIN THE CONVERSATION</span>
                        <h2>Help make responsible viewing part of everyday life.</h2>
                    </div>
                    <a href="https://mtrcb.gov.ph" target="_blank" rel="noreferrer" className="button button-primary">Connect with MTRCB ↗</a>
                </div>
            </section>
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
