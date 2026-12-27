---
title: "Security"
group: "Help"
---

- **Closed by default.** Séance only listens on `127.0.0.1`, requires a sign-in and refuses requests from other sites.
- **Password.** It is hashed with scrypt. For sessions and backup codes, only a fingerprint is kept.
- **Limited attempts.** Five failed attempts per address and fifty in total, every fifteen minutes. A device you've used before has its own limit, so an attack can't lock you out.
- **Sessions.** They last 12 hours, or 30 days if you choose to stay signed in. Without activity, they end after 2 hours, or 7 days. Sensitive settings ask you to confirm again after ten minutes.
- **The programs' logins.** On Windows, they are encrypted for your account. With Docker, they are in an unencrypted file that only Séance's user can read.
- **Other devices.** Network access is off by default. It isn't encrypted, and its code replaces the account. It doesn't exist when Séance is open to the internet.

Anyone who controls the machine or your session can read Séance's data and delete the account. The sign-in code hasn't been audited by anyone outside the project.
