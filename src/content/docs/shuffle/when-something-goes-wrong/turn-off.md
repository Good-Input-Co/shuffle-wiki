---
title: "Turn Shuffle off or remove it"
description: "In Shuffle Settings, choose About, then Turn off. Removing it takes one more line."
keywords: "turn off remove uninstall undo plain plasma back revert"
sidebar:
  order: 3
---

1. Open **Shuffle Settings**: press <kbd><a href="/start/first-steps/meta-key/">Meta</a></kbd> + <kbd>I</kbd>, or press <kbd><a href="/start/first-steps/meta-key/">Meta</a></kbd>, type **Shuffle Settings** and tap it.
2. Choose **About** on the left, then tap **Turn off** beside **Shuffle is on for you**.
3. Sign out when it asks. Plain Plasma is back when you sign in.

## Remove it completely

First turn Shuffle off and sign out, as above. If other people have accounts on this computer, each of them has to do the same. Until then the removal stops, and says who still has Shuffle on.

Then paste this line into Konsole (see [Paste a line into Konsole](/apps/devices-and-files/konsole/)). Your apps and files are never touched.

```sh frame="terminal" title="Konsole"
sudo pacman -Rs shuffle-plasma
```

### If you were on the free trial

One small part stays, which counts the days. Remove it with this line too:

```sh frame="terminal" title="Konsole"
sudo pacman -Rns shuffle-trial
```

### Put Plasma's on-screen keyboard back

Shuffle's keyboard took the place of Plasma's, and removing Shuffle doesn't bring Plasma's back. This line does:

```sh frame="terminal" title="Konsole"
sudo pacman -S plasma-keyboard
```

If it asks to remove **shuffle-keyboard**, type `y` and press <kbd>Enter</kbd>.

### If Meta + I does nothing afterwards

<kbd><a href="/start/first-steps/meta-key/">Meta</a></kbd> + <kbd>I</kbd> opens Plasma's own **System Settings** again once Shuffle is off. If you turned Shuffle off before the update of 29 December 2026, it may do nothing. To bring it back:

1. Press <kbd><a href="/start/first-steps/meta-key/">Meta</a></kbd>, type **System Settings** and open it.
2. Go to **Keyboard**, then **Shortcuts**, then **System Settings**.
3. Open the **Launch** row, tick **Meta+I**, and choose **Apply**.
