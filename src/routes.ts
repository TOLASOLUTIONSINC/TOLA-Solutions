// Real page addresses (/about/, /programs/ ...) so search engines index every page on its own.
import type { PageRoute } from './types';

export const SITE_URL = 'https://tolasolutions.org';

export const PAGE_META: Record<PageRoute, { title: string; description: string }> = {
  home: {
    title: 'TOLA Solutions, Inc. | Youth Mentoring & Human Services in Deltona, Florida',
    description: 'TOLA Solutions, Inc. is a 501(c)(3) youth mentoring nonprofit in Deltona, Florida, offering human services for youth and families in Volusia, Lake and Seminole Counties: peer mentoring, after-school mentoring and life skills.',
  },
  about: {
    title: 'About TOLA Solutions | Our Mission, Story & Board',
    description: 'Meet TOLA Solutions, Inc., a community-based 501(c)(3) youth mentoring and human services organization in Central Florida: our mission, our story and the board behind it.',
  },
  programs: {
    title: 'Youth Programs | Mentoring, Life Skills & Family Support | TOLA Solutions',
    description: 'Peer mentoring, after-school mentoring, life-skills training, community inclusion and youth development programs for families across Volusia, Lake and Seminole Counties, Florida.',
  },
  'get-involved': {
    title: 'Get Involved | Volunteer, Partner or Mentor | TOLA Solutions',
    description: 'Volunteer, mentor or partner with TOLA Solutions to support youth and families in Deltona and Central Florida.',
  },
  contact: {
    title: 'Contact TOLA Solutions | Deltona, Florida Youth Mentoring',
    description: 'Contact TOLA Solutions, Inc. in Deltona, Florida about youth mentoring programs, volunteering, partnerships and donations.',
  },
  donation: {
    title: 'Donate | Support Youth Mentoring in Central Florida | TOLA Solutions',
    description: 'Give to the TOLA Solutions Community Impact Fund. Your tax-deductible donation to our 501(c)(3) supports mentoring, life skills and community inclusion for Central Florida youth.',
  },
  blogs: {
    title: 'Blog | News & Stories from TOLA Solutions',
    description: 'News, stories and updates from TOLA Solutions, Inc. and the youth and families we serve in Central Florida.',
  },
  privacy: {
    title: 'Privacy Policy | TOLA Solutions',
    description: 'How TOLA Solutions, Inc. collects, uses and protects information from website visitors, families, volunteers and donors.',
  },
  'thank-you': {
    title: 'Thank You | TOLA Solutions',
    description: 'Thank you for reaching out to TOLA Solutions, Inc.',
  },
};

export const ROUTES = Object.keys(PAGE_META) as PageRoute[];
export const pathOf = (page: PageRoute) => (page === 'home' ? '/' : `/${page}/`);
export const pageFromPath = (pathname: string): PageRoute | null => {
  const seg = pathname.replace(/^\/+|\/+$/g, '').split('/')[0];
  if (!seg) return 'home';
  return (ROUTES as string[]).includes(seg) ? (seg as PageRoute) : null;
};
