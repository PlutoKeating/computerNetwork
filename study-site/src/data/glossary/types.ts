/**
 * One English term as it appears on the (English-language) exam.
 * - abbr: abbreviation if the exam uses one (e.g. "CSMA/CD"); omit when the term is never abbreviated.
 * - en: full English name exactly as the exam materials write it.
 * - zh: Chinese name used on this site (the term used in the exam QA doc).
 * - words: word-by-word gloss of `en`, in order: [English word or short phrase, Chinese meaning].
 * - plain: plain-language Chinese explanation of what the full name literally says, written to help remember it.
 */
export interface GlossaryEntry {
  abbr?: string;
  en: string;
  zh: string;
  words: [string, string][];
  plain: string;
}

export type Glossary = Record<string, GlossaryEntry>;
