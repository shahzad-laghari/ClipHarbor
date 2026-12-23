# ClipHarbor

A clean, localhost-only video & audio saver built for videos **you own or have permission to save**. Runs strictly on your PC (`127.0.0.1`) with no Docker, WSL, Redis, Nginx, cloud backend, cookies, passwords, popups, or ads.

## Features
- **Supported platforms:** YouTube, TikTok, Instagram, Facebook (separate adapter per platform).
- **Real formats only:** Video up to 4K (never upscaled) plus M4A and MP3. Defaults to `1080p MP4 (H.264/AAC)` when available.
- **Fast local pipeline:** Short metadata TTL cache, 4 concurrent fragment downloads (configurable up to 8 via `CLIPHARBOR_CONCURRENT_FRAGMENTS`), throttled-link re-extraction retry, FFmpeg stream copy (`-c copy`) when compatible.
- **Live progress & controls:** Percent, speed, ETA, cancel, retry, and `localStorage` recent downloads history with clear button.
- **Bilingual & accessible:** Dark/light themes, English and Urdu (full RTL layout), keyboard accessible, mobile-first (`360px`, `768px`, `1440px`).
- **Security by design:** Exact HTTPS hostname allowlist, private/loopback IP blocking via DNS resolution, redirect-hop validation, no shell execution (`shell=False`), safe Windows filenames, random job IDs, rate limiting, 2 GB / 3-hour limits, automatic 15-minute temp cleanup.

## Requirements
- Windows PC
- Python 3.11+ (already detected: Python 3.11.8 & 3.14.4)
- Node.js 20+ (already detected: v20.19.6)
- FFmpeg & ffprobe (already detected: `8.0.1-essentials_build-www.gyan.dev`)
- **Deno >= 2.3.0** (recommended for YouTube `yt-dlp-ejs` JavaScript extraction; place `deno.exe` in `backend\bin\deno.exe` or on PATH)

## Quick Start
1. Run `setup.bat` once (creates `backend\.venv` and installs npm packages).
2. Run `start.bat` to launch:
   - Frontend: `http://127.0.0.1:5173`
   - Backend health: `http://127.0.0.1:8000/api/health`
   - API docs: `http://127.0.0.1:8000/api/docs`
3. Run `stop.bat` to stop both servers cleanly.
4. Run `update.bat` anytime to upgrade `yt-dlp` and `yt-dlp-ejs`.

## Manual Tests
```powershell
# Backend tests
cd backend
.\.venv\Scripts\pytest.exe -v

# Frontend tests & production build
cd frontend
npm test
npm run build
```

## API Endpoints
- `GET /api/health` — backend status, FFmpeg/ffprobe/Deno/yt-dlp versions, queue stats
- `POST /api/info` — `{ "url": "https://..." }` → real available formats & preview metadata
- `POST /api/download` — `{ "url": "https://...", "format_id": "..." }` → queued job
- `GET /api/jobs/{id}` — live progress, speed, ETA, timing metrics
- `DELETE /api/jobs/{id}` — cancel job and remove temporary files
- `GET /api/files/{id}` — stream completed file with safe `Content-Disposition`

## Environment Variables (Optional)
- `CLIPHARBOR_CONCURRENT_FRAGMENTS` (default `4`, max `8`)
- `CLIPHARBOR_MAX_CONCURRENT_JOBS` (default `2`, max `4`)
- `CLIPHARBOR_FILE_TTL_SECONDS` (default `900` = 15 minutes)
- `CLIPHARBOR_MAX_DURATION_SECONDS` (default `10800` = 3 hours)
- `CLIPHARBOR_MAX_FILE_SIZE_BYTES` (default `2147483648` = 2 GB)

## Legal & Responsible Use
Only download content you own or have explicit permission to save. Private, paid, login-required, and DRM-protected content is intentionally unsupported.
