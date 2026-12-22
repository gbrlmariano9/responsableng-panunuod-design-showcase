import { useEffect, useRef, useState } from "react";

// Keep category links and post IDs stable when changing the display order.
const programs = [
    {
        id: 0, name: "RP Seminars",
        icon: "M3 3h18v13H3z M12 16v5m-5 0 5-5 5 5 M7 8h10m-10 4h6",
        description: "Educational seminars and orientations for parents, teachers, students, and other stakeholders on responsible viewing, media literacy, parental controls, and online safety.",
    },
    {
        id: 2, name: "RP Pulong",
        icon: "M3 4h14v10H8l-5 4z M17 8h4v13l-5-4h-5v-3 M7 9h6",
        description: "Community dialogues and stakeholder engagements to discuss responsible media consumption and address concerns about television, movies, and digital platforms.",
    },
    {
        id: 3, name: "Responsableng Paglikha",
        icon: "M4 16 17 3l4 4L8 20l-5 1z M14 6l4 4 M4 16l4 4 M13 21h8",
        description: "Promotes responsible creation and sharing of media content, encouraging content creators and stakeholders to consider the impact of their materials on audiences, especially children.",
    },
    {
        id: 1, name: "Responsableng Paggabay",
        icon: "M12 2 3 6v5q0 7 9 11 9-4 9-11V6z M8 12l3 3 5-6",
        description: "Encourages parents, guardians, and supervising adults to actively guide children in selecting age-appropriate content and developing healthy media habits.",
    },
    { id: 4, name: "RP Global", description: "", icon: "M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0h20 M12 2c-6 5-6 15 0 20 6-5 6-15 0-20z" },
];
const filters = [{ id: -1, name: "All programs", icon: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z" }, ...programs];

type Post = {
    program: number;
    title: string;
    headline?: string;
    postedOn?: string;
    eventDate?: string;
    caption: string;
    location?: string;
    facebook?: string;
    photos: string[];
    highlight?: { youtubeId: string; title: string; sample?: boolean };
    related?: boolean;
    hashtags?: string[];
};

// Seminar posts are listed newest first.
const activities: Post[] = [
    {
        program: 0, title: "Dagupan Residents Learn How Age Ratings Guide Viewing Choices", location: "Dagupan City, Pangasinan",
        eventDate: "2026-11-25",
        hashtags: ["MTRCBServes", "ResponsablengPanonood"],
        caption: `The Movie and Television Review and Classification Board (MTRCB) brought its Responsableng Panonood Program to Dagupan City, Pangasinan on Wednesday, 25 November 2026, where hundreds of parents, senior citizens, youth officials, and persons with disability (PWDs) learned about age-appropriate classifications and the Agency's mandate.

The Agency was represented by MTRCB Vice Chairperson Juan "Johnny" Revilla and Board Member Maria Carmen "Keats" Musngi, who led lively discussions on responsible viewing and media consumption. The Dagupan City government was represented by Dagupan City Vice Mayor Dean Bryan Kua, Barangay Pantal chairperson Julita Perez, and Kagawad Owen Navarro.

The event was held at Robinsons Pangasinan and was accompanied by a film showing of "Apol of my Ai," courtesy of Puregold Cinepanalo.`,
        facebook: "1A5mjXnsub", photos: ["rp-dagupan.png", "1A5mjXnsub.jpg"],
    },
    {
        program: 0, title: "Swipe Right, Think Right: Media Literacy at City of Malabon University", location: "City of Malabon University",
        eventDate: "2026-10-28",
        hashtags: ["MTRCBServes", "ResponsablengPanonood", "CityOfMalabonUniversity"],
        caption: `The Movie and Television Review and Classification Board (MTRCB), represented by Vice Chair Juan “Johnny” Revilla, shared the Agency’s Responsableng Panonood Program at the “Swipe Right, Think Right – Matalinong Paggamit ng Media, Ligtas na Pamilya” of the City of Malabon University (CMU) on Wednesday, 28 October 2026.

The activity is part of the MTRCB’s collaboration with its stakeholders in the education sector in promoting responsible viewing and media literacy among parents and the Filipino youth.`,
        facebook: "1FKR2eT8FW", photos: ["rp-malabon.png", "1FKR2eT8FW.jpg"],
    },
    {
        program: 0, title: "Around 600 Gather in Mandaluyong to Discuss Children’s Viewing Habits", location: "Mandaluyong City",
        eventDate: "2026-10-01",
        hashtags: ["MTRCBServes", "ResponsablengPanonood", "Mandaluyong", "MayoraMenchieAbalos"],
        caption: `Teachers, learners, and parents warmly welcomed the Responsableng Panonood Program of the Movie and Television Review and Classification Board (MTRCB) that was conducted at the Mandaluyong City Hall on Thursday, 1 October 2026.

The Agency – represented by MTRCB Vice Chairperson Juan “Johnny” Revilla, Board Members Maria Carmen “Keats” Musngi, Bobby Andrews, and Atty. Pedro Cesar “Chet” Solidum – comprehensively discussed its PROTECT Framework with local officials, educators, students, solo parents, senior citizens, other parents, and guardians.

In welcoming the MTRCB, Mandaluyong City Mayor Carmelita “Menchie” Abalos agreed with the need to educate families on responsible viewing. She said this is the responsibility not just of parents, but of the government, educators, and the community as well.

Around 600 participants attended the event, which was capped by a lively open forum on the importance of supervising children to mold their viewing habits and teaching them media literacy.

The Agency is committed to helping parents protect their children from harmful media content through efforts to bring its developmental advocacy to communities all over the country.`,
        facebook: "1CdNh9ZiT9", photos: ["rp-mandaluyong.png", "1CdNh9ZiT9.jpg"],
    },
    {
        program: 0, title: "Sta. Rosa Seminar Explores How Families Can Teach Responsible Viewing at Home", location: "City of Sta. Rosa, Laguna",
        headline: "Strengthening Families Through Gender and Development (GAD) and the PROTECT Framework",
        eventDate: "2026-09-20",
        hashtags: ["MTRCBServes", "ResponsablengPanonood", "Protect", "AlwaysCheckParentPROTECT"],
        caption: `The Movie and Television Review and Classification Board (MTRCB) conducted its Gender and Development (GAD) and P.R.O.T.E.C.T. Seminar on Sunday, 20 September 2026 in the City of Sta. Rosa, Laguna for MTRCB employees, officials, and their families. Anchored on the theme “Building Safe, Informed, and Responsible Families,” the activity highlighted the important role of the family in teaching respect, responsibility, and positive values.

The GAD and Responsableng Panonood sessions emphasized that building a culture of respect, equality, and responsible media consumption begins at home. Families were encouraged to actively guide, educate, and engage their children in teaching them safe, informed, and responsible viewing.`,
        facebook: "1JZ7v8jNo7", photos: ["rp-sta-rosa.png", "1JZ7v8jNo7.jpg"],
    },
    {
        program: 0, title: "MTRCB Shares the PROTECT Framework with Parents in Naga City", location: "Naga City, Camarines Sur",
        eventDate: "2026-08-24",
        hashtags: ["MTRCBServes", "ResponsablengPanonood", "BagongPilipinas"],
        caption: `As part of its proactive developmental advocacy, the Movie and Television Review and Classification Board (MTRCB) brought its Responsableng Panonood Program to Naga City, Camarines Sur on Monday, 24 August 2026 where its Board Members led lively discussions on age-appropriate ratings and the importance of guiding children in their viewing habits.

In her remarks, MTRCB Chair and CEO Lala Sotto said the responsible viewing campaign of the Agency is geared towards empowering parents and adults so that they can supervise their children while watching TV, movies, etc. and protect them from potentially harmful media content.

Naga City Mayor Leni Robredo also expressed her deepest thanks and appreciation to the MTRCB officials and staff for bringing the Responsableng Panonood drive to the grassroots level, citing the timeliness of the initiative amid challenges that families, educators, and the government face in safeguarding the Filipino youth from malign influences.

MTRCB Vice Chair Juan “Johnny” Revilla and Board Members Eloisa “Wise” Matias, Carmen “Keats” Musngi, Almira Muhlach and Richard Reynoso tackled the MTRCB’s PROTECT framework, a key component of the Responsableng Panonood Program.

The Agency’s responsible viewing caravan is part of its proactive, responsive developmental advocacy aimed at promoting Filipino values and heritage while encouraging growth and creativity in the country’s film and TV industry.`,
        facebook: "1AFm8mofQz", photos: ["rp-naga.png", "1AFm8mofQz.jpg"],
    },
];

// ISO dates sort chronologically. Use the event date until a publication date is available.
const sortDate = (post: Post) => post.postedOn ?? post.eventDate ?? "";
const posts = [...activities].sort((a, b) => sortDate(b).localeCompare(sortDate(a)));
const dateLabel = new Intl.DateTimeFormat("en-US", {
    month: "long", day: "numeric", year: "numeric", timeZone: "UTC",
});

function currentCategory() {
    const match = /^#category-(\d+)$/.exec(window.location.hash);
    return match ? programs.find(program => program.id === Number(match[1]))?.id ?? -1 : -1;
}

export function ActivityStories() {
    const [category, select] = useState(currentCategory);
    const description = programs.find(program => program.id === category)?.description;
    useEffect(() => {
        const sync = () => select(currentCategory());
        window.addEventListener("hashchange", sync);
        return () => window.removeEventListener("hashchange", sync);
    }, []);

    return (
        <>
            <div className="program-filters" role="group" aria-label="Filter activities">
                {filters.map(({ id, name, icon }) => (
                    <button type="button" key={id} data-program={id} aria-pressed={category === id} onClick={() => {
                        if (category === id) return;
                        const url = new URL(window.location.href);
                        url.hash = id === -1 ? "" : `category-${id}`;
                        window.history.replaceState(window.history.state, "", url);
                        select(id);
                    }}>
                        <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none"
                            stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                            <path d={icon} />
                        </svg>
                        <span>{name}</span>
                    </button>
                ))}
            </div>
            <div role="status">
                {description && <p className="program-description" data-program={category}>{description}</p>}
            </div>
            <AlbumGrid stories={posts.filter(post => category === -1 || category === post.program)} />
        </>
    );
}

export function RecentPosts() {
    return <AlbumGrid stories={posts.filter(post => post.facebook).slice(0, 3)} />;
}

function AlbumGrid({ stories }: { stories: Post[] }) {
    const [opened, open] = useState<Post | null>(null);
    return (
        <>
            <div className="activity-albums" aria-live="polite">
                {stories.map(post => (
                    <button type="button" key={post.title} onClick={() => open(post)} aria-haspopup="dialog" aria-label={`Open ${post.title}`}>
                        {sortDate(post) && <span className="program-date">{dateLabel.format(new Date(sortDate(post)))}</span>}
                        <span className="program-cover">
                            {post.photos.length ? (
                                <img src={`/images/activities/${post.photos[0]}`} alt="" loading="lazy" />
                            ) : post.highlight ? (
                                <img src={`https://i.ytimg.com/vi/${post.highlight.youtubeId}/hqdefault.jpg`} alt="" loading="lazy" />
                            ) : null}
                            {post.highlight && <span className="highlight-badge">▶ Video Highlights{post.highlight.sample && " · Sample"}</span>}
                        </span>
                        <span className="section-eyebrow">{label(post)}</span>
                        <strong>{post.title}</strong>
                        <Location post={post} />
                        <span className="program-caption">{post.caption}</span>
                        <span className="album-link">{post.facebook ? "Read post" : "View example"} →
                            {post.photos.length > 1 && <small>{post.photos.length} photos</small>}
                        </span>
                    </button>
                ))}
            </div>
            {opened && <Album post={opened} close={() => open(null)} />}
        </>
    );
}

function label(post: Post) {
    if (post.related) return "Related MTRCB seminar";
    return (programs.find(program => program.id === post.program)?.name ?? "RP Programs") + (post.facebook ? "" : " · Sample");
}

function Location({ post }: { post: Post }) {
    if (!post.location) return null;
    return (
        <span className="program-location">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                <circle cx="12" cy="10" r="3" />
            </svg>
            {post.location}
        </span>
    );
}

function Album({ post, close }: { post: Post; close: () => void }) {
    const dialog = useRef<HTMLDialogElement>(null);
    const [photo, setPhoto] = useState(0);
    const [showVideo, setShowVideo] = useState(Boolean(post.highlight));
    const count = post.photos.length;
    const move = (step: number) => setPhoto(n => (n + step + count) % count);
    useEffect(() => {
        dialog.current?.showModal();
    }, []);

    return (
        <dialog className="activity-dialog" ref={dialog} onClose={close} aria-labelledby="album-title"
            onKeyDown={event => {
                if (showVideo || count < 2) return;
                if (event.key === "ArrowLeft") move(-1);
                if (event.key === "ArrowRight") move(1);
            }}>
            <button className="album-close" aria-label="Close album" onClick={() => dialog.current?.close()}>×</button>
            <div className="rp-feature">
                {post.highlight && (
                    <div className="highlight-controls">
                        {count > 0 ? (
                            <div role="group" aria-label="Post media">
                                <button type="button" aria-pressed={showVideo} onClick={() => setShowVideo(true)}>▶ Video Highlights</button>
                                <button type="button" aria-pressed={!showVideo} onClick={() => setShowVideo(false)}>Photos ({count})</button>
                            </div>
                        ) : <strong>Video Highlights</strong>}
                    </div>
                )}
                {showVideo && post.highlight ? (
                    <div className="highlight-video">
                        <iframe
                            src={`https://www.youtube-nocookie.com/embed/${post.highlight.youtubeId}?rel=0`}
                            title={`${post.highlight.sample ? "Sample video" : "Video highlights"} — ${post.highlight.title}`}
                            allow="encrypted-media; picture-in-picture; web-share"
                            referrerPolicy="strict-origin-when-cross-origin"
                            allowFullScreen
                        />
                        <div>
                            <span>{post.highlight.sample && "Sample video · "}{post.highlight.title}</span>
                            <a href={`https://www.youtube.com/watch?v=${post.highlight.youtubeId}`} target="_blank" rel="noreferrer">Watch on YouTube ↗</a>
                        </div>
                    </div>
                ) : count > 0 && (
                    <figure>
                        <img key={photo} src={`/images/activities/${post.photos[photo]}`} alt={`${post.title}, photo ${photo + 1} of ${count}`} />
                        {count > 1 && (
                            <figcaption>
                                <button aria-label="Previous photo" onClick={() => move(-1)}>←</button>
                                <span aria-live="polite">{photo + 1} / {count}</span>
                                <button aria-label="Next photo" onClick={() => move(1)}>→</button>
                            </figcaption>
                        )}
                    </figure>
                )}
                <div className="rp-story">
                    <span className="section-eyebrow">{label(post)}</span>
                    <h3 id="album-title">{post.headline ?? post.title}</h3>
                    <Location post={post} />
                    <p>{post.caption}</p>
                    {post.hashtags && (
                        <p className="flex flex-wrap gap-3">
                            {post.hashtags.map(tag => (
                                <a key={tag} className="home-summary-link" href={`https://www.facebook.com/hashtag/${tag.toLowerCase()}`} target="_blank" rel="noreferrer">#{tag}</a>
                            ))}
                        </p>
                    )}
                    {post.facebook && <a className="home-summary-link" href={`https://www.facebook.com/share/p/${post.facebook}/`} target="_blank" rel="noreferrer">Read the full MTRCB post on Facebook ↗</a>}
                </div>
            </div>
        </dialog>
    );
}
