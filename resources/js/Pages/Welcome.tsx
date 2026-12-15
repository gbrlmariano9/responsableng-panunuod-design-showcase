import { useEffect, useState } from "react";
import { Head, Link } from "@inertiajs/react";
import { PortalFooter, useScrollReveal } from "@/Components/PortalLayout";
import { PageProps } from "@/types";
import { activityCategories, videoSearchUrl } from "./activityData";

type Props = PageProps<{ canLogin: boolean }>;

const protectVideo = "nQDe50L2Jhw";
const heroVideo = "/videos/%5Bfor%20website%5D%20MTRCB%20Umbrella%20AVP%20rev%209%20VER1%20BM.mp4";

const navigation = [
    { label: "Home", href: "/", id: "home" },
    { label: "Activities", href: "/activities", id: "activities" },
    { label: "Discover RP", href: "/discover", id: "discover" },
    { label: "Resources", href: "/resources", id: "resources" },
    { label: "Parental Controls", href: "/parental-guidance", id: "parental" },
    { label: "Partners", href: "/partners", id: "partners" },
];

function ArrowIcon() {
    return (
        <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
            <path
                d="M3.5 10h12m0 0-5-5m5 5-5 5"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

function RPWordmark() {
    return (
        <span className="rp-wordmark">
            <span className="rp-wordmark-text">
                <strong>Responsableng Panonood</strong>
            </span>
        </span>
    );
}

export default function Welcome({ auth, canLogin }: Props) {
    useScrollReveal();
    const [menuOpen, setMenuOpen] = useState(false);
    const [activeActivity, setActiveActivity] = useState(0);
    const [heroSoundOn, setHeroSoundOn] = useState(false);
    const closeMenu = () => setMenuOpen(false);
    useEffect(() => {
        if (!menuOpen) return;
        const closeOnEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") setMenuOpen(false);
        };
        document.addEventListener("keydown", closeOnEscape);
        const mobile = window.matchMedia("(max-width: 760px)").matches;
        if (mobile) document.body.style.overflow = "hidden";
        return () => {
            document.removeEventListener("keydown", closeOnEscape);
            if (mobile) document.body.style.overflow = "";
        };
    }, [menuOpen]);

    return (
        <>
            <Head title="Responsableng Panonood | MTRCB">
                <meta
                    name="description"
                    content="Discover MTRCB's Responsableng Panonood advocacy and practical guidance for responsible viewing, media awareness, and Filipino families."
                />
                <meta
                    property="og:title"
                    content="Responsableng Panonood | MTRCB"
                />
                <meta
                    property="og:description"
                    content="Protecting every Filipino through responsible viewing."
                />
            </Head>
            <div className="rp-site">
                <div className="gov-masthead">
                    <a
                        className="gov-mtrcb-mark"
                        href="https://mtrcb.gov.ph"
                        target="_blank"
                        rel="noreferrer"
                        aria-label="Visit the official MTRCB website"
                    >
                        <img
                            src="/images/Logos/MTRCB/MTRCB%20LOGO%20BLACK%20TEXT%20HIGH%20RES.png"
                            alt="MTRCB"
                        />
                    </a>
                    <div className="gov-agency-name">
                        <span>Republic of the Philippines</span>
                        <strong>Movie and Television Review</strong>
                        <strong>and Classification Board</strong>
                    </div>
                    <img
                        className="gov-bagong-pilipinas"
                        src="/images/Logos/Partners/Bagong%20PIlipinas/BP%20LOGO%20Blue.png"
                        alt="Bagong Pilipinas"
                    />
                </div>
                <header className="rp-header">
                    <a
                        className="rp-brand"
                        href="#home"
                        aria-label="Responsableng Panonood, Home"
                        onClick={closeMenu}
                    >
                        <RPWordmark />
                    </a>
                    <button
                        className={`mobile-menu-button${menuOpen ? " is-open" : ""}`}
                        type="button"
                        aria-label={
                            menuOpen ? "Close navigation" : "Open navigation"
                        }
                        aria-expanded={menuOpen}
                        aria-controls="primary-navigation"
                        onClick={() => setMenuOpen(!menuOpen)}
                    >
                        <span />
                        <span />
                        <span />
                    </button>
                    <nav
                        id="primary-navigation"
                        className={`rp-nav${menuOpen ? " is-open" : ""}`}
                        aria-label="Main navigation"
                    >
                        <div className="rp-nav-links">
                            {navigation.map((item) => (
                                <Link
                                    key={item.id}
                                    className={item.id === "home" ? "active" : ""}
                                    href={item.href}
                                    aria-current={item.id === "home" ? "page" : undefined}
                                    onClick={closeMenu}
                                >
                                    {item.label}
                                </Link>
                            ))}
                        </div>
                        <div className="rp-nav-account">
                            {canLogin && !auth.user && (
                                <Link
                                    href={route("login")}
                                    className="sign-in-link"
                                    onClick={closeMenu}
                                >
                                    Sign in
                                </Link>
                            )}
                            {auth.user && (
                                <Link
                                    href={route("dashboard")}
                                    className="button button-nav"
                                    onClick={closeMenu}
                                >
                                    My dashboard <ArrowIcon />
                                </Link>
                            )}
                        </div>
                    </nav>
                </header>

                <main>
                    <section
                        className="hero-section"
                        id="home"
                        aria-labelledby="hero-title"
                    >
                        <div
                            className="hero-media"
                            aria-label="MTRCB PROTECT campaign film"
                        >
                                                        <video
                                className="hero-video-embed"
                                src={heroVideo}
                                title="MTRCB Umbrella advocacy video"
                                aria-label="MTRCB Umbrella advocacy video"
                                autoPlay
                                muted={!heroSoundOn}
                                loop
                                playsInline
                                preload="metadata"
                            />
                            <button
                                className="hero-sound-toggle"
                                type="button"
                                onClick={() => setHeroSoundOn((soundOn) => !soundOn)}
                                aria-label={heroSoundOn ? "Mute hero video" : "Turn hero video sound on"}
                                aria-pressed={heroSoundOn}
                            >
                                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
                                    <path d="M4 10v4h4l5 4V6l-5 4H4Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                                    {heroSoundOn ? (
                                        <path d="M16 9a5 5 0 0 1 0 6m2-9a8 8 0 0 1 0 12" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                                    ) : (
                                        <path d="m17 9 5 6m0-6-5 6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                                    )}
                                </svg>
                                <span>{heroSoundOn ? "Sound on" : "Sound off"}</span>
                            </button>
                        </div>
                        <div className="hero-grid section-shell">
                            <div className="hero-copy reveal-in">
                                <div className="agency-tag">
                                    <span className="agency-tag-line" /> MTRCB
                                    ADVOCACY{" "}
                                    <span className="agency-tag-dot">â€¢</span> RP
                                    PROTECT
                                </div>
                                <h1 id="hero-title">
                                    Watch with <span>care.</span>
                                </h1>
                                <p className="hero-lede">
                                    Responsableng Panonood for every Filipino family.
                                </p>
                                <div className="hero-buttons">
                                    <a
                                        href="/discover"
                                        className="button button-primary"
                                    >
                                        Explore PROTECT{" "}
                                        <ArrowIcon />
                                    </a>
                                    <a
                                        href="/activities"
                                        className="button button-quiet"
                                    >
                                        Explore activities{" "}
                                        <span aria-hidden="true">â†“</span>
                                    </a>
                                </div>
                                <div className="hero-note">
                                    <span
                                        className="hero-note-icon"
                                        aria-hidden="true"
                                    >
                                        i
                                    </span>
                                    <span>
                                        A practical guide for parents, teachers,
                                        young people, and viewers.
                                    </span>
                                </div>
                            </div>
                        </div>
                        <div className="hero-ribbon">
                            <div className="section-shell ribbon-content">
                                <span className="ribbon-mark">RP</span>
                                <p>
                                    <strong>PROTECT</strong> &nbsp; An MTRCB
                                    guide for parents and caregivers.
                                </p>
                                <a href="/parental-guidance">
                                    Explore parent guidance <ArrowIcon />
                                </a>
                                <a
                                    className="watch-film-link"
                                    href={`https://www.youtube.com/watch?v=${protectVideo}`}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    Watch the film <ArrowIcon />
                                </a>
                            </div>
                        </div>
                    </section>

                    <section className="home-spotlight-section section-shell" aria-labelledby="home-spotlight-title">
                        <div className="home-section-heading">
                            <span className="section-eyebrow">LEARN · JOIN · SHARE</span>
                            <h2 id="home-spotlight-title">Explore Responsableng Panonood activities.</h2>
                            <p>Choose a playlist to preview its focus, then explore the latest videos.</p>
                        </div>
                        <div className="home-activities-explorer">
                            <div className="home-activity-tabs" role="tablist" aria-label="Activity categories">
                                {activityCategories.map((category, index) => (
                                    <button
                                        key={category.name}
                                        id={`home-activity-tab-${index}`}
                                        className={`home-activity-tab${activeActivity === index ? " is-active" : ""}`}
                                        type="button"
                                        role="tab"
                                        aria-selected={activeActivity === index}
                                        aria-controls="home-activity-panel"
                                        onClick={() => setActiveActivity(index)}
                                    >
                                        <span>0{index + 1}</span>{category.name}
                                    </button>
                                ))}
                            </div>
                            <div className="home-activity-panel" id="home-activity-panel" role="tabpanel" aria-labelledby={`home-activity-tab-${activeActivity}`}>
                                <span className="home-activity-number">0{activeActivity + 1}</span>
                                <div>
                                    <span className="section-eyebrow">{activityCategories[activeActivity].subtitle} · {activityCategories[activeActivity].count} videos</span>
                                    <h3>{activityCategories[activeActivity].name}</h3>
                                    <p>{activityCategories[activeActivity].detail}</p>
                                    <div className="home-activity-video-links">
                                        {activityCategories[activeActivity].videos.map((video) => <a href={videoSearchUrl(video.title)} key={video.title} target="_blank" rel="noreferrer">{video.title}<span aria-hidden="true">↗</span></a>)}
                                    </div>
                                    <Link className="home-summary-link" href={`/activities#category-${activeActivity}`}>See all {activityCategories[activeActivity].count} videos <ArrowIcon /></Link>
                                </div>
                            </div>
                            <div className="home-activities-footer">
                                <span>Six ways to learn, connect, and take part.</span>
                                <Link className="home-summary-link" href="/activities">View all activities <ArrowIcon /></Link>
                            </div>
                        </div>
                    </section>

                    <section className="home-protect-section" aria-labelledby="home-protect-title">
                        <div className="section-shell home-protect-layout">
                            <div className="home-protect-copy">
                                <span className="section-eyebrow">A QUICK GUIDE FOR FAMILIES</span>
                                <h2 id="home-protect-title">Discover RP PROTECT</h2>
                                <p>Seven practical reminders for more thoughtful family viewing.</p>
                                <Link className="home-summary-link" href="/discover">View the PROTECT tips <ArrowIcon /></Link>
                            </div>
                            <div className="home-protect-letters" aria-label="P R O T E C T">
                                <img src="/images/PROTECT/Stack%20up%20Blocks/Blocks/P%20BLOCK.jpg" alt="P" loading="lazy" />
                                <img src="/images/PROTECT/Stack%20up%20Blocks/Blocks/R%20BLOCK.jpg" alt="R" loading="lazy" />
                                <img src="/images/PROTECT/Stack%20up%20Blocks/Blocks/O%20BLOCK.jpg" alt="O" loading="lazy" />
                                <img src="/images/PROTECT/Stack%20up%20Blocks/Blocks/T%20GREEN%20BLOCK.jpg" alt="T" loading="lazy" />
                                <img src="/images/PROTECT/Stack%20up%20Blocks/Blocks/E%20BLOCK.jpg" alt="E" loading="lazy" />
                                <img src="/images/PROTECT/Stack%20up%20Blocks/Blocks/C%20BLOCK.jpg" alt="C" loading="lazy" />
                                <img src="/images/PROTECT/Stack%20up%20Blocks/Blocks/T%20YELLOW%20BLOCK.jpg" alt="T" loading="lazy" />
                            </div>
                        </div>
                    </section>

                    <section className="home-page-section section-shell" aria-labelledby="home-resources-title">
                        <div className="home-page-intro">
                            <span className="section-eyebrow">TOOLS FOR RESPONSIBLE VIEWING</span>
                            <h2 id="home-resources-title">Resources</h2>
                            <p>Find useful links, official channels, and materials in one place.</p>
                        </div>
                        <Link className="home-more-card" href="/resources">
                            <span className="home-card-kicker">LINKS AND GUIDES</span>
                            <div className="home-resource-mark" aria-hidden="true">RP</div>
                            <span className="home-summary-link">Browse resources <ArrowIcon /></span>
                        </Link>
                    </section>

                    <section className="home-parental-section" aria-labelledby="home-parental-title">
                        <div className="home-parental-content">
                            <div className="home-page-intro">
                                <span className="section-eyebrow">FOR PARENTS AND CAREGIVERS</span>
                                <h2 id="home-parental-title">Parental Controls</h2>
                                <p>Use movie and television ratings to guide what children watch.</p>
                            </div>
                            <Link className="home-parental-card" href="/parental-guidance">
                                <span className="home-card-kicker">KNOW WHAT THEY WATCH</span>
                                <div className="home-rating-preview" aria-hidden="true">
                                    <img src="/images/Ratings%20Pictogram/Movie/PG.png" alt="" loading="lazy" />
                                    <img src="/images/Ratings%20Pictogram/Television/SPG%20WITH%20DESCRIPTORS.png" alt="" loading="lazy" />
                                </div>
                                <span className="home-parental-card-title">Movie and TV ratings</span>
                                <span className="home-parental-card-copy">Check classifications and content descriptors, then choose what works for your family.</span>
                                <span className="home-summary-link">Explore parental controls <ArrowIcon /></span>
                            </Link>
                        </div>
                    </section>

                    <section className="home-page-section section-shell" aria-labelledby="home-partners-title">
                        <div className="home-page-intro">
                            <span className="section-eyebrow">A SHARED COMMITMENT</span>
                            <h2 id="home-partners-title">Partners</h2>
                            <p>Responsible viewing grows stronger with the support of our partners and communities.</p>
                        </div>
                        <Link className="home-more-card" href="/partners">
                            <span className="home-card-kicker">CAMPAIGN IDENTITIES</span>
                            <div className="home-partner-preview" aria-hidden="true">
                                <img src="/images/Logos/Partners/Bagong%20PIlipinas/BP%20LOGO%20Blue.png" alt="" loading="lazy" />
                                <img src="/images/Logos/PROTECT/PROTECT%20RP%20BLUE%20TEXT.png" alt="" loading="lazy" />
                            </div>
                            <span className="home-summary-link">Meet our partners <ArrowIcon /></span>
                        </Link>
                    </section></main>

                <PortalFooter />
            </div>
        </>
    );
}
