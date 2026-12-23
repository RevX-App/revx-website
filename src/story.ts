import type { ImageMetadata } from 'astro';
import type { Stop } from './components/BranchGraph.astro';
import basementLogo from './assets/logos/basement.jpeg';
import tritonWebDevLogo from './assets/logos/triton-web-dev.jpeg';
import danielPhoto from './assets/logos/daniel.jpeg';
import teamCall from './assets/story/team-call.jpg';
import groupPhoto from './assets/team/team.jpeg';
import brokenCar from './assets/story/broken-car.jpg';
import stephPhoto from './assets/story/steph-oil-change.jpg';
import stephVoice from './assets/story/steph-voice.m4a?url';

/**
 * Our Story content the founders supply. Every optional item renders nothing in production
 * until it is filled in; on the dev server a dashed placeholder marks the gap.
 * Assert only what is real: no invented events, quotes, press or endorsements.
 * First mechanic's quote: removed until we have one, with the mechanic's written OK (2026-11-25).
 *   It showed on Our Story (own section before "Want to help?") and on /mechanics (under the four lines);
 *   restore src/components/MechanicQuote.astro from commit 2d421f3 and add `mechanicQuote: { quote, name, shop }` here.
 * Press: none yet (2026-11-25). When real coverage exists, add an "In the press" list under Who's helped us.
 */
export const story: {
  groupPhoto?: { src: ImageMetadata; alt: string; caption: string };
  ceoStory: {
    lead: string;
    note: { text: string[]; by: string }; // her voice note, lightly cleaned
    photo: { src: ImageMetadata; alt: string };
    voice: { src: string; seconds: number; peaks: number[] }; // peaks: real loudness, 48 bars
  };
  founderNote?: { text: string[]; by: string };
  founderCar?: { src: ImageMetadata; alt: string }; // the broken car from the founder's note
  milestones: Stop[];
  behindTheScenes?: { src: ImageMetadata; alt: string };
  helpers: { name: string; what: string; url?: string; logo?: ImageMetadata }[]; // logo: square image in src/assets/logos/, shown in a squircle
} = {
  // Steph's story, 2026-11-28: her own car, her mobile mechanic, and her voice note. Wording approved by Steph 2026-11-28.
  ceoStory: {
    lead: "Steph started RevX.website for a car she loves. Like a lot of people, she's busy, short on time, and her car isn't always parked near where she is. What she needed was a mechanic who'd come to the car.",
    note: {
      text: [
        "Piqim, I need RevX to work. Like, get users, 'cause lowkey I need to use it.",
        "Every single time I accelerate, specifically in the lower gears like first and second, there's this little screeching sound. It just appeared, and it sounds like it's coming from the exhaust. I have two exhaust pipes, if I'm not wrong, so maybe they're scratching against each other? I don't know.",
        "Lowkey, I need someone to come to my driveway, 'cause I'm not trying to drive to a freaking mechanic shop.",
      ],
      by: 'Stephanie Kovalchuk-Lum, Founder',
    },
    photo: { src: stephPhoto, alt: "Steph holding her car's old oil filter after her mobile mechanic changed it beside her car." },
    voice: {
      src: stephVoice,
      seconds: 37.9,
      peaks: [0.12, 0.3, 0.3, 0.37, 0.17, 0.64, 0.64, 0.37, 0.59, 0.58, 0.7, 0.17, 0.65, 0.32, 0.57, 0.32, 0.39, 0.14, 0.51, 0.73, 0.74, 0.6, 0.25, 0.25, 0.78, 0.53, 0.31, 0.33, 0.02, 0.59, 0.36, 0.31, 0.89, 0.02, 0.09, 0.73, 0.4, 0.17, 0.2, 1.0, 0.43, 1.0, 0.45, 0.29, 0.41, 0.87, 0.62, 0.33],
    },
  },
  // Founder's story, 2026-11-25, summarised from his own words.
  founderNote: {
    text: [
      "When my car's suspension broke, I paid $4,000 for a full replacement because it felt like I had no choice. Later, a friend told me his mobile mechanic charges about half that for the same parts and labor.",
      "Most of us take a quote as it is and end up overpaying, and going to a mechanic is anxious because you never know what's fair. I don't want that to happen to anyone else.",
    ],
    by: 'Mustaqim Bin Burhanuddin, Co-Founder & CEO',
  },
  // Cropped below the car on the upper lift: its license plate isn't ours to publish.
  founderCar: { src: brokenCar, alt: "Mustaqim's car on the lift at the repair shop." },
  // Confirmed 2026-11-25. Marketing and recruiting run side by side, then merge into the App Store launch; Android follows.
  milestones: [
    { name: 'Founded', label: 'Apr 2026', state: 'done', col: 1, lane: 'main' },
    { name: 'Published our promotional website', label: 'Oct 2026', state: 'done', col: 2, lane: 'main' },
    { name: 'Built and launched the web app', label: 'Nov 2026', state: 'done', col: 3, lane: 'main', fork: true },
    { name: 'Marketing', label: 'Dec 2026', state: 'now', col: 4, lane: 'main', parallel: true },
    { name: 'Recruiting mechanics', label: 'Dec 2026', state: 'now', col: 4, lane: 'branch' },
    { name: 'Launched on the App Store', label: 'Live', state: 'done', col: 5, lane: 'main' },
    { name: 'Android on Google Play', label: 'In progress', state: 'next', col: 6, lane: 'main' },
    { name: 'More to come', label: 'Later', state: 'later', col: 7, lane: 'main', last: true },
  ],
  // Cropped to the video tiles only: the original shows the Meet link, tabs and internal notes.
  groupPhoto: { src: groupPhoto, alt: 'The four RevX.website teammates standing together on the UC San Diego campus at golden hour.', caption: 'From left to right: Eliot, Steph, Piqim, Jaynie.' },
  behindTheScenes: { src: teamCall, alt: 'RevX.website teammates on a Google Meet video call.' },
  // Confirmed by the founder 2026-11-24. Supporters, not investors: never say "backed by".
  helpers: [
    { name: 'The Basement @ UCSD', what: 'Helped us get RevX.website off the ground, and connected the founders who started it.', logo: basementLogo },
    { name: 'Triton Web Developers', what: 'A UC San Diego student team that builds websites for campus clubs and projects. They designed and built this website.', url: 'https://tritonwebdev.github.io/', logo: tritonWebDevLogo },
    { name: 'Daniel Zhang', what: "Led the major overhaul of the app's frontend and built it out.", url: 'https://www.linkedin.com/in/daniel-zhang-78a2773a4/', logo: danielPhoto },
  ],
};
