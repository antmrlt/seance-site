---
title: "Watch now"
group: "Use Séance"
---

On a film's page, “Watch now” starts playback while it downloads, on a computer or a phone. For a film that's already there, the button reads “Watch”.

1. Séance takes the best-seeded version your profile accepts: 1080p in H.264 when possible, never 4K or HEVC if something better for playback exists. If the film is already on its way, it keeps that download.
2. qBittorrent downloads the film in order, start and end first.
3. The player shows what's ahead, the speed and the number of peers, then starts once there's enough ahead to reach the end without stopping. “Start anyway” starts sooner, but may pause.

Once finished, the film joins your library as usual. From the Discover page, it's added as soon as a version is taken.

### On a phone

The video goes through ffmpeg, which cuts it into small pieces (HLS). It's copied as is when it's H.264 with AAC sound, and converted otherwise: 720p on a phone, 1080p at most elsewhere. The controls are your browser's, fullscreen included.

If the screen stays off for more than five minutes, the server stops playback. When you come back, it picks up roughly where you were.

### What you need

- ffmpeg. It's in the Docker image. On Windows, it comes with subtitles (**Services** page), or set `ffmpeg` and `ffprobe` in `donnees\config.json`. Without it, the button tells you what's missing.
- qBittorrent connected in Séance, for a film that's downloading.
- A connection that keeps up: a 1080p film usually needs 1 to 2 MB/s.

Each account plays one film at a time, the server three at most, and only one conversion runs at a time: that's what a small processor handles without stuttering. An account that doesn't manage the film can't start its download, but can watch what's already arriving.

Prepared pieces go to the system's temporary folder (the container's `/tmp` with Docker) and are deleted when you close the player. A copied video takes about the film's size there. For another folder: `dossierLecture` in `config.json`.
