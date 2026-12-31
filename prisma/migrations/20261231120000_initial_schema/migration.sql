-- Initial Archivara PostgreSQL schema.
CREATE TYPE "WritingDirection" AS ENUM ('LTR', 'RTL');
CREATE TYPE "EditionKind" AS ENUM ('ORIGINAL', 'TRANSLATION', 'ADAPTATION', 'ANTHOLOGY');
CREATE TYPE "PublicationStatus" AS ENUM ('DRAFT', 'IN_REVIEW', 'APPROVED', 'PUBLISHED', 'WITHDRAWN');
CREATE TYPE "RightsStatus" AS ENUM ('PUBLIC_DOMAIN', 'OPEN_LICENSE', 'PERMISSION_GRANTED', 'LINK_ONLY', 'RESTRICTED', 'UNVERIFIED');
CREATE TYPE "LearningResourceType" AS ENUM ('AUDIO_NARRATION', 'EXPLAINER_VIDEO', 'AUDIO_OVERVIEW', 'STUDY_GUIDE');
CREATE TYPE "SubmissionStatus" AS ENUM ('PENDING', 'UNDER_REVIEW', 'NEEDS_CHANGES', 'ACCEPTED', 'DECLINED');

CREATE TABLE "Language" (
  "tag" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "nativeName" TEXT,
  "script" TEXT,
  "direction" "WritingDirection" NOT NULL DEFAULT 'LTR',
  "isActive" BOOLEAN NOT NULL DEFAULT true,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "Language_pkey" PRIMARY KEY ("tag")
);
CREATE TABLE "Work" (
  "id" TEXT NOT NULL,
  "slug" TEXT NOT NULL,
  "title" TEXT NOT NULL,
  "originalTitle" TEXT,
  "description" TEXT,
  "category" TEXT NOT NULL DEFAULT 'Uncategorized',
  "originalLanguageTag" TEXT,
  "publicationYear" INTEGER,
  "status" "PublicationStatus" NOT NULL DEFAULT 'DRAFT',
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "Work_pkey" PRIMARY KEY ("id")
);
CREATE TABLE "Edition" (
  "id" TEXT NOT NULL,
  "workId" TEXT NOT NULL,
  "languageTag" TEXT NOT NULL,
  "title" TEXT NOT NULL,
  "kind" "EditionKind" NOT NULL,
  "sourceEditionId" TEXT,
  "publisher" TEXT,
  "publicationYear" INTEGER,
  "isbn" TEXT,
  "summary" TEXT,
  "coverUrl" TEXT,
  "coverSourceUrl" TEXT,
  "priceCents" INTEGER,
  "currency" TEXT NOT NULL DEFAULT 'USD',
  "status" "PublicationStatus" NOT NULL DEFAULT 'DRAFT',
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "Edition_pkey" PRIMARY KEY ("id")
);
CREATE TABLE "Chapter" (
  "id" TEXT NOT NULL,
  "editionId" TEXT NOT NULL,
  "position" INTEGER NOT NULL,
  "title" TEXT,
  "text" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "Chapter_pkey" PRIMARY KEY ("id")
);
CREATE TABLE "Contributor" (
  "id" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "sortName" TEXT,
  "biography" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "Contributor_pkey" PRIMARY KEY ("id")
);
CREATE TABLE "Credit" (
  "workId" TEXT NOT NULL,
  "contributorId" TEXT NOT NULL,
  "role" TEXT NOT NULL,
  CONSTRAINT "Credit_pkey" PRIMARY KEY ("workId", "contributorId", "role")
);
CREATE TABLE "Source" (
  "id" TEXT NOT NULL,
  "title" TEXT NOT NULL,
  "creator" TEXT,
  "publisher" TEXT,
  "publishedAt" TIMESTAMP(3),
  "url" TEXT,
  "archiveId" TEXT,
  "notes" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "Source_pkey" PRIMARY KEY ("id")
);
CREATE TABLE "EditionSource" (
  "editionId" TEXT NOT NULL,
  "sourceId" TEXT NOT NULL,
  "sourceRole" TEXT NOT NULL DEFAULT 'BIBLIOGRAPHIC',
  CONSTRAINT "EditionSource_pkey" PRIMARY KEY ("editionId", "sourceId", "sourceRole")
);
CREATE TABLE "RightsRecord" (
  "id" TEXT NOT NULL,
  "editionId" TEXT NOT NULL,
  "status" "RightsStatus" NOT NULL DEFAULT 'UNVERIFIED',
  "licenseName" TEXT,
  "licenseUrl" TEXT,
  "rightsHolder" TEXT,
  "evidenceUrl" TEXT,
  "verifiedBy" TEXT,
  "verifiedAt" TIMESTAMP(3),
  "territory" TEXT,
  "usageNotes" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "RightsRecord_pkey" PRIMARY KEY ("id")
);
CREATE TABLE "LearningResource" (
  "id" TEXT NOT NULL,
  "workId" TEXT NOT NULL,
  "editionId" TEXT,
  "type" "LearningResourceType" NOT NULL,
  "title" TEXT NOT NULL,
  "description" TEXT,
  "url" TEXT NOT NULL,
  "languageTag" TEXT,
  "transcript" TEXT,
  "captionsUrl" TEXT,
  "durationSeconds" INTEGER,
  "rightsVerified" BOOLEAN NOT NULL DEFAULT false,
  "status" "PublicationStatus" NOT NULL DEFAULT 'DRAFT',
  "sortOrder" INTEGER NOT NULL DEFAULT 0,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "LearningResource_pkey" PRIMARY KEY ("id")
);
CREATE TABLE "PublisherSubmission" (
  "id" TEXT NOT NULL,
  "workId" TEXT,
  "workTitle" TEXT NOT NULL,
  "authorName" TEXT NOT NULL,
  "submitterName" TEXT NOT NULL,
  "submitterEmail" TEXT NOT NULL,
  "languageTag" TEXT NOT NULL,
  "category" TEXT NOT NULL,
  "description" TEXT NOT NULL,
  "requestedPriceCents" INTEGER NOT NULL,
  "currency" TEXT NOT NULL DEFAULT 'USD',
  "rightsStatement" TEXT NOT NULL,
  "rightsEvidenceUrl" TEXT,
  "manuscriptUrl" TEXT,
  "coverUrl" TEXT,
  "status" "SubmissionStatus" NOT NULL DEFAULT 'PENDING',
  "reviewerNotes" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "PublisherSubmission_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "Work_slug_key" ON "Work"("slug");
CREATE INDEX "Work_title_idx" ON "Work"("title");
CREATE INDEX "Work_originalLanguageTag_idx" ON "Work"("originalLanguageTag");
CREATE INDEX "Work_status_idx" ON "Work"("status");
CREATE INDEX "Edition_workId_idx" ON "Edition"("workId");
CREATE INDEX "Edition_languageTag_idx" ON "Edition"("languageTag");
CREATE INDEX "Edition_status_idx" ON "Edition"("status");
CREATE INDEX "Edition_sourceEditionId_idx" ON "Edition"("sourceEditionId");
CREATE INDEX "Edition_priceCents_currency_idx" ON "Edition"("priceCents", "currency");
CREATE UNIQUE INDEX "Chapter_editionId_position_key" ON "Chapter"("editionId", "position");
CREATE INDEX "Contributor_name_idx" ON "Contributor"("name");
CREATE INDEX "Credit_contributorId_idx" ON "Credit"("contributorId");
CREATE INDEX "Source_title_idx" ON "Source"("title");
CREATE UNIQUE INDEX "RightsRecord_editionId_key" ON "RightsRecord"("editionId");
CREATE INDEX "LearningResource_workId_type_status_idx" ON "LearningResource"("workId", "type", "status");
CREATE INDEX "LearningResource_editionId_idx" ON "LearningResource"("editionId");
CREATE INDEX "PublisherSubmission_status_createdAt_idx" ON "PublisherSubmission"("status", "createdAt");
CREATE INDEX "PublisherSubmission_submitterEmail_idx" ON "PublisherSubmission"("submitterEmail");

ALTER TABLE "Edition" ADD CONSTRAINT "Edition_workId_fkey" FOREIGN KEY ("workId") REFERENCES "Work"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "Edition" ADD CONSTRAINT "Edition_languageTag_fkey" FOREIGN KEY ("languageTag") REFERENCES "Language"("tag") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "Edition" ADD CONSTRAINT "Edition_sourceEditionId_fkey" FOREIGN KEY ("sourceEditionId") REFERENCES "Edition"("id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "Chapter" ADD CONSTRAINT "Chapter_editionId_fkey" FOREIGN KEY ("editionId") REFERENCES "Edition"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "Credit" ADD CONSTRAINT "Credit_workId_fkey" FOREIGN KEY ("workId") REFERENCES "Work"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "Credit" ADD CONSTRAINT "Credit_contributorId_fkey" FOREIGN KEY ("contributorId") REFERENCES "Contributor"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "EditionSource" ADD CONSTRAINT "EditionSource_editionId_fkey" FOREIGN KEY ("editionId") REFERENCES "Edition"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "EditionSource" ADD CONSTRAINT "EditionSource_sourceId_fkey" FOREIGN KEY ("sourceId") REFERENCES "Source"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "RightsRecord" ADD CONSTRAINT "RightsRecord_editionId_fkey" FOREIGN KEY ("editionId") REFERENCES "Edition"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "LearningResource" ADD CONSTRAINT "LearningResource_workId_fkey" FOREIGN KEY ("workId") REFERENCES "Work"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "LearningResource" ADD CONSTRAINT "LearningResource_editionId_fkey" FOREIGN KEY ("editionId") REFERENCES "Edition"("id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "PublisherSubmission" ADD CONSTRAINT "PublisherSubmission_workId_fkey" FOREIGN KEY ("workId") REFERENCES "Work"("id") ON DELETE SET NULL ON UPDATE CASCADE;
