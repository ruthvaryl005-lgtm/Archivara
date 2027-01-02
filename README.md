# Archivara

![A walkthrough of the Archivara Home, Library and External catalogue pages on a laptop](docs/preview.gif)

**The World's Knowledge, Preserved.**

Archivara is a multilingual global knowledge library designed to make knowledge discoverable, understandable, and connected across languages, cultures, disciplines, and time.

## Vision

Bring books, primary sources, original research, careful explanations, and cross-cultural perspectives into one trustworthy knowledge platform.

## Language scope

Archivara is designed for **all international languages**, not a fixed shortlist. The platform will use an extensible language system so additional languages, regional variants, and writing systems can be supported without redesigning the product.

The first development and testing languages include English, Spanish, Kiswahili, Chinese, Japanese, French, and Swedish. These are an initial rollout set, not the platform's limit.

Language support will account for:

- Language and regional-variant identifiers (for example, locale tags)
- Multiple scripts and writing systems
- Right-to-left and left-to-right layouts
- Unicode text, diacritics, and appropriate fonts
- Original works, human translations, machine translations, and AI-assisted translations as clearly labelled versions
- Search and discovery across languages, with language-aware indexing
- Translation provenance, review status, and quality indicators

Coverage will be expanded progressively and transparently. A language will not be described as fully supported until its interface, search, content rendering, and relevant accessibility features have been tested.

## Planned capabilities

- Curated library of books, chapters, documents, and collections
- Clear separation of original texts, translations, summaries, and commentary
- Multilingual search and discovery
- Research workspace with citations and source provenance
- Side-by-side comparisons across texts, traditions, and ideas
- AI-assisted explanations grounded in cited sources
- Audio narration and text-to-speech
- Knowledge graph linking people, places, works, concepts, and events
- Editorial review and content administration

## Principles

1. **Source transparency:** show where every claim and text comes from.
2. **Respect for rights:** publish only material we have permission to use, material in the public domain, or material otherwise lawfully available. Link to authorized full texts when needed.
3. **Faithful representation:** distinguish source content from interpretation and AI-generated commentary.
4. **Multilingual integrity:** preserve original language and identify translation choices.
5. **International scope:** represent cultures and traditions fairly, without privileging one worldview.
6. **Accessibility:** design for readable, searchable, and listenable knowledge.

## Initial technical direction

- Next.js / React
- Tailwind CSS
- Neon / PostgreSQL
- Prisma
- Multilingual search and audio services (to be selected after requirements and cost review)

## Development status

The repository contains the Next.js 16 application, cover-based external book discovery, a catalogue service with preview fallback, edition detail pages, a publisher pricing desk, and an Archivara Studio experience for rights-reviewed audio and video resources. The Render deployment runs in preview mode until the Neon database is connected. Authentication, publisher onboarding, checkout, verified full-text content, and publisher payouts are not yet enabled. The catalogue now fetches chapter text only for an individual reader request, rather than including full chapters in global catalogue results.

## Catalogue engine setup

The library routes use a server-side catalogue service. When `DATABASE_URL` is configured, searches, language filters, categories, and work detail pages read published records from PostgreSQL through Prisma. Without a database connection, the app uses clearly identified preview records so the interface remains inspectable during development.

### Local database workflow

1. Copy `.env.example` to `.env` and add your private Neon PostgreSQL connection string as `DATABASE_URL`.
2. Install dependencies with `npm install`.
3. Generate Prisma Client with `npm run db:generate`.
4. Create and apply the initial development migration with `npm run db:migrate`.
5. Populate the starter language registry with `npm run db:seed`.
6. Run the app with `npm run dev`.

Useful commands:
- `npm run db:validate` — validate the Prisma schema.
- `npm run db:deploy` — apply committed migrations in deployment environments.
- `npm run db:studio` — inspect database records locally.
- `npm run check` — lint, type-check, validate the schema, and build.

The starter language seed is intentionally small. The language table accepts additional BCP 47 tags and script identifiers; it is not a claim that every language has already been populated or fully tested.

Only records with an approved publication status and a published edition are shown in the public catalogue. Each edition must have its own rights and provenance review before full text is released. Do not mark a record published merely to make it appear in the catalogue.


## Publishing and pricing

The Publishing Desk at `/publish` explains the planned publisher workflow and suggested launch price bands. Prices are stored per edition in integer minor units (`priceCents`) with an ISO-style currency code (`currency`); no payment is collected by the current deployment.

Suggested starting retail ranges (USD):
- Short works: $0.99–$2.99
- Standard digital books: $3.99–$6.99
- Specialist editions: $7.99–$12.99
- Audiobook editions: $4.99–$14.99

These are planning guidelines, not automatic prices or a guarantee of market demand. Public-domain source texts should remain freely accessible where possible. New translations, annotations, recordings, and other derivative editions require their own rights review. Payment processing, publisher identity verification, refunds, taxes, revenue shares, and payout controls must be implemented before sales are enabled. See docs/EDITORIAL_POLICY.md for the minimum rights, onboarding, ledger and payout controls.

The Prisma schema includes a `PublisherSubmission` model for future editorial intake. The live site does not yet accept or store submissions because a database, secure publisher accounts, and manuscript storage are not configured.

## Archivara Studio: audio and video

The Studio is available at `/studio`, and work pages include a media panel. The data model supports:
- `AUDIO_NARRATION` and `AUDIO_OVERVIEW` resources with native browser audio playback.
- `EXPLAINER_VIDEO` resources, including privacy-enhanced YouTube embeds for approved links.
- Captions, transcripts, language tags, duration, and explicit rights-verification state.
- `STUDY_GUIDE` resources.

Only resources marked published and rights-verified are returned to public work pages. No audiobook files or explanatory videos are bundled as sample content; the Studio will show an honest empty state until approved media is added.

## Production prerequisites

The Render service currently has no environment variables configured. In particular, `DATABASE_URL` is absent, so the site uses its preview catalogue. The project has moved from unsupported Prisma 6 to supported Prisma 7; Prisma 8 is a separate major migration and must not be applied with `npm audit fix --force`. Before enabling publisher submissions or persistent content:
1. Create the Neon PostgreSQL database and add its private connection string to Render as `DATABASE_URL`.
2. Generate and review the initial Prisma migration against the empty database, then apply it with `npm run db:deploy`.
3. Configure authentication and role-based publisher/editor access.
4. Add private object storage for manuscripts and audio/video assets; never store uploaded binaries in the Git repository.
5. Integrate a payment provider only after checkout, tax, refunds, publisher verification, and payout rules have been reviewed.
6. Add editorial tooling for rights evidence, approval, takedowns, and resource moderation.

Do not publish or sell an edition until the relevant rights holder and distribution permission have been verified.
