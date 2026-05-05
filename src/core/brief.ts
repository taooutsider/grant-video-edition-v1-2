import crypto from "node:crypto";
import { z } from "zod";
import type { CreatorBrief } from "./types";

const briefSchema = z.object({
  id: z.string().trim().min(1).optional(),
  title: z.string().trim().min(1),
  source: z.string().trim().min(1),
  formats: z
    .array(z.enum(["vertical", "square", "wide"]))
    .min(1)
    .default(["vertical"]),
  language: z.enum(["pt", "en", "auto"]).default("pt"),
  captionStyle: z.enum(["emphasis", "clean", "karaoke"]).default("emphasis"),
  brand: z.enum(["tao-outsider", "personal", "neutral"]).default("tao-outsider"),
  hook: z.string().trim().default(""),
  cta: z.string().trim().default(""),
  notes: z.string().trim().default(""),
  startAtSeconds: z.number().nonnegative().default(0),
  endAtSeconds: z.number().positive().nullable().default(null),
});

export const toSlug = (value: string): string => {
  const slug = value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-{2,}/g, "-")
    .toLowerCase();

  return slug || "video";
};

export const parseBrief = (input: unknown): CreatorBrief => {
  const parsed = briefSchema.parse(input);
  const id = parsed.id
    ? toSlug(parsed.id)
    : `${toSlug(parsed.title)}-${crypto.randomBytes(3).toString("hex")}`;

  if (parsed.endAtSeconds !== null && parsed.endAtSeconds <= parsed.startAtSeconds) {
    throw new Error("endAtSeconds must be greater than startAtSeconds.");
  }

  return {
    ...parsed,
    id,
  };
};
