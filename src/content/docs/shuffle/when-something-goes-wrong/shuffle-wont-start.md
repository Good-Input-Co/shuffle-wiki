---
title: "Shuffle won't start after sign-in"
description: "Choose “KDE Plasma (turns Shuffle off)” at the sign-in screen."
keywords: "broken black screen wont start crash sign in login plain plasma"
sidebar:
  order: 2
---

Plain KDE Plasma is always there as a way back. Your apps and files are the same in both.

1. Restart the computer and wait for the sign-in screen.
2. Before typing your password, open the list of sessions on the sign-in screen and choose **KDE Plasma (turns Shuffle off)**.
3. Sign in. You have plain Plasma, and your apps and files are as they were.

## Try Shuffle again

Often a system update was only half finished. In plain Plasma:

1. Update the computer by pasting this line into Konsole (see [Paste a line into Konsole](/apps/devices-and-files/konsole/)):

```sh frame="terminal" title="Konsole"
sudo pacman -Syu
```

2. Restart the computer.
3. At the sign-in screen, choose **Shuffle for Plasma** from the list of sessions, and sign in.

If Shuffle still doesn't start, stay on plain Plasma for now and look in [Releases](/releases/) for a newer update. To leave Shuffle off for good, see [Turn Shuffle off or remove it](/shuffle/when-something-goes-wrong/turn-off/).
