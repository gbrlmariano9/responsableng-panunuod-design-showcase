import { useEffect, useRef, useState } from "react";

const programs = [
    { name: "RP Seminars" },
    { name: "RP Paggabay" },
    { name: "RP Pulong" },
    { name: "RP Paglikha" },
    { name: "RP Global" },
];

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
        program: 0, title: "Dagupan Residents Learn How Age Ratings Guide Viewing Choices", location: "Robinsons Pangasinan, Dagupan City",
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
        program: 0, title: "Around 600 Gather in Mandaluyong to Discuss Children’s Viewing Habits", location: "Mandaluyong City Hall",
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
        program: 0, title: "Sta. Rosa Seminar Explores How Families Can Teach Responsible Viewing at Home", location: "Sta. Rosa City, Laguna",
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
    return match && programs[Number(match[1])] ? Number(match[1]) : -1;
}

export function ActivityStories() {
    const [category, select] = useState(currentCategory);
    useEffect(() => {
        const sync = () => select(currentCategory());
        window.addEventListener("hashchange", sync);
        return () => window.removeEventListener("hashchange", sync);
    }, []);

    return (
        <>
            <div className="rp-choices program-filters" role="group" aria-label="Filter activities">
                {["All programs", ...programs.map(story => story.name)].map((name, i) => (
                    <button type="button" key={name} aria-pressed={category === i - 1} onClick={() => {
                        if (category === i - 1) return;
                        const url = new URL(window.location.href);
                        url.hash = i ? `category-${i - 1}` : "";
                        window.history.replaceState(window.history.state, "", url);
                        select(i - 1);
                    }}>{name}</button>
                ))}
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
    return programs[post.program].name + (post.facebook ? "" : " · Sample");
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
