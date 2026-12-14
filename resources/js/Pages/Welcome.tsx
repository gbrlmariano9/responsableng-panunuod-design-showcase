import { useEffect, useRef, useState } from "react";
import { Head, Link } from "@inertiajs/react";
import { PageProps } from "@/types";

type Props = PageProps<{ canLogin: boolean }>;

const mtrcbLogo =
    "https://upload.wikimedia.org/wikipedia/commons/1/1e/Movie_and_Television_Review_and_Classification_Board_%28MTRCB%29.svg";
const protectVideo = "nQDe50L2Jhw";

const navigation = [
    { label: "Home", href: "#home", id: "home" },
    { label: "Activities", href: "#activities", id: "activities" },
    { label: "Discover RP", href: "#discover", id: "discover" },
    { label: "Resources", href: "#resources", id: "resources" },
    { label: "Parent Guidance", href: "#parental", id: "parental" },
    { label: "Partners", href: "#partners", id: "partners" },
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

function RPWordmark({ light = false }: { light?: boolean }) {
    return (
        <span className={`rp-wordmark${light ? " rp-wordmark-light" : ""}`}>
            <span className="rp-wordmark-text">
                <strong>RESPONSABLENG</strong>
                <small>PANONOOD</small>
            </span>
        </span>
    );
}

function MTRCBLogo({ className = "" }: { className?: string }) {
    return (
        <img
            className={`mtrcb-logo ${className}`}
            src={mtrcbLogo}
            alt="Movie and Television Review and Classification Board (MTRCB)"
            loading="lazy"
        />
    );
}

export default function Welcome({ auth, canLogin }: Props) {
    const [menuOpen, setMenuOpen] = useState(false);
    const [videoOpen, setVideoOpen] = useState(false);
    const videoFrameRef = useRef<HTMLIFrameElement>(null);
    const [reduceMotion] = useState(
        () =>
            typeof window !== "undefined" &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
    const [activeSection, setActiveSection] = useState("home");

    const playCampaignVideo = () => {
        setVideoOpen(true);
        videoFrameRef.current?.contentWindow?.postMessage(
            JSON.stringify({ event: "command", func: "playVideo", args: [] }),
            "https://www.youtube-nocookie.com",
        );
    };

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort(
                        (a, b) => b.intersectionRatio - a.intersectionRatio,
                    )[0];
                if (visible) setActiveSection(visible.target.id);
            },
            { rootMargin: "-20% 0px -55% 0px", threshold: [0, 0.2, 0.5] },
        );
        navigation.forEach(({ id }) => {
            const section = document.getElementById(id);
            if (section) observer.observe(section);
        });
        return () => observer.disconnect();
    }, []);

    const closeMenu = () => setMenuOpen(false);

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
                                <a
                                    key={item.id}
                                    className={
                                        activeSection === item.id
                                            ? "active"
                                            : ""
                                    }
                                    href={item.href}
                                    aria-current={
                                        activeSection === item.id
                                            ? "location"
                                            : undefined
                                    }
                                    onClick={closeMenu}
                                >
                                    {item.label}
                                </a>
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
                            <img
                                className="hero-poster"
                                src={`https://i.ytimg.com/vi/${protectVideo}/maxresdefault.jpg`}
                                alt=""
                                fetchPriority="high"
                            />
                            {(!reduceMotion || videoOpen) && (
                                <iframe
                                    ref={videoFrameRef}
                                    className="hero-video-embed"
                                    src={`https://www.youtube-nocookie.com/embed/${protectVideo}?autoplay=${reduceMotion && !videoOpen ? 0 : 1}&mute=1&loop=1&playlist=${protectVideo}&controls=1&playsinline=1&enablejsapi=1&rel=0&modestbranding=1`}
                                    title="MTRCB PROTECT: Empowering Parents for Safe and Responsible Viewing"
                                    allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                                    referrerPolicy="strict-origin-when-cross-origin"
                                    allowFullScreen
                                />
                            )}
                            {reduceMotion && !videoOpen && (
                                <button
                                    className="motion-play"
                                    type="button"
                                    onClick={playCampaignVideo}
                                >
                                    Play campaign video{" "}
                                    <span aria-hidden="true">▶</span>
                                </button>
                            )}
                        </div>
                        <div className="hero-grid section-shell">
                            <button
                                className="mobile-video-play"
                                type="button"
                                onClick={playCampaignVideo}
                                aria-label="Play the MTRCB PROTECT campaign video"
                            >
                                <span aria-hidden="true">▶</span> Play campaign video
                            </button>
                            <div className="hero-copy reveal-in">
                                <div className="agency-tag">
                                    <span className="agency-tag-line" /> MTRCB
                                    ADVOCACY{" "}
                                    <span className="agency-tag-dot">•</span> RP
                                    PROTECT
                                </div>
                                <h1 id="hero-title">
                                    Protecting every Filipino through{" "}
                                    <span>responsible viewing.</span>
                                </h1>
                                <p className="hero-lede">
                                    Discover how responsible media consumption
                                    helps create a safer and more informed
                                    viewing environment for every Filipino
                                    family.
                                </p>
                                <div className="hero-buttons">
                                    <a
                                        href="#discover"
                                        className="button button-primary"
                                    >
                                        Discover Responsableng Panonood{" "}
                                        <ArrowIcon />
                                    </a>
                                    <a
                                        href="#activities"
                                        className="button button-quiet"
                                    >
                                        Explore activities{" "}
                                        <span aria-hidden="true">↓</span>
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
                                <a href="#parental">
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

                    <section
                        className="activities-section section-shell"
                        id="activities"
                        aria-labelledby="activities-title"
                    >
                        <div className="section-heading">
                            <div>
                                <span className="section-eyebrow">
                                    LEARN AND TAKE PART
                                </span>
                                <h2 id="activities-title">Activities</h2>
                                <p>
                                    Explore our initiatives, events, and
                                    activities promoting responsible viewing
                                    across the Philippines.
                                </p>
                            </div>
                            <a
                                className="outline-link"
                                href="https://www.facebook.com/MTRCBgov"
                                target="_blank"
                                rel="noreferrer"
                            >
                                See All Activities <ArrowIcon />
                            </a>
                        </div>
                        <div className="activity-grid">
                            <article className="activity-card activity-card-featured">
                                <a
                                    className="activity-visual activity-visual-protect"
                                    href={`https://www.youtube.com/watch?v=${protectVideo}`}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label="Watch the MTRCB PROTECT campaign"
                                >
                                    <img
                                        src={`https://i.ytimg.com/vi/${protectVideo}/hqdefault.jpg`}
                                        alt="MTRCB PROTECT campaign video thumbnail"
                                        loading="lazy"
                                    />
                                    <span className="visual-overline">
                                        OFFICIAL MTRCB VIDEO
                                    </span>
                                    <span className="visual-caption">
                                        Guidance for every family.
                                    </span>
                                </a>
                                <div className="activity-info">
                                    <span className="activity-type">
                                        FEATURED INITIATIVE
                                    </span>
                                    <h3>RP PROTECT Campaign</h3>
                                    <p>
                                        Practical reminders for parents and
                                        caregivers as they guide their family’s
                                        viewing.
                                    </p>
                                    <a
                                        href={`https://www.youtube.com/watch?v=${protectVideo}`}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="read-more"
                                    >
                                        Read More <ArrowIcon />
                                    </a>
                                </div>
                            </article>
                            <article className="activity-card">
                                <a
                                    className="activity-visual activity-visual-ratings"
                                    href="https://mtrcb.gov.ph"
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label="Visit MTRCB for content classification information"
                                >
                                    <span className="visual-overline">
                                        CONTENT GUIDANCE
                                    </span>
                                    <span className="rating-stamp">
                                        G<span>PG</span>
                                    </span>
                                    <span className="visual-caption">
                                        Understand the classification guide
                                    </span>
                                </a>
                                <div className="activity-info">
                                    <span className="activity-type">
                                        WATCH WITH AWARENESS
                                    </span>
                                    <h3>Understand the ratings</h3>
                                    <p>
                                        Use movie and television classifications
                                        as a guide when choosing what to watch.
                                    </p>
                                    <a
                                        href="https://mtrcb.gov.ph"
                                        target="_blank"
                                        rel="noreferrer"
                                        className="read-more"
                                    >
                                        Read More <ArrowIcon />
                                    </a>
                                </div>
                            </article>
                            <article className="activity-card">
                                <a
                                    className="activity-visual activity-visual-family"
                                    href="#parental"
                                    aria-label="Explore parent and caregiver guidance"
                                >
                                    <span className="visual-overline">
                                        FAMILY VIEWING GUIDE
                                    </span>
                                    <span className="family-illustration">
                                        <i />
                                        <i />
                                        <i />
                                    </span>
                                    <span className="visual-caption">
                                        Make viewing time meaningful.
                                    </span>
                                </a>
                                <div className="activity-info">
                                    <span className="activity-type">
                                        PARENT GUIDANCE
                                    </span>
                                    <h3>Watch and talk together</h3>
                                    <p>
                                        Make co-viewing an opportunity for open
                                        conversations and shared understanding.
                                    </p>
                                    <a href="#parental" className="read-more">
                                        Read More <ArrowIcon />
                                    </a>
                                </div>
                            </article>
                        </div>
                    </section>

                    <section
                        className="discover-section"
                        id="discover"
                        aria-labelledby="discover-title"
                    >
                        <div className="discover-layout section-shell">
                            <div className="discover-visual" aria-hidden="true">
                                <div className="discover-orbit orbit-a" />
                                <div className="discover-orbit orbit-b" />
                                <div className="discover-screen">
                                    <span className="screen-topline">
                                        <i /> FAMILY VIEWING GUIDE
                                    </span>
                                    <div className="screen-picture">
                                        <span>PG</span>
                                        <i />
                                        <b />
                                    </div>
                                    <div className="screen-controls">
                                        <span />
                                        <span />
                                        <span />
                                        <span />
                                    </div>
                                    <small>WATCH. CHOOSE. TALK.</small>
                                </div>
                                <span className="visual-note note-top">
                                    CHOOSE WITH CARE <b>01</b>
                                </span>
                                <span className="visual-note note-bottom">
                                    GUIDE WITH AWARENESS <b>02</b>
                                </span>
                            </div>
                            <div className="discover-copy">
                                <span className="section-eyebrow">
                                    A GUIDE FOR EVERY VIEWER
                                </span>
                                <h2 id="discover-title">
                                    What is <span>Responsableng Panonood?</span>
                                </h2>
                                <p className="discover-lede">
                                    An MTRCB advocacy that helps families make
                                    informed and responsible choices about what
                                    they watch.
                                </p>
                                <p>
                                    With the right guidance, we can better
                                    understand content classifications, make
                                    thoughtful viewing choices, and start
                                    meaningful conversations about media.
                                </p>
                                <div className="discover-points" id="resources">
                                    <div>
                                        <span className="point-check">✓</span>
                                        <span>
                                            Understand movie and television
                                            classifications
                                        </span>
                                    </div>
                                    <div>
                                        <span className="point-check">✓</span>
                                        <span>
                                            Choose age-appropriate content
                                            thoughtfully
                                        </span>
                                    </div>
                                    <div>
                                        <span className="point-check">✓</span>
                                        <span>
                                            Build media awareness across the
                                            family
                                        </span>
                                    </div>
                                </div>
                                <a
                                    className="button button-primary"
                                    href="#parental"
                                >
                                    Discover RP <ArrowIcon />
                                </a>
                                <div className="parental-inline" id="parental">
                                    <div>
                                        <span className="section-eyebrow">
                                            FOR PARENTS AND CAREGIVERS
                                        </span>
                                        <strong>
                                            Guidance is a family’s best tool.
                                        </strong>
                                        <p>
                                            Help children build more thoughtful
                                            viewing habits through shared
                                            guidance.
                                        </p>
                                    </div>
                                    <a
                                        href={`https://www.youtube.com/watch?v=${protectVideo}`}
                                        target="_blank"
                                        rel="noreferrer"
                                        aria-label="Watch the PROTECT campaign"
                                    >
                                        <ArrowIcon />
                                    </a>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section
                        className="partners-section section-shell"
                        id="partners"
                        aria-labelledby="partners-title"
                    >
                        <div className="partners-heading">
                            <span className="section-eyebrow">
                                A SHARED COMMITMENT
                            </span>
                            <h2 id="partners-title">Our Partners</h2>
                            <p>
                                Working together to promote responsible viewing
                                and media awareness.
                            </p>
                        </div>
                        <div className="partners-panel">
                            <div className="partners-symbol" aria-hidden="true">
                                <span />
                                <span />
                                <span />
                            </div>
                            <div>
                                <strong>
                                    Join the responsible viewing community
                                </strong>
                                <p>
                                    Parents, educators, and communities all have
                                    a role in helping Filipino families make
                                    informed viewing choices.
                                </p>
                            </div>
                            <a
                                href="https://mtrcb.gov.ph"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="Visit the official MTRCB website"
                            >
                                <ArrowIcon />
                            </a>
                        </div>
                    </section>
                </main>

                <footer className="rp-footer">
                    <div className="footer-main section-shell">
                        <div className="footer-about">
                            <a
                                href="#home"
                                aria-label="Responsableng Panonood, Home"
                            >
                                <RPWordmark light />
                            </a>
                            <MTRCBLogo className="footer-mtrcb-logo" />
                            <p>
                                An MTRCB advocacy for more informed and
                                responsible viewing across Filipino families.
                            </p>
                        </div>
                        <div className="footer-column">
                            <h2>Quick Links</h2>
                            <div>
                                <a href="#home">Home</a>
                                <a href="#discover">Discover RP</a>
                                <a href="#activities">Activities</a>
                                <a href="#parental">Parent Guidance</a>
                                <a href="#resources">Resources</a>
                            </div>
                        </div>
                        <div className="footer-column">
                            <h2>Official Channels</h2>
                            <div>
                                <a
                                    href="https://www.facebook.com/MTRCBgov"
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    MTRCB on Facebook <span>↗</span>
                                </a>
                                <a
                                    href="https://www.youtube.com/@MTRCBgov"
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    MTRCB on YouTube <span>↗</span>
                                </a>
                                <a
                                    href="https://mtrcb.gov.ph"
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    MTRCB official website <span>↗</span>
                                </a>
                            </div>
                        </div>
                        <div className="footer-agency">
                            <MTRCBLogo />
                            <small>
                                MOVIE AND TELEVISION REVIEW
                                <br />
                                AND CLASSIFICATION BOARD
                            </small>
                        </div>
                    </div>
                    <div className="footer-bottom section-shell">
                        <span>
                            © {new Date().getFullYear()} Movie and Television
                            Review and Classification Board
                        </span>
                        <a
                            href="https://mtrcb.gov.ph"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Official MTRCB Website <ArrowIcon />
                        </a>
                        <span>Republic of the Philippines</span>
                    </div>
                </footer>
            </div>
        </>
    );
}
