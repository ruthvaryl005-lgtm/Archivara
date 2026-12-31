# Archivara — Architecture Foundation

**Product:** A global, multilingual knowledge library  
**Tagline:** The World's Knowledge, Preserved.  
**Status:** Living architecture document — public preview deployment, catalogue UI, publisher pricing desk, and media-studio framework are implemented; persistent database, publisher accounts, checkout, and real media content remain in progress.

## 1. Product direction

Archivara is a research-oriented library for discovering, reading, understanding, comparing, and preserving knowledge from different cultures, disciplines, and periods.

It is not merely a dictionary or a machine-translation app. It must preserve the identity and provenance of each work while making related editions, translations, commentary, and research discoverable.

## 2. Technology foundation

- **Web framework:** Next.js 16
- **UI:** React and CSS design system
- **Database:** Neon (managed PostgreSQL)
- **Data access:** Prisma ORM 7 with the PostgreSQL driver adapter
- **File and media storage:** Select an object-storage provider during implementation; do not store large book files or audio blobs directly in PostgreSQL.
- **Search:** Start with PostgreSQL for structured and basic text search. Evaluate a dedicated multilingual search service when real content and language coverage justify it.
- **AI and translation providers:** Provider-neutral integration; choose only after evaluating quality, privacy, availability, and cost.

## 3. Global language model

Do not hard-code a seven-language limit or assume one language equals one writing system.

Use BCP 47 language tags for language and regional variants (for example, `en`, `en-GB`, `pt-BR`, `zh-Hans`, `zh-Hant`, `ar`). Maintain a language registry that can grow over time.

Each language record should support:
- BCP 47 tag and, where available, ISO 639 identifiers
- Display names and native names
- Script identifier (ISO 15924 where available)
- Writing direction: left-to-right or right-to-left
- Publication/support status

Store original-language identity separately from the language of each edition. A work may have multiple editions in the same language, multiple translations, and regional variants. Never overwrite an original text with a translation.

## 4. Core data model

| Entity | Purpose |
|---|---|
| Language | Registry of languages, scripts, and locale variants |
| Work | The intellectual work, independent of a particular edition |
| Edition | A specific published or curated expression of a work in a language |
| Chapter | Ordered sections belonging to an edition |
| Contributor | Author, translator, editor, narrator, or other credited person |
| WorkContributor | Connects contributors to works with a defined role |
| Collection | Curated library groupings |
| CollectionItem | Ordered works or editions within a collection |
| Source | Bibliographic or archival source and provenance details |
| RightsRecord | Copyright, licence, public-domain status, permissions, and usage notes |\n| PublisherSubmission | Publisher intake metadata, requested price, rights evidence, and editorial status |\n| LearningResource | Rights-verified audio narration, video explainers, transcripts, captions, and study guides |
| Citation | References supporting claims, explanations, or research |
| Annotation | Notes attached to a work, edition, or chapter |
| ResearchNote | User's saved research and analysis |
| AudioAsset | Narration/audio metadata and storage location |
| KnowledgeEntity | A named person, place, concept, event, or other subject |
| KnowledgeRelation | A sourced relationship between knowledge entities |
| ReviewRecord | Editorial review and publication workflow |
| User / Role | Accounts and permissions for readers, researchers, and editors |

### Key relationships

- One **Work** can have many **Editions**.
- Each **Edition** has one primary language and may identify the edition it translates or adapts.
- One **Edition** has many ordered **Chapters**.
- A **Work** can have many contributors, each with a role.
- A **Collection** can contain many works or editions.
- A **Chapter**, annotation, or research claim can link to one or more citations.
- Rights and provenance must be recorded at the appropriate work/edition/source level.

## 5. Important content and rights rules

1. Keep original text, translations, summaries, and commentary as distinct content types.
2. Record the translator and source edition whenever known.
3. Record provenance and rights before making full text publicly readable.
4. Do not assume that a work is public domain simply because it is old, online, or translated.
5. For copyrighted material without permission, support lawful metadata, links, short permitted quotations, summaries, and original commentary rather than reproducing the full text.
6. Label machine-assisted translations and editorial status clearly; do not present unreviewed output as verified.

## 6. Search and language experience

- Search works by title, contributor, subject, language, period, and source.
- Allow discovery across languages, while showing the language of each result.
- Respect right-to-left layout and script-specific typography.
- Do not promise equally strong full-text search for every language from PostgreSQL alone. Test representative scripts and add a specialist search engine if needed.
- Keep language names, native labels, and UI translations separate from the underlying content.

## 7. Security and editorial workflow

- Use server-side authorization and least-privilege roles.
- Keep database credentials and provider keys on the server; never expose secrets in browser code or Git.
- Separate draft, review, approved, and published states.
- Track who created or changed editorial content.
- Validate uploads and store media outside the relational database.
- Back up the database and test restoration before production launch.

## 8. Visual identity — KRYPTONIX-inspired luminous aesthetic

Archivara should use the same visual language as KRYPTONIX-NEXUS: deep obsidian foundations, rich purple surfaces, luminous multicolour gradients, metallic gold shimmer, glowing borders, and restrained sparkle effects. Adapt the system to a welcoming knowledge-library experience rather than copying KRYPTONIX branding or product layouts.

### Core palette
- Obsidian black: `#08070C`
- Deep charcoal-purple: `#15131D`
- Graphite violet: `#23202E`
- Muted purple-grey: `#3A364B`
- Royal lavender: `#C4B5FD`
- Violet: `#A855F7`
- Sky blue: `#7DD3FC`
- Ice blue: `#BAE6FD`
- Soft pink: `#F5D0FE`
- Metallic gold: `#C89B3C`
- Gold highlight: `#E8C97A`

### Signature effects
- Animated rainbow gradient borders that transition through warm pink, gold, yellow, green, cyan, and violet.
- Soft purple and blue ambient glows behind key headings and hero content.
- Gold foil typography and subtle moving shimmer on selected accents.
- Luminous gradient card outlines with dark inner surfaces.
- Occasional tiny twinkling particles/sparkles, used sparingly.
- Rich layered shadows and subtle gradients rather than flat grey panels.

### Welcome page direction
The introduction page must immediately communicate warmth, discovery, and wonder. Its hero should have a noticeable but elegant glowing lavender-purple aura, with blue and rainbow light accents around the edges. Use an atmospheric dark background, luminous typography, and an inviting primary action. The glow should be visible—not merely a faint purple tint—but text and controls must remain easy to read.

Use the same visual effects system across the product for selected buttons, feature cards, focus states, and important panels. Keep motion smooth and provide reduced-motion support. Do not animate every element at once.

## 9. Introduction / welcome page direction

The first page should feel like entering a beautifully curated world library: welcoming, calm, luminous, and quietly inspiring.

### Visual treatment
- Keep the overall canvas charcoal/graphite, with silver or platinum text.
- Give the hero area a **soft glowing light-purple / lavender aura**. Use a diffused radial glow behind the main heading, not a harsh neon block.
- Blend the lavender glow subtly into midnight blue; reserve champagne gold for tiny details such as a divider, emblem, or small accent.
- Keep the glow behind text and controls so contrast and readability remain strong.
- Use restrained motion only: a slow, subtle glow or fade-in, with a reduced-motion option.
- The page must remain elegant on mobile and desktop, with accessible contrast.

Suggested hero copy:

**Eyebrow:** A WORLD OF KNOWLEDGE, OPEN TO YOU

**Headline:** Every book opens a world. Every language brings it closer.

**Welcome message:** Welcome to Archivara — a place to wander through ideas, discover stories across cultures, and explore the knowledge generations have left behind. From timeless classics to overlooked histories, from distant philosophies to new discoveries, there is always another world waiting between the pages.

**Primary action:** Explore the Library

**Secondary action:** Discover What Archivara Is

**Small closing line:** Many voices. Many languages. An ever-growing world of knowledge.

This is original product copy for Archivara, not a quotation.

## 10. Build sequence

1. Confirm this architecture and create the database schema.
2. Create the Next.js application and establish design tokens/components.
3. Connect Neon and Prisma using environment variables kept out of Git.
4. Implement the language registry and core library entities.
5. Build editorial workflows and a small, rights-cleared sample collection.
6. Build the introduction page and responsive library experience using the visual direction above.
7. Build the reader, collections, and search.
8. Add citations, research tools, and comparisons.
9. Add audio and AI-assisted features behind clear quality, provenance, privacy, and cost controls.
10. Test accessibility, right-to-left layouts, scripts, backups, and security before launch.

## 11. Current implementation status

Implemented in the repository:
- Next.js application foundation and responsive visual system.
- Sample catalogue browsing, search, and filters.
- Work detail pages and a reading-room placeholder.
- Prisma models for language records, works, editions, chapters, contributors, source provenance, rights records, and editorial publication states.
- GitHub Actions quality-check workflow configuration.

Not yet complete:
- Live Neon database connection and migrations.
- Database-backed catalogue queries and language registry administration.
- Authentication, user accounts, editorial dashboard, and media storage.
- Verified full-text editions and production deployment.

The sample catalogue is demonstration metadata only. Do not treat it as a verified or complete collection.
