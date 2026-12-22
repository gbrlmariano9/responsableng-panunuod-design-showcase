export const protectLetters = [
    { quickTitle: "PROVIDE GUIDANCE", quickTip: "Guides parents and caregivers in choosing age-appropriate content and promoting safe and responsible media viewing for children.", letter: "P", title: "Provide Guidance", image: "P BLOCK.jpg", color: "green", accent: "#258548", tint: "#edf7ef", summary: "You can’t pour from an empty cup. Parental figures are encouraged to stay informed and equip themselves with knowledge of essential tools when it comes to guiding children in the content that they consume, whether these be films or television programs. One educational tool is the MTRCB’s ratings and classifications, which can be used to guide child-viewers. Here’s a good rule of thumb to remember:", points: ["General Patronage is GREEN. Like the green traffic light signal ‘GO,’ materials classified as G are suitable for all ages.", "Parental Guidance is BLUE. Some scenes in these materials may require parental guidance.", "Strong Parental Guidance is RED. These materials may contain mature themes. If the child under your care is a minor, it is best to switch to a different channel.", "R-13, R-16, and R-18. Steer clear if your child is below 13, 16, or 18 years of age. These materials are for older viewers only.", "In making your home a safe viewing space, inform children about these color codes and what they mean so they can distinguish and know when and what to watch."] },
    { quickTitle: "REGULATE SCREEN TIME", quickTip: "Establish healthy limits on the time children spend watching TV or using digital devices.", letter: "R", title: "Regulate Screen Time", image: "R BLOCK.jpg", color: "blue", accent: "#1688bd", tint: "#eaf7fc", summary: "Limit screen time. Placing importance on a child’s overall well-being involves a balance of digital and recreational hours. The primer notes that excessive screen time can affect sleep, physical activity, social skills, mental health, and cognitive abilities.", points: ["Use in-app parental controls to regulate screen time and manage what media a child can access and when.", "Examples listed in the primer include Netflix, YouTube Kids, Disney+, iOS and Android settings, PlayStation, and Xbox.", "Parental controls are a tool for caregivers to use alongside active guidance."] },
    { quickTitle: "OBSERVE CO-VIEWING", quickTip: "Watch movies and television programs with children and discuss what they see.", letter: "O", title: "Observe Co-viewing", image: "O BLOCK.jpg", color: "red", accent: "#d63c3c", tint: "#fff0ef", summary: "Observe and watch media together. Co-viewing gives your family a chance to understand what children are seeing and talk about it while it is happening.", points: ["Ask questions about the story and how your child feels about it.", "Clarify confusing or concerning scenes and check that the content is appropriate for them.", "Welcome questions, listen, and explain your point of view."] },
    { quickTitle: "TEACH MEDIA LITERACY", quickTip: "Help children understand, evaluate, and think critically about the content they watch and encounter online.", letter: "T", title: "Teach Media Literacy", image: "T YELLOW BLOCK.jpg", color: "gold", accent: "#d5a11d", tint: "#fff8e6", summary: "Teach children to fact-check. Media literacy includes discerning truth in media, especially online. The primer cites a 2022 Pulse Asia survey finding that social media influencers, bloggers, and vloggers were seen by most Filipino adults (58%) as peddlers of fake news.", points: ["Stop and read before clicking a ‘share’ or ‘react’ button.", "Check the content. Headlines are often crafted as clickbait to elicit emotions, so remain wary.", "Ask yourself and your child: ‘How did this make you feel?’"] },
    { quickTitle: "EDUCATE ON THE IMPACT OF MEDIA", quickTip: "Explain how media content can influence children's thoughts, feelings, attitudes, and behavior.", letter: "E", title: "Educate", image: "E BLOCK.jpg", color: "orange", accent: "#e87522", tint: "#fff3e9", summary: "Media has both positive and negative effects and can influence children. Help them recognize these effects and use media as an opportunity to learn and create.", points: ["Discuss how programs, games, and online content can shape feelings, ideas, and behavior.", "Explore media that supports creativity, learning, and understanding of other cultures.", "Help children consider the message and audience across different genres and types of content."] },
    { quickTitle: "CREATE A FAMILY VIEWING PLAN", quickTip: "Agree on family rules about what to watch, when to watch, and which platforms to use.", letter: "C", title: "Create a Family Media Plan", image: "C BLOCK.jpg", color: "cyan", accent: "#25a0c0", tint: "#eaf8fb", summary: "Make a family media plan together so everyone understands when, where, and how screens fit into daily life.", points: ["Set daily recreational screen-time limits and agree on device rules.", "Choose screen-free places and screen-free times, such as meals or family activities.", "Set a screen curfew and build a routine that gives priority to physical activity, sleep, and development."] },
    { quickTitle: "TAKE THE LEAD", quickTip: "Be a good role model by practicing responsible viewing and responsible digital habits.", letter: "T", title: "Take the Lead", image: "T GREEN BLOCK.jpg", color: "green", accent: "#258548", tint: "#edf7ef", summary: "Take the lead by modeling responsible behavior. Children learn from what adults do, so guardians should demonstrate balanced media consumption and make time to talk.", points: ["Talk regularly with your child about what they do and experience online.", "Teach safer online habits and agree on steps to take when something feels wrong.", "Lead by example and work together toward healthier, safer internet use. Let’s PROTECT children through Responsible Guidance and Responsableng Panonood."] },
];

export const downloads = [
    { kind: "PDF", title: "Netflix parental controls", detail: "Set viewing limits for your child’s Netflix profile.", href: "/guides/netflix-parental-controls.pdf", format: "PDF", size: "4.7 KB" },
    { kind: "VIDEO", title: "Tara, Nood Tayo!", detail: "Watch the MTRCB campaign video with your family, even offline.", href: "/videos/%5Bfor%20website%5D%20MTRCB%20Umbrella%20AVP%20rev%209%20VER1%20BM.mp4", format: "MP4", size: "24.8 MB" },
    { kind: "BROCHURE", title: "PROTECT: Provide Guidance", detail: "Print both sides of this guide to MTRCB ratings. Includes two PNG images.", href: "/guides/protect-provide-guidance.zip", format: "ZIP", size: "9.6 MB" },
    { kind: "PDF", title: "YouTube parental controls", detail: "Review viewing settings for children on YouTube.", href: "/guides/youtube-parental-controls.pdf", format: "PDF", size: "5.1 KB" },
    { kind: "PDF", title: "Facebook parental controls", detail: "Explore supervision settings for your family on Facebook.", href: "/guides/facebook-parental-controls.pdf", format: "PDF", size: "6.3 KB" },
    { kind: "BROCHURE", title: "PROTECT: Regulate Screen Time", detail: "Set screen time limits that work for your family.", href: "/guides/protect-r.zip", format: "ZIP", size: "10.2 MB" },
    { kind: "BROCHURE", title: "PROTECT: Observe Co-viewing", detail: "Start a conversation about what you watch together.", href: "/guides/protect-o.zip", format: "ZIP", size: "8 MB" },
    { kind: "BROCHURE", title: "PROTECT: Educate", detail: "Help children learn from the media they use.", href: "/guides/protect-e.zip", format: "ZIP", size: "4.8 MB" },
    { kind: "BROCHURE", title: "PROTECT: Create a Family Media Plan", detail: "Agree on screen-free times and shared rules at home.", href: "/guides/protect-c.zip", format: "ZIP", size: "8.3 MB" },
] as const;

export const resourceLinks = [
    { title: "MTRCB Official Website", detail: "Visit the MTRCB website for agency information and official updates.", href: "https://mtrcb.gov.ph", kind: "MTRCB" },
    { title: "PROTECT Campaign", detail: "Watch the MTRCB PROTECT campaign video for parents and caregivers.", href: "https://www.youtube.com/watch?v=nQDe50L2Jhw", kind: "WATCH" },
    { title: "MTRCB on Facebook", detail: "Follow the official MTRCB page for announcements and updates.", href: "https://www.facebook.com/MTRCBgov", kind: "SOCIAL" },
    { title: "MTRCB on YouTube", detail: "Browse video updates and advocacy content on the official channel.", href: "https://www.youtube.com/@MTRCBgov", kind: "VIDEO" },
];


export function ResourceIcon({ kind }: { kind: string }) {
    return (
        <svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round">
            {kind === "TIKTOK" && <path fill="currentColor" stroke="none" d="M13 2h3.6A5.5 5.5 0 0 0 22 7.4V11a9 9 0 0 1-5.4-1.8v6.3a6.7 6.7 0 1 1-7.8-6.6v3.7a3.1 3.1 0 1 0 4.2 2.9Z" />}
            {kind === "X" && <path fill="currentColor" stroke="none" fillRule="evenodd" d="M2 3h6.6l4.7 6.4L19 3h2.5l-7 8 7.5 10h-6.6l-5-6.8L4.5 21H2l7.3-8.3Zm3.6 1.8 10.7 14.4h2.1L7.7 4.8Z" />}
            {kind === "PDF" && <path d="M5 2h9l5 5v15H5z M14 2v6h5 M8 12h8 M8 16h6" />}
            {kind === "BROCHURE" && <path d="M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3z M9 2v17 M15 5v17" />}
            {kind === "MTRCB" && <>
                <circle cx="12" cy="12" r="9.5" />
                <ellipse cx="12" cy="12" rx="4" ry="9.5" />
                <path d="M3 9h18M3 15h18" />
            </>}
            {kind === "WATCH" && <>
                <path d="M12 2 3.5 5v6c0 5 4 9 8.5 11 4.5-2 8.5-6 8.5-11V5Z" />
                <path d="m10 8 6 3.5-6 3.5Z" fill="currentColor" stroke="none" />
            </>}
            {kind === "VIDEO" && <path fill="currentColor" stroke="none" fillRule="evenodd" d="M5 4.5h14q4 0 4 4v7q0 4-4 4H5q-4 0-4-4v-7q0-4 4-4Zm5 4v7l6-3.5Z" />}
            {kind === "SOCIAL" && <path fill="currentColor" stroke="none" d="M14 22v-9h3.2l.5-3.6H14V7.2c0-1 .3-1.8 1.9-1.8H18V2.2L15 2c-3.1 0-5 1.9-5 5v2.4H7V13h3v9Z" />}
        </svg>
    );
}

