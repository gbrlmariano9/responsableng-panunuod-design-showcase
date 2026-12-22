import { useEffect, useState } from "react";

const timeZone = "Asia/Manila";
const manilaDate = new Intl.DateTimeFormat("en-PH", {
    timeZone,
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
});
const manilaTime = new Intl.DateTimeFormat("en-PH", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
});

export function PhilippineClock() {
    const [now, setNow] = useState(() => new Date());

    useEffect(() => {
        const timer = window.setInterval(() => setNow(new Date()), 1000);
        return () => window.clearInterval(timer);
    }, []);

    return (
        <div className="philippine-clock">
            <span>Philippine Time</span>
            <time dateTime={now.toISOString()} suppressHydrationWarning>{manilaTime.format(now)}</time>
            <small suppressHydrationWarning>{manilaDate.format(now)}</small>
        </div>
    );
}

function Reel() {
    return (
        <g transform="rotate(-14)">
            <circle r="36" fill="#10334e" stroke="#ffdc89" strokeWidth="3" />
            <circle r="31" fill="#c4eafa" stroke="white" strokeWidth="2" />
            {[0, 72, 144, 216, 288].map(angle => (
                <circle key={angle} transform={`rotate(${angle})`} cy="-19" r="8" fill="#123b59" />
            ))}
            <circle r="7" fill="#ffbe4f" stroke="#10334e" strokeWidth="3" />
            <path d="M0 36q30 2 42-12t24-6" fill="none" stroke="#ffdc89" strokeWidth="3" />
        </g>
    );
}

function Clapper() {
    return (
        <g transform="rotate(10)" strokeLinejoin="round">
            <rect x="-34" y="-12" width="68" height="45" rx="5" fill="#12334e" stroke="#c4eafa" strokeWidth="3" />
            <path d="M-32 0h64M-24 11h47M-24 22H6" stroke="#a5d8ea" strokeWidth="2" />
            <g transform="rotate(-18 -33 -13)">
                <rect x="-34" y="-26" width="68" height="14" rx="3" fill="#0d263d" stroke="#fff" strokeWidth="2" />
                <path d="M-26-13l8-12m10 12 8-12m10 12 8-12" stroke="#fff" strokeWidth="7" />
            </g>
            <circle cx="-28" cy="-8" r="4" fill="#ffca63" />
        </g>
    );
}

function FilmFrame() {
    return (
        <g>
            <rect x="-27" y="-20" width="54" height="40" rx="4" fill="#102e46" stroke="#ceedff" strokeWidth="2" />
            <path d="M-23-15h47M-23 15h47" stroke="white" strokeDasharray="4 3" strokeWidth="3" />
            <rect x="-23" y="-11" width="46" height="22" rx="2" fill="#167fa6" />
            <path d="M-5-7L7 0-5 7Z" fill="#ffdf96" />
        </g>
    );
}

export function CinemaOverlay() {
    return (
        <div className="cinema-overlay">
            {["left", "right"].map(side => (
                <svg key={side} className={`cinema-top ${side}`} viewBox="0 0 360 200" aria-hidden="true" focusable="false">
                    <path d="M-8 8Q130 116 352-8M68 51v63M173 56v34M257 35v35"
                        fill="none" stroke="#ffdd93" strokeWidth="2" />
                    <g transform="translate(68 150)">{side === "left" ? <Reel /> : <Clapper />}</g>
                    <g transform={`translate(173 108) rotate(-10) scale(${side === "left" ? 1 : -1} 1)`}><FilmFrame /></g>
                    <g transform="translate(257 87) scale(.48)">{side === "left" ? <Clapper /> : <Reel />}</g>
                    <g fill="#ffda82">
                        <circle cx="68" cy="51" r="5" /><circle cx="173" cy="59" r="5" />
                        <circle cx="257" cy="38" r="4" />
                        <path d="M120 68q1 12 10 13-9 1-10 13-1-12-10-13 9-1 10-13M219 114l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" />
                    </g>
                </svg>
            ))}
            <svg className="cinema-bottom" viewBox="0 0 340 95" aria-hidden="true" focusable="false">
                <path d="M-10 3Q125 96 340 94" stroke="#ffdd93" strokeWidth="2" fill="none" />
                <g transform="translate(60 43) rotate(26)"><FilmFrame /></g>
                <g transform="translate(142 68) rotate(12) scale(.78)"><FilmFrame /></g>
                <g transform="translate(218 82) scale(.56)"><FilmFrame /></g>
            </svg>
        </div>
    );
}
