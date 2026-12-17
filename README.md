# AI Shorts Generator

> **EN:** Extract and script high-retention 15-60s YouTube Shorts, Reels, and TikTok clips | **VI:** Chuyển thể và viết kịch bản video ngắn 15-60 giây giữ chân người xem tối đa
> **Target Users / Đối tượng:** Video Creators, Brands / Nhà sáng tạo video ngắn, Thương hiệu | **Group:** Global Bilingual | **Categories:** `Trending, Video & Audio, Marketing`

Extract and script high-retention 15-60s YouTube Shorts, Reels, and TikTok clips. Chuyển thể và viết kịch bản video ngắn 15-60 giây giữ chân người xem tối đa.

---

## When to Use / Khi nào sử dụng

- When repurposing a podcast, webinar, YouTube video, or article into punchy 15-60s vertical clips.
- When scripting an original short-form video that needs a strong 3-second hook and high watch-time retention.
- When optimizing pacing, pattern interrupts, dynamic captions, and loopable endings for Shorts, Reels, or TikTok.
- When diagnosing why an existing short-form script loses viewers in the first 5 seconds.
- Khi cần cắt và chuyển thể video dài, livestream, podcast hoặc bài viết thành các clip ngắn 15-60 giây.

## Workflow / Quy trình thực hiện

1. **Long-to-Short Moment Mining (Đào khoảnh khắc đắt giá):**
2. **Engineer the 3-Second Visual & Verbal Hook (Thiết kế Hook 3 giây đầu):**
3. **Structure Pacing & Pattern Interrupts Every 5-7s (Chia nhịp & Ngắt nhịp mỗi 5-7 giây):**
4. **Design Dynamic Captioning Cadence (Thiết kế nhịp phụ đề động):**
5. **Craft a Loopable Ending & Native CTA (Viết kết vòng lặp & CTA tự nhiên):**

## Inside This Skill / Tài liệu bên trong

- [skills/ai-shorts-generator/SKILL.md](./skills/ai-shorts-generator/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-shorts-generator/references/templates.md](./skills/ai-shorts-generator/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-shorts-generator.git
```

### Antigravity (Plugin)
Copy `ai-shorts-generator/` into your plugins directory / Chép thư mục `ai-shorts-generator/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-shorts-generator\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-shorts-generator/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-shorts-generator/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-shorts-generator/SKILL.md` and bilingual templates in `skills/ai-shorts-generator/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"When repurposing a podcast, webinar, YouTube video, or article into punchy 15-60s vertical clips"*
- *"When scripting an original short-form video that needs a strong 3-second hook and high watch-time retention"*
- *"When optimizing pacing, pattern interrupts, dynamic captions, and loopable endings for Shorts, Reels, or TikTok"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
