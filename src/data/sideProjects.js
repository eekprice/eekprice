import { education } from './education';
import { founding } from './founding';

// The items in the Side Projects menu in the nav, top to bottom
// (components/SideProjectsButton.js). An item with `to` is a page on this
// site. An item with `soon: true` shows greyed out and can't be picked: a
// placeholder until that page exists (Erica, 2026-11-20: "add a coming soon
// one too"). pages/SideProjectsPage.js draws the real ones as cards.
//
// Education's words come from its own page data, so they can't drift.
// `dot` is the small teal circle before the name in the menu (Erica,
// 2026-11-20: the Work menu has little squares, like stickies, so these get a
// circle in teal).
const DOT = 'bg-teal-600 dark:bg-teal-400';

export const sideProjects = [
  {
    to: '/education',
    dot: DOT,
    eyebrow: 'Teaching and speaking',
    title: education.title,
    text: education.intro,
    image: education.items[0].image,
    button: 'See Education',
  },
  // Erica, 2026-11-20: "make this item founding designer". Its page has real
  // content now, so it is a card on the Side Projects page too (2026-11-30),
  // with words and a picture from its own page data.
  {
    to: '/founding-designer',
    dot: DOT,
    eyebrow: 'Startups',
    title: founding.title,
    text: founding.tagline,
    image: '/images/founding/scisummary-library.webp',
    button: 'See Founding Designer',
  },
];
