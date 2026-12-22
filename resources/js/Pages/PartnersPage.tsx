import { PageHero } from "@/Components/PortalLayout";
import { useState } from "react";
import { PartnerStories } from "./PartnerStories";

const partners = [
    { group: "local", name: "Dagupan City LGU (Brgy. Pantal)", logo: "dagupan.png" },
    { group: "local", name: "Malabon City LGU", logo: "malabon.png" },
    { group: "local", name: "Mandaluyong City LGU", logo: "mandaluyong.png" },
    { group: "local", name: "Naga City LGU", logo: "naga.png" },
    { group: "local", name: "Sta. Rosa City LGU", logo: "santarosa.svg" },
    { group: "local", name: "Carmona City LGU", logo: "carmona.png" },
    { group: "local", name: "Binangonan, Rizal LGU", icon: "M2 9l10-6 10 6H2z M5 12v6m5-6v6m4-6v6m5-6v6M2 21h20" },
    { group: "local", name: "Iloilo City LGU", logo: "iloilo.png" },
    { group: "local", name: "Bacolod City LGU", logo: "bacolod.png" },
    { group: "local", name: "Victorias City LGU", logo: "victorias.jpg" },
    { group: "local", name: "Cadiz City LGU", logo: "cadiz.png" },
    { group: "education", name: "City of Malabon University", icon: "M2 9l10-5 10 5-10 5z M6 11v6q6 5 12 0v-6M22 9v8" },
    { group: "education", name: "National University Manila", logo: "nu.png" },
    { group: "education", name: "Quezon City PTA Federation (QCPTA)", icon: "M8 4a4 4 0 1 0 0 8 4 4 0 1 0 0-8M1 21a7 7 0 0 1 14 0M16 4a4 4 0 0 1 0 8m1 3q5 0 6 6" },
    { group: "education", name: "Puregold Cinepanalo", icon: "M3 9h18v12H3zM3 9 2 5l18-3 1 4zM7 5l3 3m3-4 3 3M10 12l5 3-5 3z" },
    { group: "education", name: "Safe Schools PH", icon: "M12 2 3 6v5q0 7 9 11 9-4 9-11V6z M8 12l3 3 5-6" },
].sort((a, b) => a.name.localeCompare(b.name, "en"));

const categories = [
    { id: "all", label: "All partners" },
    { id: "local", label: "Local governments" },
    { id: "education", label: "Schools and organizations" },
];

function PartnerDirectory() {
    const [active, setActive] = useState("all");
    const visible = partners.filter(item => active === "all" || item.group === active);

    return (
        <section id="partner-directory" className="partner-directory section-shell" aria-labelledby="directory-title">
            <h2 id="directory-title">Meet Our Partners</h2>
            <div className="partner-intro">
                <p>
                    Our partners are institutions, organizations, and stakeholders, such as Local Government Units (LGUs),
                    schools, educational institutions, and community organizations, that collaborate with the MTRCB in
                    promoting responsible media consumption, media literacy, child protection, and digital safety.
                </p>
                <p>
                    Through their partnership with the MTRCB, they help disseminate advocacy campaigns, facilitate
                    information and education activities, organize community-based seminars, and encourage responsible
                    viewing practices among families, students, and communities.
                </p>
            </div>
            <div className="network-filters" role="group" aria-label="Filter partners">
                {categories.map(({ id, label }) => (
                    <button key={id} type="button" aria-pressed={active === id} onClick={() => setActive(id)}>
                        {label}
                        <span>{id === "all" ? partners.length : partners.filter(item => item.group === id).length}</span>
                    </button>
                ))}
            </div>
            <ul aria-live="polite" aria-label="Partner directory">
                {visible.map(({ name, logo, icon }) => (
                    <li key={name}>
                        {logo ? (
                            <img src={`/images/partners/${logo}`} alt="" width="64" height="64" loading="lazy" />
                        ) : (
                            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                                <path d={icon} />
                            </svg>
                        )}
                        {name}
                    </li>
                ))}
            </ul>
        </section>
    );
}

export function PartnersPage() {
    return (
        <div className="partners-page">
            <PageHero
                eyebrow="A SHARED COMMITMENT"
                title="Our Partners"
                description={
                    <>
                        <strong>Together, We Promote Responsableng Panonood!</strong>
                        <br />
                        Building a community of responsible viewers starts with strong partnerships.
                    </>
                }
                backgroundImage="/images/Family%20Vector%20arts/R13/Teacher%20(R-13).png"
            />
            <PartnerDirectory />
            <div className="network-stories">
                <div className="section-shell">
                    <h2>Partner stories</h2>
                    <PartnerStories />
                </div>
            </div>
            <section className="section-shell network-campaigns">
                <h2>Campaigns and partners</h2>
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
                <div className="partner-contact">
                    <div>
                        <span className="section-eyebrow">JOIN THE CONVERSATION</span>
                        <h2>Bring responsible viewing to your community.</h2>
                    </div>
                    <a href="https://mtrcb.gov.ph" target="_blank" rel="noreferrer" className="button button-primary">Connect with MTRCB ↗</a>
                </div>
            </section>
        </div>
    );
}
