# Motions

Every skill pack README opens with a motion, and every flagship skill README has its own. A motion shows the result in Runbase, not the agent typing. This page is the procedure and the specs.

## What each motion shows

| Motion | File | Shows |
|---|---|---|
| Hero | `assets/motion/hero.webp` | The result of the whole pack: a prompt to an agent, then the objects, workflows and pages the pack builds, working together in Runbase. |
| One per flagship skill | `assets/motion/<skill>.webp` | The Runbase object, workflow or page that the skill creates, appearing and doing its job (records filling a table, a workflow run going green, a dashboard building up). |

Rules for the content:

- Show only what the app really has. No invented screen, field or button.
- Lead with the result for growth, ops, RevOps and marketing teams. The prompt can open the motion, the result must fill most of it.
- Demo data only, on `.example` domains. No real names, customers or secrets.
- Write the `alt` text in the README as one sentence of what the motion shows.

## Specs

| Spec | Value |
|---|---|
| Format | Animated WebP, infinite loop (`loop 0`). GIF only as a fallback. |
| Size | 1600x900 (16:9). The scene is laid out at 1280x720 and rendered at scale 1.25. |
| Frame rate | 30 fps |
| Duration | 5 to 13 seconds. The last frame matches the first so the loop has no visible jump. |
| File size | 5 MB max |
| Theme | Light only. Published pages have no dark mode yet, so do not add a dark variant. |
| Naming | `assets/motion/hero.webp` and `assets/motion/<skill>.webp`, where `<skill>` is the folder name in `skills/`. |

## How to make one

The motions of the main Runbase README (`docs/readme-assets/motion/*.webp` in `getrunbase/runbase`) are made with Remotion in the maintainers' content repository, `getrunbase/runbase-content` (private). Use the same pipeline: do not build another one in this repository.

The pipeline:

1. A React scene draws the app's real UI as vectors, never a screenshot. It imports the real components of `getrunbase/runbase` (`packages/ui`, `packages/kit`, `apps/web` shadcn components), so `runbase` must be checked out next to `runbase-content`. The motion kit guide is `src/kit/README.md` in `runbase-content`.
2. Each README motion is a composition with the id `readme-<slug>` (1600x900, 30 fps), registered in `src/readme/index.tsx`. Timings are written in seconds.
3. `scripts/readme.mjs` renders each composition to MP4 (h264, crf 16), extracts PNG frames with `ffmpeg`, and packs them into a looping lossy WebP with `img2webp` (libwebp). It retries at lower quality, then lower width or frame rate, until the file fits under 5 MB. Without `img2webp`, it writes a palette GIF with `ffmpeg`.

To render the motions of a skill pack, from `runbase-content`:

```sh
# Requirements: Node 22+, ffmpeg and libwebp (img2webp): brew install ffmpeg webp
# Preview and adjust the scene
npm run dev
# Render readme-hero and readme-<skill> into <skills-repo>/assets/motion/
README_OUT=../<skills-repo>/assets npm run readme -- hero <skill>
```

`README_OUT` is the parent folder: the script writes into its `motion/` subfolder. Pass only the slugs of this pack, because the script renders every `readme-*` composition when no slug is given. Keep the compositions of a pack in their own folder (for example `src/readme/<pack>/`) so they do not mix with the Runbase README motions.

Check the result before sharing it:

```sh
webpmux -info assets/motion/<skill>.webp | head -4   # 1600 x 900, loop count 0
ls -lh assets/motion/                                # each file under 5 MB
```

Contributors without access to `runbase-content` describe the motion in the pull request (what appears, in which order), and a maintainer renders it.

## Validation

A maintainer validates every motion before it is committed.

1. Open the pull request without the motion file. The README keeps the `<img src="assets/motion/<skill>.webp">` placeholder.
2. Share a preview (a link or a file attached to the pull request comment) for review.
3. After approval, commit the file in `assets/motion/` in the same pull request or a follow-up one.
