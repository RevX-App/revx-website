import type { ImageMetadata } from 'astro';
import stephPhoto from './assets/team/steph.jpeg';
import piqimPhoto from './assets/team/piqim.jpeg';
import eliotPhoto from './assets/team/eliot.jpeg';
import danielPhoto from './assets/team/daniel.jpeg';
import jayniePhoto from './assets/team/jaynie.jpeg';

// Visible Home/Our story/Contact and the Organization markup come from this one list.
// Order is the org chart's: founders left to right, then the crew left to right.
// All are current UC San Diego students; `study` is major and class year.
// Schema `founder` is every title containing "found"; everyone else is `employee`.
export const team: {
  name: string;
  photo?: ImageMetadata; // missing = pending; Portrait shows initials
  photoFocus?: string; // face centre in the square crop (x% y%); Portrait zooms in on it
  title: string;
  study: string;
  line?: string;
  linkedin?: string;
  site?: string;
}[] = [
  {
    name: 'Mustaqim Bin Burhanuddin',
    photo: piqimPhoto,
    photoFocus: '50% 42%',
    title: 'Co-Founder & CTO',
    study: "Math-CS '28",
    line: 'Product lead; built the app.',
    linkedin: 'https://www.linkedin.com/in/piqim/',
    site: 'https://piqim.com',
  },
  {
    name: 'Stephanie Kovalchuk-Lum',
    photo: stephPhoto,
    photoFocus: '50% 47%',
    title: 'Founder & CEO',
    study: "Cog Sci, UI/UX Design '29",
    line: 'Bridging the gap between drivers and the mechanics they can trust.',
    linkedin: 'https://www.linkedin.com/in/stephaniekovalchuk-lum/',
  },
  {
    name: 'Jaynie Schnell',
    photo: jayniePhoto,
    photoFocus: '44% 47%',
    title: 'Head of Marketing',
    study: "Clinical Psychology '27",
    line: 'Marketing works when you relate.',
    linkedin: 'https://www.linkedin.com/in/jaynie-schnell/',
    site: 'https://jaynie.me',
  },
  {
    name: 'Daniel Zhang',
    photo: danielPhoto,
    photoFocus: '51% 47%',
    title: 'Lead Software Engineer',
    study: "AI '29",
    line: 'Builds the AI diagnosis: rule engine plus multimodal model.',
    linkedin: 'https://www.linkedin.com/in/daniel-zhang-78a2773a4/',
  },
  {
    name: 'Eliot Boda',
    photo: eliotPhoto,
    photoFocus: '50% 50%',
    title: 'Lead Software Engineer',
    study: "CS '28",
    line: 'Polishes the app: the UI details, fixes and finish.',
    linkedin: 'https://www.linkedin.com/in/eliotboda/',
    site: 'https://eliotboda.dev/',
  },
];
