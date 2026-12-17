---
name: ai-shorts-generator
description: "Extract and script high-retention 15-60s YouTube Shorts, Reels, and TikTok clips. Chuyển thể và viết kịch bản video ngắn 15-60 giây giữ chân người xem tối đa."
metadata:
  title: "AI Shorts Generator"
  group: "Global Bilingual"
  target_users: "Video Creators, Brands / Nhà sáng tạo video ngắn, Thương hiệu"
  menu_categories:
    - "Trending"
    - "Video & Audio"
    - "Marketing"
  version: "1.0.0"
---

# AI Shorts Generator

Mine high-retention moments from long-form content or raw ideas and turn them into tight 15-60 second vertical video scripts for YouTube Shorts, Instagram Reels, and TikTok.
Chắt lọc khoảnh khắc đắt giá từ nội dung dài hoặc ý tưởng thô để viết kịch bản video dọc 15-60 giây tối ưu tỷ lệ giữ chân trên YouTube Shorts, Reels và TikTok.

Language Rule / Quy tắc ngôn ngữ: Respond in the user's language (English or Vietnamese) or bilingually when requested.

## Khi nào kích hoạt (When to Use)

- When repurposing a podcast, webinar, YouTube video, or article into punchy 15-60s vertical clips.
- When scripting an original short-form video that needs a strong 3-second hook and high watch-time retention.
- When optimizing pacing, pattern interrupts, dynamic captions, and loopable endings for Shorts, Reels, or TikTok.
- When diagnosing why an existing short-form script loses viewers in the first 5 seconds.
- Khi cần cắt và chuyển thể video dài, livestream, podcast hoặc bài viết thành các clip ngắn 15-60 giây.
- Khi cần viết kịch bản video ngắn mới từ đầu với hook 3 giây đầu mạnh và nhịp dựng cuốn hút.
- Khi cần tối ưu nhịp chuyển cảnh (pattern interrupt), phụ đề động và câu kết nối vòng lặp (loop).
- Khi muốn chỉnh sửa kịch bản cũ bị tụt lượt xem ngay trong 5 giây đầu tiên.

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

Gather or infer the following parameters:
Thu thập hoặc suy luận các thông số sau:

- **Source Material or Topic (Nguồn nội dung hoặc Chủ đề):** Transcript, URL summary, key talking points, or product/story angle.
- **Target Platform (Nền tảng mục tiêu):** YouTube Shorts, TikTok, or Instagram Reels (or cross-platform). Default: Cross-platform 9:16 vertical.
- **Target Duration (Thời lượng mục tiêu):** 15-30s (punchy tip/hot take) or 35-60s (mini-story/tutorial). Default: 35-45s.
- **Creator Style (Phong cách thể hiện):** Talking-head, faceless B-roll/VO, screen-recording tutorial, or skit. Default: Talking-head + dynamic B-roll.
- **Goal (Mục tiêu):** Views/shares, profile follows, comment debate, or link-in-bio/pinned-comment click.

If given a long transcript without preferences, extract the top 3 highest-potential moments and script them immediately.
Nếu người dùng đưa bản gỡ băng dài mà không ghi rõ yêu cầu, tự động chọn 3 khoảnh khắc tiềm năng nhất và viết kịch bản ngay.

### Platform Nuances (Khác biệt theo nền tảng)
- **YouTube Shorts:** Prioritize clean search-friendly titles, fast 0-2s visual clarity, and strong loop endings (up to 60s).
- **TikTok:** Lean into conversational delivery, native-feeling text hooks, and comment-debate prompts in the final 3 seconds.
- **Instagram Reels:** Favor aesthetic B-roll, shareable/saveable frameworks, and crisp 9:16 center-safe typography.

### Pacing & Word-Count Reference (Mốc độ dài lời thoại)
- **15-20s Clip:** 35-50 words (1 core idea, 2-3 pattern interrupts).
- **30-45s Clip:** 75-115 words (1 hook + 2-3 micro-beats + 1 payoff/loop).
- **50-60s Clip:** 125-150 words (mini-story or 3-step tutorial with B-roll cutaways).

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

1. **Long-to-Short Moment Mining (Đào khoảnh khắc đắt giá):**
   - Scan source content for standalone spikes: contrarian claims, emotional confessions, concrete "how-to" steps, or surprising numbers.
   - Discard moments that require heavy backstory; each clip must stand alone in 1 second.
2. **Engineer the 3-Second Visual & Verbal Hook (Thiết kế Hook 3 giây đầu):**
   - Combine a spoken scroll-stopper (under 12 words) with a simultaneous visual/on-screen text hook.
   - Avoid slow greetings ("Hey guys, today I want to talk about..."). Start mid-tension or with the boldest outcome.
   - Use proven hook frames: Contrarian Warning ("Stop doing X"), Specific Outcome ("How we went from A to B in 7 days"), or Visual Proof First.
3. **Structure Pacing & Pattern Interrupts Every 5-7s (Chia nhịp & Ngắt nhịp mỗi 5-7 giây):**
   - Break the body into micro-beats of 5-7 seconds each.
   - Assign a deliberate pattern interrupt to every beat: camera punch-in (110-120%), B-roll cutaway, sound effect (`[SFX]`), prop reveal, split-screen comparison, or angle switch.
4. **Design Dynamic Captioning Cadence (Thiết kế nhịp phụ đề động):**
   - Keep spoken lines concise (110-140 words max for 45s) with natural breath pauses.
   - Mark **1-3 emphasized keywords** per line for bold/color-pop animated captions so muted viewers still follow the story.
   - Keep text inside the 9:16 safe zone (center-middle, clear of right-side icons and bottom caption bar).
5. **Craft a Loopable Ending & Native CTA (Viết kết vòng lặp & CTA tự nhiên):**
   - End on a sentence that flows grammatically or conceptually back into the opening 3-second hook for seamless replays, or use a 3-second comment-trigger CTA.

## Cấu trúc đầu ra (Output Deliverable Blueprint)

Present each short script in a production-ready beat table + metadata block:
Trình bày mỗi kịch bản dưới dạng thông số tổng quan + bảng phân nhịp quay dựng:

1. **Clip Concept & Hook Strategy (Ý tưởng & Chiến lược Hook):** Title, target duration, retention angle, and audio/music vibe.
2. **Time-Coded Script Table (Bảng kịch bản theo giây):** Columns for `Time (Giây)`, `Visual & Pattern Interrupt (Hình ảnh & Ngắt nhịp)`, `Spoken Voiceover (Lời thoại)`, and `Dynamic Caption / On-Screen Text (Phụ đề nổi bật)`.
3. **Loop & Caption Metadata (Kết vòng lặp & Mô tả đăng bài):** Loop transition note, pinned comment / post caption, and 3-5 niche hashtags.

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

Verify all scripts against these standards and [references/templates.md](./references/templates.md):
Kiểm tra kịch bản theo các tiêu chuẩn sau và mẫu tại [references/templates.md](./references/templates.md):

- [ ] First 3 seconds deliver both a verbal hook and a visual/text hook with zero throat-clearing.
- [ ] Pattern interrupts (cutaway, zoom, SFX, B-roll) occur at least every 5-7 seconds.
- [ ] Total word count matches the target duration (~2.5 words/second for clear pacing).
- [ ] Dynamic caption highlights emphasize key nouns/verbs without cluttering the 9:16 safe zone.
- [ ] Ending either loops smoothly back to the first line or triggers a specific low-friction engagement action.
- [ ] Spoken script reads naturally out loud without robotic phrasing or tongue-twisters.
- [ ] Visual directions are achievable with the user's stated setup (talking-head, screen-record, or B-roll).
- [ ] No two consecutive beats share the exact same framing without a zoom, cutaway, or graphic overlay.
- [ ] Pinned comment and post caption reinforce the hook without repeating the exact same sentence verbatim.
- [ ] All on-screen text fits cleanly in 2-3 short lines for mobile readability.
- [ ] Retention curve check: no Beat exceeds 7 seconds without a fresh visual or audio stimulus.
- [ ] Bilingual terms (when requested) sound idiomatic to native creators rather than literal translations.
- [ ] Music/SFX cues leave headroom so spoken voiceover remains crisp and intelligible.
