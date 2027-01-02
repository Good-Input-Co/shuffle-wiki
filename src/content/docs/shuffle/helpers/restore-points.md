---
title: "Go back to a restore point"
description: "Restore points are saved copies of the system. Open Restore points in Search to see them, go back, or clear old ones."
keywords: "restore point snapshot snapper go back system restore rollback undo update startup menu limine grub delete restore points"
sidebar:
  order: 5
---

A **restore point** is a saved copy of the system, so you can put the computer back the way it was. One is made before each update, before a Helper frees up space, installs or removes an app, and at other times, such as when the computer starts. Old ones are cleared automatically.

Your files aren't part of a restore point, so going back doesn't undo your work.

## See them

Press <kbd><a href="/start/first-steps/meta-key/">Meta</a></kbd> to open Search, type **Restore points**, and tap it. Each restore point shows when it was made and why, such as **Before updating the computer**. **Show more** lists older ones.

## Go back to one

1. Tap the restore point you want.
2. The Helper lists the steps. Tap **Restart now**.
3. In the startup menu, open **Snapshots**, then pick the one the Helper named.
4. Check that everything looks right. Nothing is kept until you confirm. If you restart normally, you're back where you started.
5. If it's right, open **Restore points** again and tap **Keep this**. If not, tap **Restart normally**.
6. On a computer with the Limine startup menu, type your password, then tap **Restart now** to finish. On other computers, the Helper tells you which tool keeps it.

If the computer's startup menu doesn't list restore points, the Helper tells you, because there's no safe way to go back from there.

To undo one recent change instead of going back a whole restore point, use [What changed](/shuffle/helpers/undo-a-change/).

## If a restore point can't be made

The change stops before anything is changed, and the Helper tells you why. Choose one:

- **Repair restore points** gets them working again. Then you can go on with the change.
- **Carry on without one** makes this one change without a restore point. You can't go back from it.

If the drive is too full for a restore point, [free up some space](/apps/devices-and-files/free-up-space/) first. If you started the computer from a restore point, restart it as usual, then try again.

Some computers don't take restore points at all, because of how their drive is set up. The Helpers don't stop to ask there. They tell you that none is made.

## Clear old ones

A button such as **Clear 4 older ones** deletes the older restore points to free up space. To delete one, select it and tap **Delete**. The Helper always asks first, and asks for your password.
