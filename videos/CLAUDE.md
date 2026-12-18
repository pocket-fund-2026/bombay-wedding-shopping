# Bombay Bride: standing rules for every video

Bombay Bride is an Instagram reels page about Bombay wedding culture. These rules apply to every
Bombay Bride video made or edited in this folder, from now on, without fail and without being asked.
(Updated 2026-12-16: the voiceover timing and output name below replace the first version.)

1. End cards: every video ends with two end cards from the user's public GitHub repo (look for the logos
   locally first, then with `gh`; never redraw or alter them): the full Bombay Bride logo for 1.5s, then
   the logo mark only (BB monogram) for 1.0s. Use 0.2s dissolves, a 0.25s pop-in, a solid matching
   background, and keep text out of the bottom 250px and the right 120px. If a video already has the end
   cards, do not add or change them.
2. Voiceover: play "Bombay Bride audio" in full (the file is 1.23s; the speech runs to about 1.04s, so
   never trim it to 1.0s, that cuts off "Bride") at the very end of the video only, aligned so the clip
   ends on the last frame (starts 1.23s before the end). Nothing plays before that.
3. The voiceover is saved at `voiceover/bombay bride audio.mp3` in this folder. It is the standing
   voiceover: reuse it every time and never ask the user to resend it.
4. If the video has existing audio, keep it and duck it slightly under the voiceover. If the video is
   silent, the voiceover plays alone.
5. Add a 0.05s fade in and out on the voiceover and normalise its volume.
6. Output: save as `<name>_endcard_vo.mp4` in the same folder (H.264, yuv420p, AAC). If the source
   already ends in `_endcard`, that gives `<name>_endcard_vo.mp4`; if it has end cards but no
   `_endcard` suffix, use `<name>_vo.mp4` (e.g. `Bombay_Bride_details_v2_vo.mp4`). Never change or
   overwrite the originals or existing outputs.

Video settings: keep 1080x1920 and 24fps. Ask before changing anything else.

Checks after every build: extract a still at the last frame of the video and at the middle of each end
card, confirm the voiceover starts exactly when expected, and report each file's path and anything that
failed.
