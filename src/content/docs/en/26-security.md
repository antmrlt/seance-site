---
title: "Security"
group: "Help"
---

- **Closed by default.** Séance only listens on `127.0.0.1`, requires a sign-in and refuses requests from other sites.
- **Password.** It is hashed with scrypt. For sessions and backup codes, only a fingerprint is kept.
- **Limited attempts.** Five failed attempts per address and fifty in total, every fifteen minutes. A device you've used before has its own limit, so an attack can't lock you out.
- **Sessions.** They last 12 hours, or 30 days if you choose to stay signed in. Without activity, they end after 2 hours, or 7 days. For the administrator, sensitive settings ask you to confirm again after ten minutes.
- **Accounts.** Only the administrator changes the settings, the sources and the accounts. The others can only change what they alone asked for.
- **The programs' logins.** On Windows, they are encrypted for your account. With Docker, they are in an unencrypted file that only Séance's user can read.
- **Other devices.** Network access is off by default. It isn't encrypted, and it requires an account. Its 8-digit code is only used to create the first one. It doesn't exist when Séance is open to the internet.

Anyone who controls the machine or your session can read Séance's data and delete the accounts. The sign-in code hasn't been audited by anyone outside the project.
