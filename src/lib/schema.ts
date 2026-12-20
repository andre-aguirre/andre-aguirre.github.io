// Schema.org structured data. One Person node, with one @id, is defined here and
// emitted on every page; pages refer to it by @id. Everything comes from the
// data files, so the markup cannot drift from the visible content.

import { SITE_URL, person, profiles, affiliations, knowsAbout } from '../data/site';
import { honors } from '../data/honors';

type Node = Record<string, unknown>;

export const ids = {
  person: person.id,
  website: `${SITE_URL}/#website`,
  portrait: `${SITE_URL}/#portrait`,
  utsa: `${SITE_URL}/#utsa`,
  uthealth: `${SITE_URL}/#uthealth`,
};

export const PORTRAIT_URL = `${SITE_URL}/andre-aguirre.jpg`;

// The day the content was last revised. Update when you change the site's facts.
export const DATE_MODIFIED = '2026-12-20';
export const DATE_CREATED = '2026-12-20';

export function personNode(): Node {
  const [utsa, uth] = affiliations;
  return {
    '@type': 'Person',
    '@id': ids.person,
    name: person.name,
    alternateName: person.alternateNames,
    givenName: person.givenName,
    familyName: person.familyName,
    url: `${SITE_URL}/`,
    mainEntityOfPage: `${SITE_URL}/`,
    image: {
      '@type': 'ImageObject',
      '@id': ids.portrait,
      url: PORTRAIT_URL,
      contentUrl: PORTRAIT_URL,
      width: 600,
      height: 600,
      caption: person.name,
    },
    description: person.description,
    jobTitle: person.jobTitle,
    worksFor: { '@id': ids.uthealth },
    affiliation: [
      { '@type': 'CollegeOrUniversity', '@id': ids.utsa, name: utsa.org, url: utsa.url },
      {
        '@type': 'Organization',
        '@id': ids.uthealth,
        name: uth.org,
        url: uth.url,
        department: [
          { '@type': 'Organization', name: 'Research Imaging Institute' },
          { '@type': 'Organization', name: 'Glenn Biggs Institute for Alzheimer’s and Neurodegenerative Diseases' },
        ],
      },
    ],
    memberOf: [
      { '@type': 'Organization', name: 'World Molecular Imaging Society' },
      { '@type': 'Organization', name: 'Alzheimer’s Association International Society to Advance Alzheimer’s Research and Treatment (ISTAART)' },
      { '@type': 'Organization', name: 'Ronald E. McNair Postbaccalaureate Achievement Program, The University of Texas at San Antonio' },
    ],
    knowsAbout,
    knowsLanguage: [
      { '@type': 'Language', name: 'English', alternateName: 'en' },
      { '@type': 'Language', name: 'Spanish', alternateName: 'es' },
    ],
    homeLocation: {
      '@type': 'Place',
      address: { '@type': 'PostalAddress', addressLocality: 'San Antonio', addressRegion: 'TX', addressCountry: 'US' },
    },
    email: `mailto:${person.email}`,
    contactPoint: [
      { '@type': 'ContactPoint', contactType: 'research', email: person.emails.research },
      { '@type': 'ContactPoint', contactType: 'university', email: person.emails.utsa },
      { '@type': 'ContactPoint', contactType: 'personal', email: person.emails.personal },
    ],
    identifier: {
      '@type': 'PropertyValue',
      propertyID: 'ORCID',
      value: profiles[0].handle,
      url: profiles[0].url,
    },
    award: honors.map((h) => `${h.title}, ${h.by} (${h.date})`),
    sameAs: profiles.map((p) => p.url),
  };
}

export function websiteNode(): Node {
  return {
    '@type': 'WebSite',
    '@id': ids.website,
    url: `${SITE_URL}/`,
    name: person.name,
    alternateName: 'Andre Aguirre, personal website',
    description: person.description,
    inLanguage: 'en-US',
    publisher: { '@id': ids.person },
    author: { '@id': ids.person },
  };
}

export interface PageSchemaInput {
  path: string; // e.g. "/about/"
  title: string;
  description: string;
  type?: 'ProfilePage' | 'WebPage' | 'CollectionPage' | 'ContactPage' | 'AboutPage';
  breadcrumb?: string; // label for the last crumb; omit on the home page
  extra?: Node[]; // additional nodes such as software
}

export function pageGraph(input: PageSchemaInput): Node {
  const url = `${SITE_URL}${input.path}`;
  const type = input.type ?? 'WebPage';
  const page: Node = {
    '@type': type,
    '@id': `${url}#webpage`,
    url,
    name: input.title,
    description: input.description,
    isPartOf: { '@id': ids.website },
    inLanguage: 'en-US',
    dateModified: DATE_MODIFIED,
    primaryImageOfPage: { '@id': ids.portrait },
  };

  if (type === 'ProfilePage') {
    page.mainEntity = { '@id': ids.person };
    page.dateCreated = DATE_CREATED;
  } else {
    page.about = { '@id': ids.person };
    page.author = { '@id': ids.person };
  }

  const graph: Node[] = [personNode(), websiteNode(), page];

  if (input.breadcrumb) {
    const crumbId = `${url}#breadcrumb`;
    page.breadcrumb = { '@id': crumbId };
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': crumbId,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: person.name, item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: input.breadcrumb, item: url },
      ],
    });
  }

  if (input.extra) graph.push(...input.extra);

  return { '@context': 'https://schema.org', '@graph': graph };
}
