---
title: "Add the app store"
description: "Discover isn't there? Type Add the app store in Search."
keywords: "app store discover flathub flatpak missing skipped no store refused failed"
tableOfContents: false
sidebar:
  order: 2
---

Set up offers the app store before you sign out. If you skipped it, or it couldn't be added, add it now.

1. Press <kbd><a href="/start/first-steps/meta-key/">Meta</a></kbd> to open Search, type **Add the app store**, and tap it.
2. Follow what it shows. It takes a minute or two on a good connection, and you can keep working.
3. When it's done, press <kbd><a href="/start/first-steps/meta-key/">Meta</a></kbd>, type **Discover** and tap it.

## If that doesn't work

You can add it from Konsole instead.

1. Open Konsole and paste the first line below (see [Paste a line into Konsole](/apps/devices-and-files/konsole/)). Type your password when asked. It doesn't show as you type. Wait until it finishes.
2. Paste the second line. The computer restarts, and Discover is ready, with the apps on Flathub.

```sh frame="terminal" title="Konsole"
sudo /usr/share/shuffle/setup/shuffle-add appstore
```

```sh frame="terminal" title="Konsole"
systemctl reboot
```
