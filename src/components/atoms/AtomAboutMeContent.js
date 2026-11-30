import React from 'react';
import { ARISO_URL, SCISUMMARY_URL, PREVIEWS } from '../../data/links';
import Link from '../ExternalLink';
import { useHeroCopy } from '../../data/heroCopy';

// Copy is Erica's, from the Figma hero (Tailwind Portfolio, node 158:1376),
// with em dashes and exclamation points swapped for periods and commas per
// Portfolio/Canon/voice.md. Words are otherwise unchanged.
//
// Only the first paragraph sits in the about box, so the hero stays short.
// The rest are comments: pins on the edge of the box that open to read
// (`aboutComments` below, shown by components/comments/CommentPins.js).

const p = 'text-sm lg:text-base font-inter font-normal text-surface-foreground300-light dark:text-surface-foreground300-dark leading-relaxed';

// Every link here leaves the site, so each one is an ExternalLink: a new-tab
// icon, and for Ariso and SciSummary a picture of the page on hover.

// Bold words inside a comment, for a reader who skims.
const B = ({ children }) => (
  <strong className="font-semibold text-surface-foreground100-light dark:text-surface-foreground100-dark">{children}</strong>
);

// `preview` is what a pin shows before it is opened: the first words of the
// comment. `body` is the whole thing. `link` is optional: a page on the site
// with more, shown as a button under the comment. `title` is optional too: the
// heading on the open card, in place of "Comment".
export const aboutComments = [
  {
    id: 'hats',
    preview: "I've worn many hats in my career.",
    // Back on 2026-11-30 (Erica: "have a link in the i have worn many hats to my
    // side projects page like the about me comment does"). It was off from
    // 2026-11-19 while that page was empty. The page lists Education and
    // Founding Designer now (pages/SideProjectsPage.js).
    // TODO(Erica): the label is a placeholder in your voice. Change the words here.
    link: { to: '/side-projects', label: 'My Side Projects' },
    body: (
      <p>
        I've worn many hats in my career. I'm a{' '}
        <Link href="https://openaccess.cms-conferences.org/publications/book/978-1-964867-19-9/article/978-1-964867-19-9_22">published author in the AHFE journal</Link>,
        retired <Link href="https://www.memorisely.com/">teacher at Memorisely</Link>,
        a{' '}
        {/* The Figma said "co-founder" of both. LinkedIn, her named source, says
            Founding Experience Designer at SciSummary and Founder of Helix Booking,
            and so do the about box and the resume page. Changed 2026-11-18 so the
            roles agree. TODO(Erica): confirm. */}
        {/* Erica, 2026-11-19: "for the side project bubble im a founding designer at ariso". */}
        <Link href={ARISO_URL}>founding designer at Ariso</Link> and <Link href={SCISUMMARY_URL}>SciSummary</Link>,
        the founder of Helix Booking, a conference speaker, and{' '}
        <Link href="https://podcasts.apple.com/us/podcast/the-forward-slash-podcast/id1744372906?i=1000679262388">guest on the Forward Slash podcast</Link>,
        where I shared insights on UX and design leadership. Before diving into the world of UX, I brought characters to life as a performer at Disney, a role that probably explains my Energizer Bunny energy.
      </p>
    ),
  },
  {
    id: 'life',
    preview: "When I'm not building tech...",
    // The About page is the hobbies page, so this is the comment that points to it.
    // TODO(Erica): the label is a placeholder in your voice. Change the words here.
    link: { to: '/about', label: 'More About Me' },
    body: (
      <p>
        When I'm not building tech, you can find me experimenting with coffee art, enjoying adventures with my high school sweetheart (now husband), or brainstorming new ideas with my son. Life is one big, creative playground, and I wouldn't have it any other way.
      </p>
    ),
  },
  {
    // Erica, 2026-11-30: "Add a comment bubble to my main page maybe title it
    // thoughts." The points are hers (AI makes her faster, she looks at the
    // deeper problem, and influence, management, preference and risk tolerance
    // are the new markers, not token counts). The sentences are a first pass in
    // her voice. TODO(Erica): change the words here.
    id: 'thoughts',
    title: 'Thoughts on AI',
    preview: 'I love using AI because it makes me faster.',
    // Erica, 2026-11-30: "Bold the comments to make it easy to scan and drop the
    // last sentence". The bold words are the ones a skimmer should catch.
    body: (
      <>
        <p>
          I love using AI because it <B>makes me faster</B>. But I always look at <B>the deeper problem</B> first.
        </p>
        <p className="mt-3">
          Anyone can generate an interface now, so that no longer sets a product maker apart. The new markers are <B>influence, management, preference and risk tolerance</B>. How many gen AI tokens you can use isn't one of them.
        </p>
        <p className="mt-3">
          What matters more is <B>understanding a complicated problem</B> and using <B>good judgment</B> on it.
        </p>
      </>
    ),
  },
];

// The bottom margin leaves room for the pins, which sit on the box's bottom edge.
function AboutMeSection() {
  // A copy of Home for one reader can bring its own about text (data/heroCopy.js).
  const { about } = useHeroCopy();
  return (
    <div className="flex flex-col w-full items-start px-3 lg:px-4">
      <div className="mt-3 mb-8 lg:mt-4 lg:mb-9 text-left">
        {/* The first sentence is the through-line: what connects the leadership,
            consulting and founding design work (added 2026-11-18 for the Workiva
            application). TODO(Erica): pick the wording. Two other candidates are in
            Canon/workiva-role.md. */}
        {about ? <p className={p}>{about}</p> : (
        <p className={p}>
          I lead design for complicated enterprise products, and I still do the hands-on work as a founding designer on AI products.
          I'm bubbly, energetic, and always curious. I thrive on variety and excitement, which is why I'm never bored.
          By day, I'm a product consultant leading an AWS data migration and shaping AI product strategy for a global aerospace company.
          By night, I'm the Founding Experience Designer at{' '}
          <Link href={ARISO_URL} preview={PREVIEWS.ariso}>Ariso</Link>, <Link href={SCISUMMARY_URL} preview={PREVIEWS.scisummary}>SciSummary</Link>, and Helix.
        </p>
        )}
      </div>
    </div>
  );
}

export default AboutMeSection;
