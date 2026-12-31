# Archivara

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

The repository now contains a Next.js application foundation, a sample catalogue, library search/filtering, work detail pages, a reading-room placeholder, and an expanded Prisma schema for languages, editions, contributors, sources, rights, and editorial status. The catalogue is still sample data; database connectivity, authentication, verified full-text content, and production deployment are not yet complete.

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
