# Pin bot (GitHub Pages + GitHub Actions + Pinterest RSS auto-publish)

Every day GitHub Actions renders pin images from `pin-bot/queue.json`, releases the next
pins, and updates RSS feeds under `/feed/`. Pinterest reads those feeds and creates the pins.
No Pinterest API approval, no server, no passwords or tokens stored anywhere.

## Setup (once)
1. Copy this kit's contents into the ROOT of your site repo (keep the folder layout).
2. Repo > Settings > Actions > General > Workflow permissions: **Read and write**.
3. Repo > Actions > "Pin bot" > **Run workflow**. Wait ~2 min, then check that
   `https://syedsubhani.in/feed/workout-log.xml` and a pin image under `/pins/img/` open in a browser.
4. Pinterest (desktop) > Settings > Claimed accounts > Auto-publish > paste the feed URL
   > choose the matching board > Save. Repeat per board/feed.
5. Within 24-48h pins appear. Open the first few and confirm the image, title and link are right.

## Adding pins
Edit `pin-bot/queue.json`. Each entry: `id` (unique), `board` (a key in config.json), `path` (an existing page
on your site), `title`, `description`, `headline`, `subline`. The bot releases `pinsPerRun` (default 2) per day.
New boards: add to `config.json` > `boards`, then connect its feed in Pinterest.

## Rules to stay safe
- Link only to pages that really deliver what the pin promises. Make several different pins per page, not hundreds.
- Keep claims honest and avoid health or result promises. Pinterest decides what to publish and when.
- Pins show up as RSS items: if images are missing on the first pins, tell me and we will adjust the feed.
