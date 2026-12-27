---
title: "Phone and other PCs"
group: "Use Séance"
---

On the PC that runs Séance, open **Settings**, then **Network and devices**, and turn on the “Other devices” switch. On the other device, scan the QR code or open `http://seance.local`, then enter the 8-digit code.

Both devices must be on the same network, and Windows must treat it as “private”. You need an iPhone, Android 12 or later, a Windows PC or a Mac. Otherwise, use the numeric address shown below it.

If another program uses port 80, the address becomes `http://seance.local:7911`. With Docker, this name isn't announced: put your server's name in `SEANCE_ADRESSE`.

> This connection isn't encrypted. Only turn it on for a network you trust. Turning access off closes the ports and forgets the devices.
