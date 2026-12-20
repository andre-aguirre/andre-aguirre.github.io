# andre-aguirre.github.io

Personal academic website of Andre Aguirre, served at <https://andre-aguirre.github.io/>.

It is a static site built with [Astro](https://astro.build/). GitHub Actions builds it on every push to `main` and publishes it to GitHub Pages. There is no server, database or paid service.

## Running it locally

Node 22 or later.

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # type check, then build into dist/
npm run preview    # serve dist/ to check the production build
```

## Where things live

```
src/data/          Content. Edit these files to update the site.
  site.ts          Name, profiles (ORCID, LinkedIn, GitHub), affiliations, interests, navigation
  publications.ts  Manuscripts, software and conference abstracts
  presentations.ts Posters and talks, grouped by meeting
  research.ts      Research projects by institution, with completed, ongoing and planned work
  experience.ts    Positions, programs, clinical work, leadership, education, skills
  honors.ts        Awards, scholarships and competitive programs
  projects.ts      Software and other projects
  news.ts          Short dated updates on the home page
src/pages/         One file per page (index, about, research, publications, ...)
src/components/    Small shared pieces (author lists, icons, profile links)
src/layouts/       Base.astro: page head, metadata, header and footer
src/lib/schema.ts  Schema.org structured data (the Person entity and page types)
src/styles/        global.css: colours, type and shared layout
src/assets/photos/ Photographs, already cropped and stripped of metadata
public/            Files served as they are: CV PDF, social preview image, robots.txt, llms.txt
scripts/           prepare-images.mjs, which makes the photographs above
```

Original files (CV drafts, photographs, application materials) belong in `_private/`, which git ignores. Nothing in that folder is ever committed.

## Common updates

**A new publication.** Add an entry at the top of its group in `src/data/publications.ts`. Set `status` to `in-preparation`, `submitted`, `under-review` or `published`, and add `doi` (and `pmid` if it has one) once it appears. The Publications page, home page and CV page pick it up.

**A new poster or talk.** Add the meeting to `src/data/presentations.ts`, or add an item to an existing meeting. Put an asterisk after the presenting author, as in `Aguirre AA*`.

**A new position or award.** Edit `src/data/experience.ts` or `src/data/honors.ts`. If the position changes his main affiliation or title, also update `affiliations` and `jobTitle` in `src/data/site.ts`, since those feed the structured data.

**A new profile** (Google Scholar, ResearchGate, an institutional page). Add it to `profiles` in `src/data/site.ts`. It then appears in the footer, on the Contact page and in the Person `sameAs` list.

**A new CV.** Replace `public/Andre-Aguirre-CV.pdf` (keep the file name) and change `cv.updated` in `src/data/site.ts`.

**A new photograph.** Put the original in `_private/photos/`, adjust `scripts/prepare-images.mjs`, and run `npm run images`. Use the same headshot here and on ORCID, LinkedIn and GitHub.

After any change to facts, update `DATE_MODIFIED` in `src/lib/schema.ts` so search engines see the page as revised.

## Search and structured data

- Every page carries one JSON-LD graph with the same `Person` node, `@id` `https://andre-aguirre.github.io/#person`. The home and About pages are `ProfilePage`s with that person as `mainEntity`; the others refer to it with `about`.
- `sameAs` lists only profiles that belong to Andre. Add new ones there rather than in page code.
- `sitemap.xml` is generated at build time. `robots.txt` also lists the sitemaps of the Astra3 and Project BloodLine sites, which share this domain, so keep those lines.
- `89c64ceaa8bbd3f974b9e1b41bd0988e.txt` in `public/` is the IndexNow key for this domain. Do not delete it.

## Design

Type is STIX Two Text, the face built for scientific publishing, self-hosted through Fontsource. Links and structure use a hematoxylin violet (`--hema`), and eosin pink (`--eosin`) is kept for small marks such as the presenting-author asterisk and affiliation numbers. The home page is set like an article title page: name, numbered affiliations, ORCID iD, summary and keywords.
