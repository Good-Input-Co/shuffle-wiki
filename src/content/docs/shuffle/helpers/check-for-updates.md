---
title: "Update the computer with Check for updates"
description: "Type Check for updates in Search. It lists every update, makes a restore point, then installs them."
keywords: "check for updates update upgrade system update pacman flatpak kernel plasma restore point restart after update arch news"
sidebar:
  order: 2
---

**Check for updates** updates the system, your apps and Shuffle together. It shows what it will install before it starts.

## Know when updates are waiting

Shuffle looks for updates by itself: soon after you sign in, every 3 hours, and after the computer wakes. When some are waiting, a yellow dot shows beside [Core's eyes](/shuffle/around-the-screen/core-eyes/) in the bottom-left corner. Tap the eyes to see how many, such as **3 updates waiting**, and tap **Open** to see them. Nothing is installed until you tap **Update**.

If you've tucked the eyes away, no dot shows. You still get a [message](/shuffle/helpers/when-helpers-speak-up/) when updates have waited 7 days.

## Update

1. Press <kbd><a href="/start/first-steps/meta-key/">Meta</a></kbd> to open Search, type **Check for updates**, and tap it.
2. Read the list. **Big pieces in this update** lists the large ones, such as a new Linux kernel, KDE Plasma or graphics drivers, with the old and new versions. **Show what's included** opens the full list.
3. Tap **Update**. Type your password in the system's prompt when it asks.

Before anything is installed, it makes a **restore point**, so you can put the computer back the way it was. See [Restore points](/shuffle/helpers/restore-points/).

If it can't make one, the update stops and nothing is installed. Choose **Repair restore points** or **Carry on without one**. See [If a restore point can't be made](/shuffle/helpers/restore-points/#if-a-restore-point-cant-be-made). A computer that doesn't take restore points updates without one.

## What it checks first

Check for updates stops or warns you before it starts if:

- Something else is installing at the same time.
- There isn't enough free space for the update. See [Free up space](/apps/devices-and-files/free-up-space/).
- The battery is low. Plug in first.
- The update includes a new version of KDE Plasma. It tells you to check that Shuffle has an update for that version first.
- Arch, the system Shuffle runs on, has posted a notice since your last update. Read it first.
- The list changed since you looked. Read it again before updating.

## If an update was cut off

If the power went out or the computer stopped during an update, nothing else can install. Open **Check for updates** and it tells you what to do. **Put it right** clears what the stopped update left behind, and then you can update again. If part of the system was already changed, it asks you to go back to the [restore point](/shuffle/helpers/restore-points/) from before that update first.

## When part of an update has to wait

Sometimes a new version of KDE Plasma comes out before the matching Shuffle update. The update still works, but some updates have to wait for Shuffle, and the list is split in two:

- **Waiting for Shuffle's build** lists what has to wait. **Show what's waiting** shows each package and its new version.
- **Ready now** lists what can be installed now.

**Update apps only** updates just your apps. **Update the rest** installs everything that's ready. It only shows when none of the waiting updates would be included, and it checks again before changing anything. Afterwards it tells you how many updates are still waiting. Open **Check for updates** again once the Shuffle update is out.

## When it's done

It tells you whether you need to restart:

- **Restart to finish** means some updates finish when the computer restarts.
- **Nothing needs a restart** means you can keep working.

If it made a restore point, it also tells you its name, in case anything seems wrong. Some Shuffle updates finish when you sign out and back in. The top of the screen tells you when.

## Without the Helper

You can also update in Konsole. See [Keep the computer up to date](/apps/getting-apps/update-apps/).
