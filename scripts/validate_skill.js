#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
  "slug": "ai-shorts-generator",
  "title": "AI Shorts Generator - Extract and script high-retention 15-60s YouTube Shorts, Reels, and TikTok clips | Chuyển thể và viết kịch bản video ngắn 15-60 giây giữ chân người xem tối đa",
  "description": "Extract and script high-retention 15-60s YouTube Shorts, Reels, and TikTok clips. Chuyển thể và viết kịch bản video ngắn 15-60 giây giữ chân người xem tối đa. Target: Video Creators, Brands / Nhà sáng tạo video ngắn, Thương hiệu.",
  "prompts": [
    "When repurposing a podcast, webinar, YouTube video, or article into punchy 15-60s vertical clips",
    "When scripting an original short-form video that needs a strong 3-second hook and high watch-time retention",
    "When optimizing pacing, pattern interrupts, dynamic captions, and loopable endings for Shorts, Reels, or TikTok"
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
