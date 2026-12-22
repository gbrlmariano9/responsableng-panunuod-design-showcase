import { DisplaySettings } from "@/Components/DisplaySettings";
import { ReactNode, useEffect, useState } from "react";
import { Head, Link } from "@inertiajs/react";

export const portalNavigation = [
    { label: "Home", href: "/", id: "home" },
    { label: "Discover RP", href: "/discover", id: "discover" },
    { label: "Activities", href: "/activities", id: "activities" },
    { label: "Resources", href: "/resources", id: "resources" },
    { label: "Parental Controls", href: "/parental-guidance", id: "parental" },
    { label: "Partners", href: "/partners", id: "partners" },
];

export function useScrollReveal() {
    useEffect(() => {
        const site = document.querySelector<HTMLElement>(".rp-site");
        if (!site) return;

        const sections = site.querySelectorAll<HTMLElement>("main > section, main > .featured-video-section");
        if (!sections.length) return;

        site.classList.add("has-scroll-reveal");
        if (!("IntersectionObserver" in window)) {
            sections.forEach((section) => section.classList.add("is-visible"));
            return;
        }

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

        sections.forEach((section, index) => {
            section.style.setProperty("--reveal-order", String(index % 3));
            observer.observe(section);
        });

        return () => {
            observer.disconnect();
            site.classList.remove("has-scroll-reveal");
        };
    }, []);
}

export function SocialIcon({ network }: { network: "facebook" | "youtube" | "website" }) {
    if (network === "website") {
        return (
            <svg className="footer-social-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <circle cx="12" cy="12" r="10" />
                <ellipse cx="12" cy="12" rx="4" ry="10" />
                <path d="M2 12h20" />
            </svg>
        );
    }
    return network === "facebook" ? (
        <svg className="footer-social-icon" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
            <path d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1v2.3H7.7V13h2.7v8h3.1z" />
        </svg>
    ) : (
        <svg className="footer-social-icon" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
            <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.6 3.6 12 3.6 12 3.6s-7.6 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.8.5 9.4.5 9.4.5s7.6 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z" />
        </svg>
    );
}

function BackToTop() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const update = () => setVisible(window.scrollY > 300);
        update();
        window.addEventListener("scroll", update, { passive: true });
        return () => window.removeEventListener("scroll", update);
    }, []);

    if (!visible) return null;

    return (
        <button
            type="button"
            className="back-to-top"
            aria-label="Back to top"
            title="Back to top"
            onClick={() => {
                document.querySelector<HTMLElement>(".rp-header a")?.focus({ preventScroll: true });
                window.scrollTo({ top: 0 });
            }}
        >
            <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 20V4m-7 7 7-7 7 7" />
            </svg>
        </button>
    );
}

export function AgencyMasthead() {
    return (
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
                <span className="gov-republic">Republic of the Philippines</span>
                Movie and Television <span className="gov-board">Review and Classification Board</span>
            </div>
        </div>
    );
}

export function PortalFooter() {
    return (
        <footer className="rp-footer">
            <div className="footer-main section-shell">
                <div className="footer-about">
                    <Link href="/" aria-label="Responsableng Panonood, Home">
                        <span className="rp-wordmark rp-wordmark-light">
                            <span className="rp-wordmark-text">
                                <strong>Responsableng Panonood</strong>
                            </span>
                        </span>
                    </Link>
                    <img
                        className="portal-footer-logo"
                        src="/images/Logos/MTRCB/MTRCB%20LOGO%20WHITE%20TEXT%20HIGH%20RES.png"
                        alt="MTRCB"
                        loading="lazy"
                    />
                    <p>
                        An MTRCB advocacy for more informed and responsible
                        viewing across Filipino families.
                    </p>
                </div>
                <div className="footer-column">
                    <h2>Quick Links</h2>
                    <div>
                        {portalNavigation.map((item) => (
                            <Link key={item.id} href={item.href}>
                                {item.label}
                            </Link>
                        ))}
                    </div>
                </div>
                <div className="footer-column">
                    <h2>Official Channels</h2>
                    <div>
                        <a className="footer-social-link" href="https://www.facebook.com/MTRCBgov" target="_blank" rel="noreferrer">
                            <SocialIcon network="facebook" />
                            MTRCB on Facebook <span>↗</span>
                        </a>
                        <a className="footer-social-link" href="https://www.youtube.com/@MTRCBgov" target="_blank" rel="noreferrer">
                            <SocialIcon network="youtube" />
                            MTRCB on YouTube <span>↗</span>
                        </a>
                        <a className="footer-social-link" href="https://mtrcb.gov.ph" target="_blank" rel="noreferrer">
                            <SocialIcon network="website" />
                            MTRCB official website <span>↗</span>
                        </a>
                    </div>
                </div>
                <div className="footer-agency">
                    <img
                        className="portal-footer-logo"
                        src="/images/Logos/Partners/Bagong%20PIlipinas/BP%20LOGO%20white.png"
                        alt="Bagong Pilipinas"
                        loading="lazy"
                    />
                </div>
            </div>
            <div className="footer-bottom section-shell">
                <span>© {new Date().getFullYear()} Movie and Television Review and Classification Board</span>
                <a href="https://mtrcb.gov.ph" target="_blank" rel="noreferrer">
                    <SocialIcon network="website" />
                    Official MTRCB Website <span>↗</span>
                </a>
                <span className="footer-republic">
                    <img src="/images/Logos/philippines-coat-of-arms.svg" alt="" width="27" height="30" />
                    Republic of the Philippines
                </span>
            </div>
            <BackToTop />
        </footer>
    );
}

export function PortalLayout({
    title,
    active,
    children,
}: {
    title: string;
    active: string;
    children: ReactNode;
}) {
    const [menuOpen, setMenuOpen] = useState(false);
    useScrollReveal();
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
            <Head title={`${title} | Responsableng Panonood`}>
                <meta
                    name="description"
                    content={`${title} — MTRCB's Responsableng Panonood advocacy.`}
                />
            </Head>
            <div className="rp-site">
                <AgencyMasthead />
                <header className="rp-header">
                    <Link
                        className="rp-brand"
                        href="/"
                        aria-label="Responsableng Panonood, Home"
                        onClick={() => setMenuOpen(false)}
                    >
                        <span className="rp-wordmark">
                            <span className="rp-wordmark-text">
                                <strong>Responsableng Panonood</strong>
                            </span>
                        </span>
                    </Link>
                    <button
                        className={`mobile-menu-button${menuOpen ? " is-open" : ""}`}
                        type="button"
                        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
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
                            {portalNavigation.map((item) => (
                                <Link
                                    key={item.id}
                                    className={active === item.id ? "active" : ""}
                                    href={item.href}
                                    aria-current={active === item.id ? "page" : undefined}
                                    onClick={() => setMenuOpen(false)}
                                >
                                    {item.label}
                                </Link>
                            ))}
                        </div>
                    </nav>
                    <DisplaySettings closeMenu={() => setMenuOpen(false)} />
                </header>
                <main>{children}</main>
                <PortalFooter />
            </div>
        </>
    );
}

export function PageHero({
    eyebrow,
    title,
    slogan,
    description,
    backgroundImage,
}: {
    eyebrow: string;
    title: string;
    slogan: string;
    description: string;
    backgroundImage?: string;
}) {
    return (
        <section
            className={`content-hero${backgroundImage ? " content-hero-has-image" : ""}`}
            style={backgroundImage ? { backgroundImage: `linear-gradient(105deg, rgb(9 27 42 / 88%) 0%, rgb(15 45 63 / 74%) 58%, rgb(12 34 51 / 48%) 100%), url("${backgroundImage}")` } : undefined}
        >
            <div className="section-shell content-hero-inner">
                <span className="section-eyebrow">{eyebrow}</span>
                <h1>{title}</h1>
                <p><strong>{slogan}</strong>{description}</p>
            </div>
        </section>
    );
}
