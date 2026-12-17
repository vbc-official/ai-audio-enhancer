# AI Audio Enhancer

> **EN:** Diagnose audio issues and configure EQ, compression, de-essing, noise reduction, and LUFS loudness | **VI:** Chẩn đoán và thiết lập chuỗi xử lý lọc ồn, cân bằng âm sắc và chuẩn hóa âm lượng LUFS
> **Target Users / Đối tượng:** Podcasters, Video Editors / Người làm Podcast, Dựng phim | **Group:** Global Bilingual | **Categories:** `Video & Audio`

Diagnose audio issues and configure EQ, compression, de-essing, noise reduction, and LUFS loudness. Chẩn đoán và thiết lập chuỗi xử lý lọc ồn, cân bằng âm sắc và chuẩn hóa âm lượng LUFS.

---

## When to Use / Khi nào sử dụng

- When voiceover, podcast dialogue, or video audio sounds muddy, harsh, noisy, echoey, or inconsistent in volume.
- When setting up a vocal processing chain in Premiere Pro, DaVinci Resolve (Fairlight), Audition, Audacity, Reaper, Logic Pro, or FFmpeg.
- When preparing final audio mixes for YouTube, Spotify, Apple Podcasts, or broadcast loudness compliance.
- When deciding whether an audio track can be rescued in post or needs a partial re-record.
- Khi giọng đọc, hội thoại podcast hoặc âm thanh video bị ồn nền, vang, chói gắt, ù trầm hoặc lúc to lúc nhỏ.

## Workflow / Quy trình thực hiện

1. **Diagnose Symptoms & Recording Root Causes (Chẩn đoán triệu chứng & Nguyên nhân):**
2. **Enforce Correct Signal Chain Order (Thiết lập đúng thứ tự chuỗi xử lý):**
3. **Specify Concrete Parameter Ranges (Cung cấp thông số kỹ thuật cụ thể):**
4. **Set Platform Loudness Targets (Chuẩn hóa âm lượng theo nền tảng):**
5. **Provide Software Mapping or FFmpeg Command (Hướng dẫn áp dụng trên phần mềm / FFmpeg):**

## Inside This Skill / Tài liệu bên trong

- [skills/ai-audio-enhancer/SKILL.md](./skills/ai-audio-enhancer/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-audio-enhancer/references/templates.md](./skills/ai-audio-enhancer/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-audio-enhancer.git
```

### Antigravity (Plugin)
Copy `ai-audio-enhancer/` into your plugins directory / Chép thư mục `ai-audio-enhancer/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-audio-enhancer\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-audio-enhancer/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-audio-enhancer/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-audio-enhancer/SKILL.md` and bilingual templates in `skills/ai-audio-enhancer/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"When voiceover, podcast dialogue, or video audio sounds muddy, harsh, noisy, echoey, or inconsistent in volume"*
- *"When setting up a vocal processing chain in Premiere Pro, DaVinci Resolve (Fairlight), Audition, Audacity, Reaper, Logic Pro, or FFmpeg"*
- *"When preparing final audio mixes for YouTube, Spotify, Apple Podcasts, or broadcast loudness compliance"*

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
