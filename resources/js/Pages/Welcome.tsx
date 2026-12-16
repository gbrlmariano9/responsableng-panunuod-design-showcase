import { DisplaySettings } from "@/Components/DisplaySettings";
import { useEffect, useRef, useState } from "react";
import { Head, Link } from "@inertiajs/react";
import { portalNavigation as navigation, PortalFooter, useScrollReveal } from "@/Components/PortalLayout";
import { PageProps } from "@/types";
import { HomeSections } from "./HomeSections";

type Props = PageProps<{ canLogin: boolean }>;

const heroVideo = "/videos/%5Bfor%20website%5D%20MTRCB%20Umbrella%20AVP%20rev%209%20VER1%20BM.mp4";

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
    const [heroSoundOn, setHeroSoundOn] = useState(false);
    const video = useRef<HTMLVideoElement>(null);
    const [paused, setPaused] = useState(true);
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
                    <DisplaySettings closeMenu={() => setMenuOpen(false)} />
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
                                ref={video}
                                onPlay={() => setPaused(false)}
                                onPause={() => setPaused(true)}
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
                                type="button"
                                className="hero-sound-toggle hero-playback"
                                aria-label={paused ? "Play hero video" : "Pause hero video"}
                                onClick={() => {
                                    const player = video.current;
                                    if (!player) return;
                                    if (player.paused) player.play().catch(() => setPaused(true));
                                    else player.pause();
                                }}
                            >
                                <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
                                    <path d={paused ? "M6 3v18l15-9Z" : "M5 4h5v16H5zm9 0h5v16h-5z"} />
                                </svg>
                            </button>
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
                            </button>
                        </div>
                        <div className="hero-caption">
                            <h1 id="hero-title">
                                <strong>Responsableng Panonood</strong>{" "}
                                for every Filipino family.
                            </h1>
                            <a href="/discover" className="button button-primary">
                                Explore PROTECT <ArrowIcon />
                            </a>
                        </div>
                    </section>

                    <HomeSections />
                </main>

                <PortalFooter />
            </div>
        </>
    );
}
