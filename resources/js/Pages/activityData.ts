export type ActivityVideo = { title: string; detail: string };
export type ActivityCategory = {
    name: string;
    subtitle: string;
    detail: string;
    count: number;
    videos: ActivityVideo[];
};

// Example titles for the proposed RP playlists. Replace with approved video titles and URLs.
const samples: Record<string, ActivityVideo[]> = {
    "RP Seminars": [
        { title: "Media Literacy for Every Family", detail: "Seminar highlights - Example video" },
        { title: "Healthy Screen Time for Every Family", detail: "Learning session - Example video" },
        { title: "Guiding Young Viewers Online and at Home", detail: "Parent seminar - Example video" },
    ],
    "RP Paggabay": [
        { title: "A Parent-s Guide to Responsible Viewing", detail: "Family guide - Example video" },
        { title: "Start a Family Media Plan", detail: "At-home tips - Example video" },
        { title: "Co-viewing: Watch and Talk Together", detail: "Caregiver tips - Example video" },
    ],
    "RP Pulong": [
        { title: "Community Voices on Responsible Viewing", detail: "Community conversation - Example video" },
        { title: "A Conversation with Filipino Families", detail: "Roundtable - Example video" },
        { title: "Building Media Awareness Together", detail: "Community dialogue - Example video" },
    ],
    "RP Paglikha": [
        { title: "Stories That Inspire Responsible Viewing", detail: "Creative feature - Example video" },
        { title: "Behind the Message: RP Creators", detail: "Creator spotlight - Example video" },
        { title: "Create, Share, and Watch Responsibly", detail: "Advocacy feature - Example video" },
    ],
    "RP Global": [
        { title: "Responsible Viewing Around the World", detail: "Global perspective - Example video" },
        { title: "Media Literacy Across Communities", detail: "International feature - Example video" },
        { title: "Sharing Ideas for Safer Viewing", detail: "Global conversation - Example video" },
    ],
    RP: [
        { title: "Tara, Nood Tayo!", detail: "Campaign feature - Example video" },
        { title: "What Is Responsableng Panonood?", detail: "Campaign introduction - Example video" },
        { title: "Watch with Care: RP Stories", detail: "Campaign story - Example video" },
    ],
};

const counts: Record<string, number> = {
    RP: 12,
    "RP Seminars": 12,
    "RP Paggabay": 13,
    "RP Pulong": 14,
    "RP Paglikha": 12,
    "RP Global": 11,
};

const metadata: Record<string, { subtitle: string; detail: string }> = {
    RP: { subtitle: "Responsableng Panonood", detail: "Campaign updates and stories about responsible viewing." },
    "RP Seminars": { subtitle: "Learn together", detail: "Seminars and learning sessions about media awareness and classification." },
    "RP Paggabay": { subtitle: "Guidance for families", detail: "Practical guidance for parents, caregivers, and young viewers." },
    "RP Pulong": { subtitle: "Community conversations", detail: "Dialogues that bring responsible viewing into the community." },
    "RP Paglikha": { subtitle: "Creative advocacy", detail: "Creative work that shares responsible viewing messages." },
    "RP Global": { subtitle: "A wider perspective", detail: "Responsible viewing initiatives and conversations with a wider reach." },
};

export const activityCategories: ActivityCategory[] = Object.keys(metadata).map((name) => ({
    name,
    ...metadata[name],
    count: counts[name],
    videos: samples[name],
}));

export function videoSearchUrl(title: string) {
    return `https://www.youtube.com/@MTRCBgov/search?query=${encodeURIComponent(title)}`;
}
