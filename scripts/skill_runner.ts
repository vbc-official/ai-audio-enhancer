import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
  "slug": "ai-audio-enhancer",
  "title": "AI Audio Enhancer - Diagnose audio issues and configure EQ, compression, de-essing, noise reduction, and LUFS loudness | Chẩn đoán và thiết lập chuỗi xử lý lọc ồn, cân bằng âm sắc và chuẩn hóa âm lượng LUFS",
  "description": "Diagnose audio issues and configure EQ, compression, de-essing, noise reduction, and LUFS loudness. Chẩn đoán và thiết lập chuỗi xử lý lọc ồn, cân bằng âm sắc và chuẩn hóa âm lượng LUFS. Target: Podcasters, Video Editors / Người làm Podcast, Dựng phim.",
  "prompts": [
    "When voiceover, podcast dialogue, or video audio sounds muddy, harsh, noisy, echoey, or inconsistent in volume",
    "When setting up a vocal processing chain in Premiere Pro, DaVinci Resolve (Fairlight), Audition, Audacity, Reaper, Logic Pro, or FFmpeg",
    "When preparing final audio mixes for YouTube, Spotify, Apple Podcasts, or broadcast loudness compliance"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
