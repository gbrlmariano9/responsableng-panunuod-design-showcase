import { useEffect, useRef, useState } from "react";
import { PageHero, PortalLayout } from "@/Components/PortalLayout";
import { activityCategories, videoSearchUrl } from "./activityData";

type PageKey = "activities" | "discover" | "resources" | "parental" | "partners";
type Props = { page: PageKey };

const protectLetters = [
    { letter: "P", title: "Provide Guidance", image: "P BLOCK.jpg", full: "P.jpg", brochure: ["BROCHURE 2 P.png", "BROCHURE 2 P BACK.png"], color: "green", accent: "#258548", tint: "#edf7ef", summary: "You can’t pour from an empty cup. Parental figures are encouraged to stay informed and equip themselves with knowledge of essential tools when it comes to guiding children in the content that they consume, whether these be films or television programs. One educational tool is the MTRCB’s ratings and classifications, which can be used to guide child-viewers. Here’s a good rule of thumb to remember:", points: ["General Patronage is GREEN. Like the green traffic light signal ‘GO,’ materials classified as G are suitable for all ages.", "Parental Guidance is BLUE. Some scenes in these materials may require parental guidance.", "Strong Parental Guidance is RED. These materials may contain mature themes. If the child under your care is a minor, it is best to switch to a different channel.", "R-13, R-16, and R-18. Steer clear if your child is below 13, 16, or 18 years of age. These materials are for older viewers only.", "In making your home a safe viewing space, inform children about these color codes and what they mean so they can distinguish and know when and what to watch."] },
    { letter: "R", title: "Regulate Screen Time", image: "R BLOCK.jpg", full: "r.jpg", brochure: ["BROCHURE 2 R.png", "BROCHURE 2 R BACK.png"], color: "blue", accent: "#1688bd", tint: "#eaf7fc", summary: "Limit screen time. Placing importance on a child’s overall well-being involves a balance of digital and recreational hours. The primer notes that excessive screen time can affect sleep, physical activity, social skills, mental health, and cognitive abilities.", points: ["Use in-app parental controls to regulate screen time and manage what media a child can access and when.", "Examples listed in the primer include Netflix, YouTube Kids, Disney+, iOS and Android settings, PlayStation, and Xbox.", "Parental controls are a tool for caregivers to use alongside active guidance."] },
    { letter: "O", title: "Observe Co-viewing", image: "O BLOCK.jpg", full: "o.jpg", brochure: ["BROCHURE 2 O.png", "BROCHURE 2 O BACK.png"], color: "red", accent: "#d63c3c", tint: "#fff0ef", summary: "Observe and watch media together. Co-viewing gives your family a chance to understand what children are seeing and talk about it while it is happening.", points: ["Ask questions about the story and how your child feels about it.", "Clarify confusing or concerning scenes and check that the content is appropriate for them.", "Welcome questions, listen, and explain your point of view."] },
    { letter: "T", title: "Teach Media Literacy", image: "T GREEN BLOCK.jpg", full: "t.jpg", brochure: ["BROCHURE 2 T1.png", "BROCHURE 2 T1 BACK.png"], color: "gold", accent: "#d5a11d", tint: "#fff8e6", summary: "Teach children to fact-check. Media literacy includes discerning truth in media, especially online. The primer cites a 2022 Pulse Asia survey finding that social media influencers, bloggers, and vloggers were seen by most Filipino adults (58%) as peddlers of fake news.", points: ["Stop and read before clicking a ‘share’ or ‘react’ button.", "Check the content. Headlines are often crafted as clickbait to elicit emotions, so remain wary.", "Ask yourself and your child: ‘How did this make you feel?’"] },
    { letter: "E", title: "Educate", image: "E BLOCK.jpg", full: "e.jpg", brochure: ["BROCHURE 2 E.png", "BROCHURE 2 E BACK.png"], color: "orange", accent: "#e87522", tint: "#fff3e9", summary: "Media has both positive and negative effects and can influence children. Help them recognize these effects and use media as an opportunity to learn and create.", points: ["Discuss how programs, games, and online content can shape feelings, ideas, and behavior.", "Explore media that supports creativity, learning, and understanding of other cultures.", "Help children consider the message and audience across different genres and types of content."] },
    { letter: "C", title: "Create a Family Media Plan", image: "C BLOCK.jpg", full: "c.jpg", brochure: ["BROCHURE 2 C.png", "BROCHURE 2 C BACK.png"], color: "cyan", accent: "#25a0c0", tint: "#eaf8fb", summary: "Make a family media plan together so everyone understands when, where, and how screens fit into daily life.", points: ["Set daily recreational screen-time limits and agree on device rules.", "Choose screen-free places and screen-free times, such as meals or family activities.", "Set a screen curfew and build a routine that gives priority to physical activity, sleep, and development."] },
    { letter: "T", title: "Take the Lead", image: "T YELLOW BLOCK.jpg", full: "t(1).jpg", brochure: ["BROCHURE 2 T.png", "BROCHURE 2 T BACK.png"], color: "green", accent: "#258548", tint: "#edf7ef", summary: "Take the lead by modeling responsible behavior. Children learn from what adults do, so guardians should demonstrate balanced media consumption and make time to talk.", points: ["Talk regularly with your child about what they do and experience online.", "Teach safer online habits and agree on steps to take when something feels wrong.", "Lead by example and work together toward healthier, safer internet use. Let’s PROTECT children through Responsible Guidance and Responsableng Panonood."] },
];

const resourceLinks = [
    { title: "MTRCB Official Website", detail: "Visit the MTRCB website for agency information and official updates.", href: "https://mtrcb.gov.ph", kind: "MTRCB" },
    { title: "Movie Ratings", detail: "Review the movie classification pictograms and their age guidance.", href: "/parental-guidance#movie-ratings", kind: "FILM" },
    { title: "Television Ratings", detail: "Explore television ratings and the SPG content descriptors.", href: "/parental-guidance#tv-ratings", kind: "TV" },
    { title: "PROTECT Campaign", detail: "Watch the MTRCB PROTECT campaign video for parents and caregivers.", href: "https://www.youtube.com/watch?v=nQDe50L2Jhw", kind: "WATCH" },
    { title: "MTRCB on YouTube", detail: "Browse video updates and advocacy content on the official channel.", href: "https://www.youtube.com/@MTRCBgov", kind: "VIDEO" },
    { title: "MTRCB on Facebook", detail: "Follow the official MTRCB page for announcements and updates.", href: "https://www.facebook.com/MTRCBgov", kind: "SOCIAL" },
];

const movieRatings = [
    ["G", "G.png", "General Audiences"],
    ["PG", "PG.png", "Parental Guidance"],
    ["R-13", "R-13.png", "Restricted to ages 13 and above"],
    ["R-16", "R-16.png", "Restricted to ages 16 and above"],
    ["R-18", "R-18.png", "Restricted to ages 18 and above"],
];
const televisionRatings = [
    ["G", "G.png", "General Audiences"],
    ["PG", "PG.png", "Parental Guidance"],
    ["SPG", "SPG WITH DESCRIPTORS.png", "Strong Parental Guidance; check the content descriptors"],
];

function ActivitiesPage() {
    const [activeCategory, setActiveCategory] = useState(0);
    const [showAll, setShowAll] = useState(false);
    const activityButtons = useRef<Array<HTMLButtonElement | null>>([]);
    useEffect(() => {
        const categoryFromHash = Number(window.location.hash.replace("#category-", ""));
        if (window.location.hash.startsWith("#category-") && Number.isInteger(categoryFromHash) && categoryFromHash >= 0 && categoryFromHash < activityCategories.length) {
            setActiveCategory(categoryFromHash);
        }
    }, []);
    const active = activityCategories[activeCategory];
    const previewVideos = showAll ? [...active.videos, ...Array.from({ length: active.count - active.videos.length }, (_, index) => ({ title: `${active.name}: Featured video ${String(index + 4).padStart(2, "0")}`, detail: "Playlist selection · Example video" }))] : active.videos;
    return (
        <>
            <PageHero eyebrow="LEARN · JOIN · SHARE" title="Activities" description="Browse Responsableng Panonood initiatives, learning sessions, community conversations, and creative advocacy." />
            <section className="portal-section section-shell">
                <div className="portal-section-heading">
                    <span className="section-eyebrow">EXPLORE BY CATEGORY</span>
                    <h2>RP playlists and stories</h2>
                    <p>Choose a category to explore related content on MTRCB’s official YouTube channel.</p>
                </div>
                <div className="activity-category-grid" role="tablist" aria-label="Activity playlists">
                    {activityCategories.map((category, index) => (
                        <button
                            ref={(element) => { activityButtons.current[index] = element; }}
                            className={`activity-category-card${activeCategory === index ? " is-active" : ""}`}
                            id={`category-${index}`}
                            type="button"
                            role="tab"
                            aria-selected={activeCategory === index}
                            aria-controls="activity-category-panel"
                            tabIndex={activeCategory === index ? 0 : -1}
                            key={category.name}
                            onClick={() => { setActiveCategory(index); setShowAll(false); }}
                            onKeyDown={(event) => {
                                let nextIndex = activeCategory;
                                if (event.key === "ArrowRight" || event.key === "ArrowDown") nextIndex = (activeCategory + 1) % activityCategories.length;
                                else if (event.key === "ArrowLeft" || event.key === "ArrowUp") nextIndex = (activeCategory - 1 + activityCategories.length) % activityCategories.length;
                                else if (event.key === "Home") nextIndex = 0;
                                else if (event.key === "End") nextIndex = activityCategories.length - 1;
                                else return;
                                event.preventDefault();
                                setActiveCategory(nextIndex);
                                setShowAll(false);
                                activityButtons.current[nextIndex]?.focus();
                            }}
                        >
                            <span className="category-index">0{index + 1}</span>
                            <span className="category-title">{category.name}</span>
                            <strong>{category.subtitle}</strong>
                            <p>{category.detail}</p>
                            <span className="category-link">{category.count} videos · {activeCategory === index ? "Selected" : "Preview videos →"}</span>
                        </button>
                    ))}
                </div>
                <div className="activity-selection" id="activity-category-panel" role="tabpanel" aria-live="polite">
                    <div><span className="section-eyebrow">NOW EXPLORING - {active.count} VIDEOS</span><h3>{active.name}</h3><p>{active.detail}</p></div>
                    <button className="button button-nav" type="button" onClick={() => setShowAll((shown) => !shown)}>{showAll ? "Show fewer" : "See all videos"} <span aria-hidden="true">{showAll ? "-" : "+"}</span></button>
                </div>
                <div className="activity-video-grid" aria-live="polite">
                    {previewVideos.map((video, index) => (
                        <a className="activity-video-card" href={videoSearchUrl(video.title)} target="_blank" rel="noreferrer" key={`${active.name}-${index}`}>
                            <span className="activity-video-art"><span aria-hidden="true">Play</span><small>EXAMPLE VIDEO {String(index + 1).padStart(2, "0")}</small></span>
                            <span className="activity-video-detail">{video.detail}</span><strong>{video.title}</strong>
                            <span className="activity-video-link">Find this video <span aria-hidden="true">&gt;</span></span>
                        </a>
                    ))}
                </div>
                <p className="activity-sample-note">Sample playlist content for layout preview. Replace the example titles with approved RP uploads.</p>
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
    const [selectedIndex, setSelectedIndex] = useState(0);
    const letterButtons = useRef<Array<HTMLButtonElement | null>>([]);
    const selected = protectLetters[selectedIndex];

    const selectTip = (index: number, moveFocus = false) => {
        const nextIndex = (index + protectLetters.length) % protectLetters.length;
        setSelectedIndex(nextIndex);
        if (moveFocus) letterButtons.current[nextIndex]?.focus();
    };

    return (
        <>
            <PageHero eyebrow="A PRACTICAL FAMILY VIEWING GUIDE" title="Discover RP PROTECT" description="Seven reminders to help families build thoughtful viewing habits and stronger media awareness." />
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
                <figure className="protect-intro-art">
                    <img src="/images/PROTECT/Brochure/FRONT%20PAGE.png" alt="Responsableng Panonood Responsible Viewing Campaign primer cover" loading="lazy" />
                    <figcaption>From the MTRCB PROTECT primer</figcaption>
                </figure>
            </section>
            <section className="portal-section section-shell">
                <div className="portal-section-heading">
                    <span className="section-eyebrow">THE PROTECT GUIDE</span>
                    <h2>Choose a letter. Explore its tip.</h2>
                    <p>Choose a colored letter to see its guidance and the matching original primer pages.</p>
                </div>
                <div className="protect-letter-row" role="tablist" aria-label="Choose a PROTECT letter">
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
                    <div className="protect-tip-content-grid">
                        <div className="protect-tip-copy">
                            <p>{selected.summary}</p>
                            <ul>{selected.points.map((point) => <li key={point}>{point}</li>)}</ul>
                        </div>
                        <div className="protect-tip-image-wrap">
                            <span className="protect-brochure-label">ORIGINAL PRIMER PAGES</span>
                            {selected.brochure.map((page, index) => (
                                <a className="protect-brochure-page" href={`/images/PROTECT/Brochure/${encodeURIComponent(page)}`} target="_blank" rel="noreferrer" key={page}>
                                    <img
                                        src={`/images/PROTECT/Brochure/${encodeURIComponent(page)}`}
                                        alt={`${selected.title}, original primer page ${index + 1} of ${selected.brochure.length}`}
                                        loading="lazy"
                                    />
                                    <span>Open full-size page {index + 1} ↗</span>
                                </a>
                            ))}
                        </div>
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

function ResourcesPage() {
    const [query, setQuery] = useState("");
    const filteredResources = resourceLinks.filter((resource) =>
        `${resource.title} ${resource.detail} ${resource.kind}`.toLowerCase().includes(query.trim().toLowerCase()),
    );
    return (
        <>
            <PageHero eyebrow="USEFUL LINKS AND GUIDES" title="Resources" description="Quick links to official MTRCB channels, campaign videos, and practical viewing guidance." />
            <section className="portal-section section-shell">
                <div className="resource-search">
                    <span aria-hidden="true">⌕</span>
                    <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search official links and guides" aria-label="Search resources" />
                    {query && <button type="button" onClick={() => setQuery("")}>Clear</button>}
                </div>
                <p className="resource-result-count" aria-live="polite">{filteredResources.length} {filteredResources.length === 1 ? "resource" : "resources"} available</p>
                <div className="resource-grid">
                    {filteredResources.map((resource) => {
                        const external = resource.href.startsWith("http");
                        return (
                            <a className="resource-card" href={resource.href} key={resource.title} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>
                                <span className="resource-kind">{resource.kind}</span>
                                <h2>{resource.title}</h2>
                                <p>{resource.detail}</p>
                                <span className="resource-open">Open resource <span aria-hidden="true">↗</span></span>
                            </a>
                        );
                    })}
                </div>
                {filteredResources.length === 0 && <div className="resource-empty">No matching resources yet. Try “ratings”, “video”, or “MTRCB”.</div>}
                <div className="resource-note">
                    <strong>Looking for something specific?</strong>
                    <p>Start with the rating guides or browse the official MTRCB channels for current announcements and materials.</p>
                </div>
            </section>
        </>
    );
}

function RatingsGroup({
    id,
    title,
    description,
    ratings,
    folder,
}: {
    id: string;
    title: string;
    description: string;
    ratings: string[][];
    folder: "Movie" | "Television";
}) {
    return (
        <section className="ratings-group" id={id}>
            <div className="portal-section-heading">
                <span className="section-eyebrow">{folder === "Movie" ? "FOR FILMS" : "FOR TELEVISION"}</span>
                <h2>{title}</h2>
                <p>{description}</p>
            </div>
            <div className="ratings-grid">
                {ratings.map(([label, file, meaning]) => (
                    <article className="rating-card" key={label}>
                        <img src={`/images/Ratings%20Pictogram/${folder}/${encodeURIComponent(file)}`} alt={`${folder} rating ${label}`} loading="lazy" />
                        <h3>{label}</h3>
                        <p>{meaning}</p>
                    </article>
                ))}
            </div>
        </section>
    );
}

function ParentalPage() {
    return (
        <>
            <PageHero eyebrow="TOOLS FOR PARENTS AND CAREGIVERS" title="Parental Controls" description="Use MTRCB classifications and content descriptors to guide children’s viewing choices across movies and television programs." />
            <section className="portal-section section-shell rating-guidance">
                <RatingsGroup id="movie-ratings" title="Movie ratings" description="Check the classification before watching a film together." ratings={movieRatings} folder="Movie" />
                <RatingsGroup id="tv-ratings" title="Television ratings" description="Look at the TV rating and, for SPG, read the content descriptors shown with the program." ratings={televisionRatings} folder="Television" />
                <aside className="ratings-disclaimer">
                    <span className="disclaimer-mark" aria-hidden="true">i</span>
                    <div>
                        <strong>A note for parents and caregivers</strong>
                        <p>These pictograms are general viewing guides. Always check the current classification and any content descriptors, and use your judgment about a child’s age, maturity, and needs. For the official classification of a specific title, consult MTRCB’s current information.</p>
                    </div>
                    <a href="https://mtrcb.gov.ph" target="_blank" rel="noreferrer">Visit MTRCB ↗</a>
                </aside>
            </section>
        </>
    );
}

function PartnersPage() {
    return (
        <>
            <PageHero eyebrow="A SHARED COMMITMENT" title="Partners" description="Responsible viewing grows through the support of families, educators, communities, and public partners." />
            <section className="portal-section section-shell">
                <div className="portal-section-heading">
                    <span className="section-eyebrow">CAMPAIGN AND GUIDANCE IDENTITIES</span>
                    <h2>Working together for informed viewing</h2>
                    <p>Official and campaign marks, alongside the communities that help bring responsible viewing conversations to life.</p>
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
                    <div className="partner-logo-card">
                        <img src="/images/Logos/MTRCB/MTRCB%20LOGO%20BLACK%20HIGH%20RES.png" alt="MTRCB official seal" loading="lazy" />
                        <span>MTRCB - Official seal</span>
                    </div>
                    <div className="partner-logo-card partner-logo-dark">
                        <img src="/images/Logos/PROTECT/PROTECT%20RP%20WHITE%20TEXT.png" alt="PROTECT RP" loading="lazy" />
                        <span>PROTECT RP - Campaign mark</span>
                    </div>
                    <div className="partner-logo-card partner-logo-dark">
                        <img src="/images/Logos/Always%20Check%20Parent%20Protect/ACPPRP%20WHITE.png" alt="Always Check Parent Protect" loading="lazy" />
                        <span>Always Check Parent Protect - Campaign mark</span>
                    </div>
                </div>
                <div className="partner-community-grid">
                    {[
                        ["01", "Families", "Parents and caregivers who guide viewing choices at home."],
                        ["02", "Educators", "Teachers and schools who build media awareness with learners."],
                        ["03", "Communities", "Local groups who make space for shared learning and conversation."],
                        ["04", "Media partners", "Organizations that help bring responsible viewing messages to audiences."],
                    ].map(([number, title, description]) => (
                        <article className="partner-community-card" key={title}>
                            <span>{number}</span>
                            <h3>{title}</h3>
                            <p>{description}</p>
                        </article>
                    ))}
                </div>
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
