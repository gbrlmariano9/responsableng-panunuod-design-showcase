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

const wellbeingPhotos = Object.keys(import.meta.glob(
    "../../../public/images/activities/wellbeing/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}",
    { query: "?url" }
)).sort().map(path => path.split("/activities/")[1]);

const sampleHighlight = { youtubeId: "yGWK91dUfv0", title: "Tara, Nood Tayo!", sample: true };

const activities: Post[] = [
    {
        program: 0, title: "Healthy minds pave the way for Productive lives",
        headline: "Healthy minds pave the way for Productive lives",
        eventDate: "2023-10-13",
        hashtags: ["MTRCBCares"],
        caption: `In compliance with Republic Act No. 11036 (Mental Health Act), the Movie and Television Review and Classification Board (MTRCB) organized a seminar on 13th October 2023, titled "Loving My Own Story." The act provides evidence-based mental health programs for the workplace to promote mental health awareness and eliminate stigma and discrimination.

Dr. Carmencita "Chit" Salonga, a renowned professional with extensive experience in guidance counseling and psychology, served as the event's resource person. During the seminar, Dr. Salonga emphasized the importance of self-care and shared practical coping practices to overcome stress and anxiety.

The seminar formed part of the initiatives of the Agency's Health and Wellness Committee and was attended by MTRCB Board Members, Officials, and Employees.`,
        location: "Luxent Hotel", facebook: "18mzv9SVyP", photos: ["18mzv9SVyP.jpg"], related: true,
    },
    {
        program: 0, title: "The Art of Well-being",
        highlight: sampleHighlight,
        headline: "The Art of Well-being: A Happiness Psychology Seminar",
        eventDate: "2024-04-05",
        caption: `On 05 April 2024, the MTRCB Health and Wellness Committee headed by Dr. Lillian "Ali" Ng-Gui conducted a stress management seminar for the MTRCB workforce, Resource Person Psalms Dominic Gregorio, Registered Psychometrician and Human Resource Associate led an engaging workshop that encouraged employees to gain a deeper understanding on how to attain happiness in the workplace.

The conduct of the event is a manifestation of the commitment of the Agency to journey towards empowerment and provide adequate support to uplift the spirit of its human resources achieving a workplace where every voice is heard, every individual is valued, and every smile reflects genuine well-being.`,
        hashtags: ["MTRCBCares", "BagongPilipinas"],
        facebook: "1L1KHe6vAL",
        photos: ["1L1KHe6vAL.jpg", ...wellbeingPhotos],
        related: true,
    },
    {
        program: 0, title: "Laguna University educational tour",
        highlight: sampleHighlight,
        headline: "MTRCB, conducts Responsableng Panonood Seminar for Laguna University Student during Educational Tour",
        eventDate: "2025-11-12",
        location: "MTRCB Office, Quezon City",
        hashtags: ["MTRCBServes", "ResponsablengPanonood"],
        caption: `The Movie and Television Review and Classification Board (MTRCB) welcomed Communication Arts students from Laguna University for an educational tour and Responsableng Panonood (RP) Seminar on Wednesday, November 12 at the MTRCB office in Quezon City.

Facilitated by the Public Information Unit, the visit aimed to deepen the students’ understanding of the agency’s mandate, particularly in promoting media literacy and responsible viewing among the youth.

Board Member Racquel Maria Cruz led an engaging discussion on the history of the Board, its mandate and core functions, as well as the ratings and classification system applied to films and television programs.

As part of the tour, the students also explored various facilities of the Board, including the Registration Area, Preview Rooms, Mini Theater, and the Monitoring Area where all cable and free television channels in the Philippines are monitored.`,
        facebook: "1A5RvRdbeg", photos: ["1A5RvRdbeg.jpg"],
    },
    {
        program: 1, title: "Family viewing workshop",
        highlight: sampleHighlight,
        caption: "Parents and children practice reading TV ratings and planning a family movie night.", photos: [],
    },
    {
        program: 2, title: "Community conversations",
        highlight: sampleHighlight,
        caption: "Parents and teachers share ways to talk with children about difficult scenes.", photos: [],
    },
    {
        program: 3, title: "Poster-making session",
        caption: "Young artists turn their favorite responsible viewing tips into posters.", photos: [],
    },
    {
        program: 4, title: "Filipino families abroad",
        caption: "Families in different countries compare local film ratings in an online discussion.", photos: [],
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
