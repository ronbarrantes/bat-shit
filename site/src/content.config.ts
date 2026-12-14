import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// One Markdown file per idea in src/content/ideas/.
// The field names and allowed values are documented in DUET_BRIEF.md
// ("Allowed field values"). A misspelled value fails the build on purpose,
// so a bad file shows up in the pull request's Vercel preview, not on the site.

export const KINDS = ["brand-new", "proven-new-angle", "boring-but-proven", "emerging", "bat-shit-crazy"] as const;
export const FORMS = ["software", "service", "physical", "marketplace", "content", "hybrid"] as const;
export const PAYERS = ["consumers", "small-businesses", "enterprise", "wealthy-individuals", "government-nonprofit"] as const;
export const TEAM_SIZES = ["solo", "small-team", "big-team"] as const;
export const CODING = ["none", "some", "a-lot"] as const;
export const COSTS = ["under-1k", "1k-10k", "10k-100k", "over-100k"] as const;
export const TIME = ["nights-weekends", "part-time", "full-time"] as const;
export const FIRST_DOLLAR = ["weeks", "months", "year-plus"] as const;
export const TEST_STATUS = ["queued", "testing", "working", "killed"] as const;

const score = z.number().int().min(1).max(5);

const ideas = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/ideas" }),
  schema: z.object({
    title: z.string(),
    oneLiner: z.string(),
    // "copy-and-niche" is the old name for "proven-new-angle"; still accepted so older files keep building.
    kind: z
      .enum([...KINDS, "copy-and-niche"])
      .transform((k) => (k === "copy-and-niche" ? "proven-new-angle" : k)),
    form: z.enum(FORMS),
    whoPays: z.array(z.enum(PAYERS)).min(1),
    // Free text so Duet can add new patterns as it finds them.
    patterns: z.array(z.string()).default([]),
    teamSize: z.enum(TEAM_SIZES),
    coding: z.enum(CODING),
    skills: z.array(z.string()).default([]),
    startupCost: z.enum(COSTS),
    timeCommitment: z.enum(TIME),
    timeToFirstDollar: z.enum(FIRST_DOLLAR),
    tags: z.array(z.string()).default([]),
    scores: z.object({ opportunity: score, proof: score, ease: score, crazy: score }),
    status: z.enum(["raw", "researched", "dead"]).default("raw"),
    author: z.enum(["duet", "claude", "community", "human"]),
    submittedBy: z.string().default(""),
    added: z.coerce.date(),
    updated: z.coerce.date(),
    sources: z.array(z.string().url()).default([]),
    // Ron's ranked shortlist (1 = best fit). Ideas without it stay in the full library.
    shortlist: z
      .object({
        rank: z.number().int().min(1).max(20),
        why: z.string(),
        test: z.enum(TEST_STATUS).default("queued"),
      })
      .optional(),
  }),
});

export const collections = { ideas };
