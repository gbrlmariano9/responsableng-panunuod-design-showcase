import { useRef, useState } from "react";
import { Link } from "@inertiajs/react";

export const groups = ["Families", "Educators", "Communities", "Media Partnership"];
export const cards = [
    { group: 0, title: "Watching together", image: "/images/activities/4.webp", alt: "Illustration of a mother and daughter sharing a tablet", text: "Pause after a surprising scene and ask your child what they think happened.", link: "/discover", action: "Explore PROTECT" },
    { group: 0, title: "Family viewing habits", image: "/images/activities/19.webp", alt: "Illustration of a father and son watching television", text: "Choose a show together and agree on a stopping time before you press play.", link: "/parental-guidance", action: "Explore parental controls" },
    { group: 1, title: "Laguna University", image: "/images/activities/1A5RvRdbeg.jpg", alt: "Communication Arts students touring the MTRCB monitoring room", text: "Students visited MTRCB in Quezon City to learn how film and television ratings guide viewers.", link: "/activities#category-0", action: "Explore RP Seminars" },
    { group: 2, title: "City of Malabon", image: "/images/partners/malabon.png", alt: "City of Malabon seal", text: "Malabon worked with MTRCB to promote media literacy. LGUs and barangays can help families discuss viewing choices close to home.", link: "https://pia.gov.ph/news/mayor-jeannie-mtrcb-push-for-media-literacy-in-malabon/", action: "Read the PIA story" },
    { group: 3, title: "A fulfilling event with Netflix", image: "/images/partners/netflix-event.jpg", alt: "Speaker at the MTRCB and Netflix event", text: "Parents, educators, and media partners discussed digital parenting and how to guide Filipino children online.", action: "Read the full post" },
];

export function PartnerStories() {
    const track = useRef<HTMLDivElement>(null);
    const dialog = useRef<HTMLDialogElement>(null);
    const [index, setIndex] = useState(0);

    function goTo(i: number) {
        const row = track.current;
        if (!row) return;
        const card = row.children[i] as HTMLElement;
        row.scrollTo({ left: card.offsetLeft });
    }

    return (
        <section className="partner-stories" aria-label="Partner stories">
            <div className="partner-picker">
                <div role="group" aria-label="Jump to a partner group">
                    {groups.map((name, group) => (
                        <button key={name} aria-pressed={cards[index].group === group}
                            onClick={() => goTo(cards.findIndex(card => card.group === group))}>{name}</button>
                    ))}
                </div>
                <div>
                    <button aria-label="Previous story" disabled={!index} onClick={() => goTo(index - 1)}>←</button>
                    <button aria-label="Next story" disabled={index === cards.length - 1} onClick={() => goTo(index + 1)}>→</button>
                </div>
            </div>
            <div className="partner-track" ref={track} tabIndex={0} role="region" aria-label="Photo cards"
                onScroll={event => {
                    const row = event.currentTarget;
                    const step = (row.children[1] as HTMLElement).offsetLeft;
                    if (step) setIndex(Math.min(cards.length - 1, Math.max(0, Math.round(row.scrollLeft / step))));
                }}>
                {cards.map(card => (
                    <article key={card.title}>
                        <img className={card.group === 2 ? "city-seal" : undefined} src={card.image} alt={card.alt} loading="lazy" />
                        <div>
                            <span className="section-eyebrow">{groups[card.group]}</span>
                            <h3>{card.title}</h3>
                            <p>{card.text}</p>
                            {card.link ? (card.link.startsWith("/") ?
                                <Link href={card.link}>{card.action} →</Link> :
                                <a href={card.link} target="_blank" rel="noreferrer">{card.action} ↗</a>
                            ) : <button aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>{card.action} →</button>}
                        </div>
                    </article>
                ))}
            </div>
            <dialog ref={dialog} className="activity-dialog" aria-labelledby="netflix-title">
                <button className="album-close" aria-label="Close post" onClick={() => dialog.current?.close()}>×</button>
                <img className="partner-event" src="/images/partners/netflix-event.jpg" alt="Speaker at the MTRCB and Netflix event" />
                <div className="rp-story">
                    <span className="section-eyebrow">Media Partnership</span>
                    <h3 id="netflix-title">A FULFILLING EVENT WITH NETFLIX 💙💚❤️</h3>
                    <p>The Movie and Television Review and Classification Board (MTRCB), under the leadership of Chairperson and CEO Lala Sotto, extends its heartfelt gratitude to its esteemed partners—Netflix Director of Global Affairs, Southeast Asia, Mr. Ruben Hattari and Netflix Global Affairs Manager, Southeast Asia, Zizi Ezlina, NCCT Chairman Dr. Luis Gatmaitan, Safe Schools Philippines Chairperson Dr. Arlene Escalante, and Mr. Ace Diloy of Stairway Foundation—for an insightful and engaging discussion.</p>
                    <p>The Board likewise acknowledges the participants—parents, educators, and industry stakeholders—who joined this important conversation.</p>
                    <p>Together, we empower Filipino families to practice responsible content consumption and embrace digital parenting in today’s digital age to better protect and guide Filipino children.</p>
                    <p>Sama-sama sa Responsableng Panonood sa Bagong Pilipinas!</p>
                    <p className="flex flex-wrap gap-3">
                        {["MTRCBServes", "Netflix", "StreamSmarter", "ResponsibleParenting", "ResponsablengPanonood"].map(tag => (
                            <a key={tag} className="home-summary-link" href={`https://www.facebook.com/hashtag/${tag.toLowerCase()}`} target="_blank" rel="noreferrer">#{tag}</a>
                        ))}
                    </p>
                    <a className="home-summary-link" href="https://www.facebook.com/share/p/1CWGGoBZ2c/" target="_blank" rel="noreferrer">View on Facebook ↗</a>
                </div>
            </dialog>
        </section>
    );
}
