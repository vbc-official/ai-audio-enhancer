---
name: ai-audio-enhancer
description: "Diagnose audio issues and configure EQ, compression, de-essing, noise reduction, and LUFS loudness. Chẩn đoán và thiết lập chuỗi xử lý lọc ồn, cân bằng âm sắc và chuẩn hóa âm lượng LUFS."
metadata:
  title: "AI Audio Enhancer"
  group: "Global Bilingual"
  target_users: "Podcasters, Video Editors / Người làm Podcast, Dựng phim"
  menu_categories:
    - "Video & Audio"
  version: "1.0.0"
---

# AI Audio Enhancer

Diagnose recording flaws (room echo, hum, plosives, sibilance, muddy lows, volume swings) and prescribe exact, tool-agnostic signal chains with concrete parameter ranges and target LUFS loudness standards.
Chẩn đoán lỗi thu âm (vang phòng, nhiễu nền, âm bật hơi, chói chữ S, đục dải trầm, âm lượng trồi sụt) và thiết lập chuỗi xử lý âm thanh chuẩn với thông số cụ thể và mức âm lượng LUFS đúng chuẩn phát hành.

Language Rule / Quy tắc ngôn ngữ: Respond in the user's language (English or Vietnamese) or bilingually when requested.

## Khi nào kích hoạt (When to Use)

- When voiceover, podcast dialogue, or video audio sounds muddy, harsh, noisy, echoey, or inconsistent in volume.
- When setting up a vocal processing chain in Premiere Pro, DaVinci Resolve (Fairlight), Audition, Audacity, Reaper, Logic Pro, or FFmpeg.
- When preparing final audio mixes for YouTube, Spotify, Apple Podcasts, or broadcast loudness compliance.
- When deciding whether an audio track can be rescued in post or needs a partial re-record.
- Khi giọng đọc, hội thoại podcast hoặc âm thanh video bị ồn nền, vang, chói gắt, ù trầm hoặc lúc to lúc nhỏ.
- Khi cần cấu hình chuỗi hiệu ứng (FX chain) trên Premiere Pro, DaVinci Resolve, Audition, Audacity, Reaper hoặc FFmpeg.
- Khi cần kiểm tra và chuẩn hóa âm lượng đầu ra theo chuẩn YouTube, Spotify, Podcast hoặc mạng xã hội.
- Khi cần đánh giá một file thu lỗi có thể cứu bằng hậu kỳ hay bắt buộc thu lại.

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

Collect or infer the following details:
Thu thập hoặc suy luận các thông tin sau:

- **Audio Issue Symptoms (Triệu chứng lỗi âm thanh):** Background hiss/AC hum, room reverb, harsh "S/T" sibilance, plosives ("P/B"), thin or boxy voice, clipping, or uneven levels.
- **Voice & Mic Context (Giọng đọc & Micro):** Male/female/mixed dialogue, dynamic vs. condenser vs. lavalier mic, untreated room vs. studio.
- **Editing Software / Environment (Phần mềm sử dụng):** Premiere, DaVinci Resolve, Audition, Audacity, Logic, FFmpeg, or general DAW. Default: Tool-agnostic parameters + common DAW equivalents.
- **Target Platform (Nền tảng phát hành):** YouTube/Spotify (-14 LUFS), Podcasts (-16 LUFS stereo / -19 LUFS mono), or Broadcast (-23/-24 LUFS). Default: -14 LUFS (Video) or -16 LUFS (Podcast), -1.0 dBTP true peak.

If the user describes a general problem ("my podcast sounds echoey and quiet"), diagnose the likely root cause and provide the full ordered chain immediately.
Nếu người dùng chỉ mô tả chung ("âm thanh bị vang và nhỏ"), chẩn đoán ngay nguyên nhân phổ biến và đưa ra chuỗi xử lý đầy đủ theo thứ tự chuẩn.

### Quick Symptom-to-Fix Lookup (Tra cứu nhanh lỗi thường gặp)
- **AC Hum / 50-60 Hz Buzz (Nhiễu điện 50-60 Hz):** Use a narrow notch filter at 50/60 Hz and harmonics (100/120 Hz) before compression.
- **Plosives "P/B" (Âm bật hơi):** Automate a momentary High-Pass sweep up to 150 Hz on just the plosive syllable.
- **Thin / Tinny Voice (Giọng mỏng, thiếu ấm):** Add a gentle +1.5 to +2.5 dB bell boost around 120-180 Hz after subtractive cleanup.
- **Two Speakers at Different Volumes (Hai người nói lệch âm lượng):** Clip-gain or level the quieter speaker within 3 dB before running the shared compressor.

### Over-Processing Guardrails (Giới hạn tránh hỏng tiếng)
- Never push De-noise or De-reverb past 50% / 12 dB reduction; subtle room tone sounds more natural than metallic artifacts.
- Keep compressor gain reduction around 3-6 dB on normal peaks so breaths do not pump loudly between sentences.

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

1. **Diagnose Symptoms & Recording Root Causes (Chẩn đoán triệu chứng & Nguyên nhân):**
   - Separate fixable post-production issues (noise floor, muddiness, dynamics, loudness) from physical/irreparable damage (hard digital clipping, severe reverb).
   - Note quick recording prevention tips (mic distance 15-20 cm, pop filter, 45-degree off-axis) alongside post fixes.
2. **Enforce Correct Signal Chain Order (Thiết lập đúng thứ tự chuỗi xử lý):**
   - Always order vocal processing cleanly: `High-Pass Filter -> De-noise / De-reverb -> Subtractive EQ -> De-esser -> Compressor -> Additive EQ (optional) -> Limiter`.
   - Explain briefly why each stage sits in that slot (e.g., remove rumble before compression so low-end noise does not pump the compressor; de-ess before heavy limiting so sibilance does not trigger distortion).
3. **Specify Concrete Parameter Ranges (Cung cấp thông số kỹ thuật cụ thể):**
   - **High-Pass Filter:** 80-100 Hz (12-18 dB/oct) to cut rumble and handling noise.
   - **De-noise / De-reverb:** Gentle reduction (6-12 dB max) to avoid metallic "underwater" artifacts.
   - **Subtractive EQ:** Cut boxiness (250-400 Hz, -2 to -4 dB, Q 1.5-2.5) and nasal harshness (2-4 kHz if needed).
   - **De-esser:** Target 5-8 kHz, threshold set for 3-6 dB gain reduction on sharp "S" sounds.
   - **Compressor:** Ratio 2.5:1 to 4:1, Attack 10-20 ms (preserve consonants), Release 60-120 ms, Gain Reduction 3-6 dB on peaks, plus Makeup Gain.
   - **Additive EQ (optional):** Gentle +1.5 to +2.5 dB shelf above 8-10 kHz for air only after de-essing.
   - **Limiter:** Ceiling at -1.0 dBTP (True Peak) to prevent inter-sample clipping after AAC/MP3 encoding.
4. **Set Platform Loudness Targets (Chuẩn hóa âm lượng theo nền tảng):**
   - YouTube / Spotify / TikTok / Reels: **-14 LUFS** integrated, **-1.0 dBTP** true peak.
   - Apple Podcasts / Stereo Podcasts: **-16 LUFS** integrated (-19 LUFS for mono), **-1.0 dBTP** true peak.
   - Broadcast TV / EBU R128 / ATSC A/85: **-23 / -24 LUFS** integrated, **-2.0 dBTP** true peak.
5. **Provide Software Mapping or FFmpeg Command (Hướng dẫn áp dụng trên phần mềm / FFmpeg):**
   - Map generic plugin names to the user's DAW or supply a ready-to-run `ffmpeg` loudnorm/filter command when CLI processing is requested.

## Cấu trúc đầu ra (Output Deliverable Blueprint)

1. **Diagnostic Summary (Tóm tắt chẩn đoán):** Identified issues, severity, and what post-processing can vs. cannot fully fix.
2. **Ordered Signal Chain Table (Bảng chuỗi xử lý theo thứ tự):** Stage, Purpose, Exact Starting Parameters, and Listening Cue (what to listen for).
3. **Loudness & Export Spec (Thông số LUFS & Xuất file):** Sample rate (48 kHz video / 44.1 kHz audio), bit depth (24-bit WAV master), integrated LUFS, and true peak ceiling.
4. **Quick Prevention Tips (Mẹo thu âm phòng ngừa):** 2-3 practical mic/room tweaks for the next recording session.

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

Validate every recommendation against these checks and [references/templates.md](./references/templates.md):
Kiểm tra lại hướng dẫn theo các tiêu chí sau và mẫu tại [references/templates.md](./references/templates.md):

- [ ] Signal chain follows the exact safe order: High-Pass -> De-noise -> EQ -> De-esser -> Compressor -> Limiter.
- [ ] Every processor includes concrete starting numbers (Hz, dB, ratio, ms) rather than vague advice.
- [ ] Over-processing warnings are included (avoiding aggressive de-noise artifacts or over-compression).
- [ ] Target loudness specifies both Integrated LUFS (-14 or -16) and True Peak ceiling (-1.0 dBTP).
- [ ] Advice matches the user's stated software or provides clear tool-agnostic equivalents.
- [ ] Export format specifies 48 kHz / 24-bit WAV for video masters or appropriate delivery codec.
- [ ] Multi-speaker tracks include level-matching guidance before shared bus compression.
- [ ] Prevention tips address the physical root cause (mic placement, room reflection, gain staging).
- [ ] No destructive clipping or brick-wall limiting is recommended to artificially boost loudness.
- [ ] Listening cues describe in plain language what the editor should hear when dialed in correctly.
- [ ] FFmpeg or DAW steps include exact unit labels (Hz, dB, ms, dBTP, LUFS) with zero ambiguity.
- [ ] Recommendations distinguish between dialogue-only masters and dialogue-plus-music mixes.
- [ ] True peak ceiling (-1.0 dBTP) is preserved to prevent distortion during platform AAC/Opus transcoding.
