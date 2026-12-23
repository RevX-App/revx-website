import type { ImageMetadata } from 'astro';
import stephPhoto from './assets/team/steph.jpeg';
import piqimPhoto from './assets/team/piqim.jpeg';
import eliotPhoto from './assets/team/eliot.jpeg';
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
    title: 'Co-Founder & CEO',
    study: "Math-CS '28",
    line: 'Leads the team and makes the executive calls for the company.',
    linkedin: 'https://www.linkedin.com/in/piqim/',
    site: 'https://piqim.com',
  },
  {
    name: 'Stephanie Kovalchuk-Lum',
    photo: stephPhoto,
    photoFocus: '50% 47%',
    title: 'Founder',
    study: "Cog Sci, UI/UX Design '29",
    line: 'Shadowing Mustaqim and making executive decisions.',
    linkedin: 'https://www.linkedin.com/in/stephaniekovalchuk-lum/',
  },
  {
    name: 'Eliot Boda',
    photo: eliotPhoto,
    photoFocus: '50% 50%',
    title: 'CTO',
    study: "CS '28",
    line: "Product lead; builds the technical solutions behind RevX.website's goals.",
    linkedin: 'https://www.linkedin.com/in/eliotboda/',
    site: 'https://eliotboda.dev/',
  },
  {
    name: 'Jaynie Schnell',
    photo: jayniePhoto,
    photoFocus: '44% 47%',
    title: 'Head of Marketing',
    study: "Clinical Psychology '27",
    line: "Built the foundation for the company's marketing strategy.",
    linkedin: 'https://www.linkedin.com/in/jaynie-schnell/',
    site: 'https://jaynie.me',
  },
];
