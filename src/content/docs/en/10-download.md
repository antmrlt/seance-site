---
title: "Get a film on your device"
group: "Use Séance"
---

On Windows, on the PC running Séance, a ready film opens with “Open folder”. From another device, or with Docker, “Download here” on a film's page or next to an episode saves the video to the device you're using. To choose the folder, right-click it and pick “Save link as…”.

### Right when you ask

With Docker, “Download here” also appears next to “Add”: on a title's page, on a version, a season or an episode. The server downloads the title, sends it to your browser as soon as it's ready, then deletes it a few minutes after sending all of it.

It never deletes what was already there, nor what another account asked to keep on the server. On the title's page, the administrator can also choose “Keep it on the server”.

### Automatic saving

With Docker and without Jellyfin, whatever you request from a computer is saved there as soon as it's ready. The original stays on the server.

- A Séance tab must be open. If not, the file is sent when you reopen one.
- Only the browser that made the request gets the file.
- On the second file, your browser may ask you to allow multiple downloads.
- A blocked or interrupted transfer isn't retried: use “Download here”.

The setting “Save to this device as soon as it's ready” is in **Settings**, under **Downloads**. It starts off on phones and tablets, and everywhere if Jellyfin is installed. For an account whose downloads go [to their device](#account), it is always on, and nothing stays on the server.
