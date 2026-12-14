# Hero creator videos

The hero cards are configured in the `creatorVideoSlots` array at the top of `src/components/video-player.tsx`. Put approved H.264 MP4s here:

| Card | Download as | Public path used by the code |
| --- | --- | --- |
| Alexa — Adobe Express | `alexa-adobe.mp4` | `/videos/alexa-adobe.mp4` |
| Maheen — AI video creation | `maheen-ai.mp4` | `/videos/maheen-ai.mp4` |
| Lizzy — Frezyderm cleanser | `lizzy-frezyderm.mp4` | `/videos/lizzy-frezyderm.mp4` |

The file paths on disk are `public/videos/alexa-adobe.mp4`, `public/videos/maheen-ai.mp4`, and `public/videos/lizzy-frezyderm.mp4`. The `src` entries in the array are their public URL paths. Keep the current poster value until you create the matching JPEG poster, then change only that card's `poster` value to `/videos/posters/<same-name>.jpg`.

## Download the source clips

- **Alexa, Adobe Express ad:** Open [Alexa's portfolio](https://alexacreatives.co.uk/) and find the Adobe Express paid-ad sample. If the portfolio offers a download button, use it. If it is an embedded preview only, ask Alexa to send the original approved MP4; the portfolio page does not expose a reliable source-file download path.
- **Maheen, AI video creation:** Open the [Canva design](https://www.canva.com/design/DAHYgN_XmWw/lJWUTAcQyPH-yEjv5GdpaQ/view) while signed in. Select **Share → Download**, choose **MP4 Video**, select **This page** (or the page containing the clip), and download. Save it as `maheen-ai.mp4`. If Canva does not show Download or the design's media is unavailable to your account, ask Maheen for an approved MP4 export.
- **Lizzy, Frezyderm cleanser:** Open [Lizzy's portfolio](https://elisavetboulakaugc.my.canva.site/lizzymedia) and locate the Frezyderm face-cleanser sample. Use a portfolio download control if one is offered; otherwise ask Lizzy to send the original approved MP4. Save it as `lizzy-frezyderm.mp4`.

For a Canva video, Canva's current export flow is **Share → Download → MP4 Video → Download**. Its help page notes that export quality choices depend on plan and design; if 720p is not available, download the permitted MP4 and resize it with FFmpeg below.

## Compress to portrait H.264

Install FFmpeg if it is not already available, then run these from the project root. For clips around 18 seconds, this 720 × 1280 H.264 encode usually stays comfortably below 5 MB while keeping the audio track:

```powershell
ffmpeg -i "alexa-original.mp4" -vf "scale=720:1280:force_original_aspect_ratio=increase,crop=720:1280,setsar=1,format=yuv420p" -c:v libx264 -preset slow -b:v 1400k -maxrate 1600k -bufsize 3200k -c:a aac -b:a 64k -movflags +faststart "public/videos/alexa-adobe.mp4"

ffmpeg -i "maheen-original.mp4" -vf "scale=720:1280:force_original_aspect_ratio=increase,crop=720:1280,setsar=1,format=yuv420p" -c:v libx264 -preset slow -b:v 1400k -maxrate 1600k -bufsize 3200k -c:a aac -b:a 64k -movflags +faststart "public/videos/maheen-ai.mp4"

ffmpeg -i "lizzy-original.mp4" -vf "scale=720:1280:force_original_aspect_ratio=increase,crop=720:1280,setsar=1,format=yuv420p" -c:v libx264 -preset slow -b:v 1400k -maxrate 1600k -bufsize 3200k -c:a aac -b:a 64k -movflags +faststart "public/videos/lizzy-frezyderm.mp4"
```

Replace each `*-original.mp4` with the downloaded file's name. The 1400 kb/s average video bitrate targets roughly 3.3 MB for an 18-second clip including audio. For longer clips, lower `-b:v` so the target fits: approximate video bitrate in kb/s = `(target MB × 8,000 ÷ duration in seconds) − audio bitrate`; leave some room below 5 MB for MP4 overhead.

## Make first-frame posters

These commands take the first frame, resize/crop it to the same portrait shape, and save a JPEG poster:

```powershell
ffmpeg -i "public/videos/alexa-adobe.mp4" -frames:v 1 -vf "scale=360:640:force_original_aspect_ratio=increase,crop=360:640" -q:v 3 "public/videos/posters/alexa-adobe.jpg"

ffmpeg -i "public/videos/maheen-ai.mp4" -frames:v 1 -vf "scale=360:640:force_original_aspect_ratio=increase,crop=360:640" -q:v 3 "public/videos/posters/maheen-ai.jpg"

ffmpeg -i "public/videos/lizzy-frezyderm.mp4" -frames:v 1 -vf "scale=360:640:force_original_aspect_ratio=increase,crop=360:640" -q:v 3 "public/videos/posters/lizzy-frezyderm.jpg"
```

After making each JPEG, change that card's `poster` line in `src/components/video-player.tsx` from its `.svg` placeholder to the `.jpg` path. The purple border, language label, play button, creator line, mute control, and `Clip coming soon` fallback are rendered over the media card by the site.

## GitHub Pages path

This frontend is Next.js, so it does not use Vite's `base` option. `next.config.ts` reads `NEXT_PUBLIC_BASE_PATH` as Next's `basePath`, and `src/lib/public-asset.ts` prefixes the video and poster URLs with the same value. For a project site at `https://USER.github.io/REPOSITORY/`, build with `NEXT_PUBLIC_BASE_PATH=/REPOSITORY`; for a root/custom-domain site, leave it empty. Set it before `npm run build`, since Next embeds the base path at build time. Publish the generated `out/` directory with the Pages workflow.
