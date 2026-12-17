#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

function printPrompts() {
  SKILL_SPEC.prompts.forEach((p, i) => console.log(`${i + 1}. ${p}`));
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
