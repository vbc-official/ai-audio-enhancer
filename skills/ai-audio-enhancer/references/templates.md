# AI Audio Enhancer - Bilingual Reference Templates

## English Template: Podcast Dialogue Cleanup & -16 LUFS Chain

### 1. Diagnostic Summary
- **Reported Symptoms:** Boomy low end from desk resonance, mild room echo, sharp "S" sounds on a condenser mic, and inconsistent volume between host and guest.
- **Verdict:** Fully fixable in post-production using subtractive EQ, gentle de-reverb, de-essing, and two-stage dynamics control.

### 2. Ordered Signal Chain Table

| Order | Stage | Purpose | Starting Parameters | Listening Cue |
| :--- | :--- | :--- | :--- | :--- |
| 1 | High-Pass Filter | Remove desk rumble & AC hum | Cutoff: 90 Hz, Slope: 18 dB/oct | Voice loses mud without sounding thin |
| 2 | De-noise / De-reverb | Reduce room tail & hiss | Noise: -8 dB max; De-reverb: 20-30% | Room fades back; no watery artifacts |
| 3 | Subtractive EQ | Clean boxy mid-bass | 300 Hz: -3 dB (Q 2.0); 4.5 kHz: -1.5 dB | Dialogue sounds clearer and less nasal |
| 4 | De-esser | Tame harsh "S" and "SH" | Center: 6.5 kHz, GR: 3-5 dB | "S" softens without turning into a lisp |
| 5 | Compressor | Even out speaking levels | Ratio 3:1, Attack 15 ms, Release 80 ms, GR 4 dB | Quiet words rise; loud laughs stay smooth |
| 6 | Limiter (True Peak) | Lock ceiling & hit LUFS | Ceiling: -1.0 dBTP, Gain to -16 LUFS | Loud, punchy, zero red clipping meters |

### 3. Loudness & Export Spec
- **Target Loudness:** -16 LUFS integrated (stereo podcast) / -1.0 dBTP true peak.
- **Export Master:** 48 kHz / 24-bit WAV master; 192 kbps stereo MP3 or AAC for podcast RSS distribution.
- **FFmpeg One-Pass Check/Normalize Example:**
  `ffmpeg -i input.wav -af "highpass=f=90,loudnorm=I=-16:TP=-1.0:LRA=7" -ar 48000 -c:a pcm_s24le output_master.wav`

---

## Mẫu Tiếng Việt: Chuỗi Xử Lý Giọng Đọc Video YouTube (-14 LUFS)

### 1. Tóm tắt chẩn đoán
- **Triệu chứng:** Thu bằng micro cài áo trong phòng ít tiêu âm; âm thanh bị ù nền, hơi vang, giọng thiếu lực ở dải ấm và âm lượng nhỏ hơn các video khác trên YouTube.
- **Đánh giá:** Xử lý triệt để 85-90% bằng chuỗi lọc ồn nhẹ kết hợp EQ trừ, nén động và chuẩn hóa LUFS.

### 2. Bảng chuỗi xử lý theo đúng thứ tự

| Thứ tự | Công đoạn (Stage) | Mục đích | Thông số khởi điểm | Dấu hiệu kiểm tra bằng tai |
| :--- | :--- | :--- | :--- | :--- |
| 1 | High-Pass Filter | Cắt tiếng ù gió, rung bàn | Cắt dưới 85 Hz, độ dốc 18 dB/oct | Giọng sạch nền trầm, không bị mỏng tiếng |
| 2 | De-noise / De-reverb | Giảm tiếng quạt & vang phòng | Giảm ồn tối đa 6-10 dB; De-reverb 25% | Nền im hơn, giọng không bị méo kiểu robot |
| 3 | Subtractive EQ | Giảm đục & cộng hưởng phòng | Giảm 250-350 Hz khoảng -3 dB (Q 2.0) | Giọng thoát khỏi cảm giác bị nghẹt trong hộp |
| 4 | De-esser | Cắt gắt âm "S / X / CH" | Dải 6-7.5 kHz, giảm đỉnh 3-5 dB | Nghe bằng tai nghe không bị chói tai |
| 5 | Compressor | Giữ âm lượng đều đặn | Ratio 3.5:1, Attack 12 ms, Release 90 ms, GR 4-6 dB | Câu nói nhỏ nghe rõ, câu nhấn không bị vọt đỉnh |
| 6 | Limiter | Đẩy âm lượng & chặn vỡ tiếng | Ceiling: -1.0 dBTP, kéo Gain đạt -14 LUFS | Âm lượng ngang chuẩn YouTube, không chạm đỏ |

### 3. Thông số xuất file & Mẹo thu lần sau
- **Chuẩn xuất file YouTube / TikTok:** 48 kHz, 24-bit WAV (hoặc AAC 320 kbps), **-14 LUFS** tích hợp, **-1.0 dBTP** true peak.
- **Mẹo phòng ngừa:** Treo rèm hoặc đặt gối/chăn phía sau màn hình khi thu; giữ khoảng cách micro 15-20 cm và hướng lệch 45 độ để giảm âm bật hơi "P/B".
- **Ghi chú cân bằng nhạc nền:** Khi chèn nhạc nền dưới giọng nói, giữ nhạc ở mức -22 đến -26 dB và cắt nhẹ dải 1-3 kHz trên track nhạc để nhường chỗ cho độ rõ của giọng đọc.

### 4. Quick DAW Plugin Mapping (Quy đổi tên công cụ theo phần mềm)
- **DaVinci Resolve (Fairlight):** Dynamics (Compressor + Limiter), Fairlight EQ (HPF + Subtractive), De-esser, Voice Isolation (De-noise).
- **Adobe Premiere Pro:** Parametric Equalizer (HPF + EQ), DeEsser, Dynamics / Single-band Compressor, Hard Limiter (-1.0 dBTP), Loudness Radar.
- **Audacity (Free):** High-Pass Filter, Noise Reduction (6-10 dB), Filter Curve EQ, Compressor, Limiter (Soft Limit -1.0 dB), Loudness Normalization (-14 / -16 LUFS).
- **FFmpeg Broadcast / YouTube Check:** Run `loudnorm=print_format=summary` first to measure actual integrated LUFS before applying final gain.
- **Checklist trước khi gửi file:** Nghe thử bằng loa điện thoại và tai nghe giá rẻ để chắc chắn giọng không bị gắt ở âm lượng lớn.
- **Lưu ý tiếng thở:** Không dùng Noise Gate quá gắt khiến câu nói bị cụt chữ đầu hoặc mất hơi thở tự nhiên.
- **Sample Rate Rule:** Keep 48 kHz for all video deliverables (YouTube, TikTok, Reels) to avoid audio-video drift.
- **Room Treatment Quick Win:** A heavy blanket behind the mic and a rug under the chair often cut 40% of room echo before any plugin is added.
- **Gain Staging Check:** Aim for raw dialogue peaks around -12 dBFS to -6 dBFS during recording so the compressor and limiter work cleanly.
- **Final A/B Test:** Always level-match your processed track to the raw clip before judging whether EQ and compression actually improved clarity.
