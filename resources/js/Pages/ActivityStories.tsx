import { Link } from "@inertiajs/react";
import { useEffect, useRef, useState } from "react";

const stories = [
    {
        name: "RP Seminars", title: "Reading the ratings before a show",
        body: "What does a blue PG symbol mean for your family? RP seminars introduce the MTRCB ratings through everyday viewing choices. Try spotting the rating together and asking who should watch with you.",
        photos: [52, 1],
    },
    {
        name: "RP Pag-gabay", title: "A viewing routine everyone can follow",
        body: "Before pressing play, pick a show together and agree on a stopping point. A family conversation about the next activity can make switching off the screen easier.",
        photos: [4, 19],
    },
    {
        name: "RP Pulong", title: "Starting a conversation at home",
        body: "Parents, teachers and young viewers can bring different perspectives to the same scene. Start a discussion with one question. What would you have done in the character’s place?",
        photos: [43, 7],
    },
    {
        name: "RP Paglika", title: "One message, many creative voices",
        body: "Turn a responsible viewing tip into a poster or a short skit. Invite each family member to show one small habit that makes watching together more meaningful.",
        photos: [63, 55],
    },
    {
        name: "RP Global", title: "Filipino stories across borders",
        body: "Families watching from different places can still share a film night. Choose a Filipino story, check the local age rating and compare the scenes that remind you of home.",
        photos: [66, 12],
    },
];

export function ActivityPreview() {
    return (
        <>
            <div className="activity-mosaic">
                {stories.map((story, i) => (
                    <Link key={story.name} href={`/activities#category-${i}`}>
                        <img src={`/images/activities/${story.photos[0]}.webp`} alt="" loading="lazy" />
                        <span>{story.name} <b aria-hidden="true">↗</b></span>
                    </Link>
                ))}
            </div>
            <div className="activity-preview-footer">
                <Link className="home-summary-link" href="/activities">View all activities →</Link>
            </div>
        </>
    );
}

function currentCategory() {
    const match = /^#category-(\d+)$/.exec(window.location.hash);
    return match && stories[Number(match[1])] ? Number(match[1]) : -1;
}

export function ActivityStories() {
    const [category, select] = useState(currentCategory);
    const [opened, open] = useState<number | null>(null);
    useEffect(() => {
        const sync = () => select(currentCategory());
        window.addEventListener("hashchange", sync);
        return () => window.removeEventListener("hashchange", sync);
    }, []);

    return (
        <>
            <div className="rp-choices" role="group" aria-label="Filter activities">
                {["All activities", ...stories.map(story => story.name)].map((name, i) => (
                    <button key={name} aria-pressed={category === i - 1} onClick={() => {
                        select(i - 1);
                        window.location.hash = i ? `category-${i - 1}` : "";
                    }}>{name}</button>
                ))}
            </div>
            <div className="activity-albums" key={category} aria-live="polite">
                {stories.map((story, i) => (category === -1 || category === i) && (
                    <button key={story.name} onClick={() => open(i)} aria-haspopup="dialog">
                        <img src={`/images/activities/${story.photos[1]}.webp`} alt="" loading="lazy" />
                        <span className="section-eyebrow">{story.name}</span>
                        <strong>{story.title}</strong>
                        <span className="album-link">View {story.photos.length} photos →</span>
                    </button>
                ))}
            </div>
            {opened !== null && <Album index={opened} close={() => open(null)} />}
        </>
    );
}

function Album({ index, close }: { index: number; close: () => void }) {
    const dialog = useRef<HTMLDialogElement>(null);
    const story = stories[index];
    const [photo, setPhoto] = useState(0);
    const count = story.photos.length;
    const move = (step: number) => setPhoto(n => (n + step + count) % count);
    useEffect(() => {
        dialog.current?.showModal();
    }, []);

    return (
        <dialog className="activity-dialog" ref={dialog} onClose={close} aria-labelledby="album-title"
            onKeyDown={event => {
                if (event.key === "ArrowLeft") move(-1);
                if (event.key === "ArrowRight") move(1);
            }}>
            <button className="album-close" aria-label="Close album" onClick={() => dialog.current?.close()}>×</button>
            <div className="rp-feature">
                <figure>
                    <img key={photo} src={`/images/activities/${story.photos[photo]}.webp`} alt={`Illustrative photo for ${story.name}, ${photo + 1} of ${count}`} />
                    <figcaption>
                        <button aria-label="Previous photo" onClick={() => move(-1)}>←</button>
                        <span aria-live="polite">{photo + 1} / {count}</span>
                        <button aria-label="Next photo" onClick={() => move(1)}>→</button>
                    </figcaption>
                </figure>
                <div className="rp-story">
                    <span className="section-eyebrow">{story.name}</span>
                    <h3 id="album-title">{story.title}</h3>
                    <p>{story.body}</p>
                    <small>AI-generated sample photos for illustration only.</small>
                </div>
            </div>
        </dialog>
    );
}
