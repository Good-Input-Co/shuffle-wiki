---
title: "Use Shuffle without a mouse"
description: "Press Tab to move and Enter to press. Meta + Alt + P takes the keys to the dock and the top bar. A screen reader works too."
keywords: "keyboard only no mouse accessibility tab focus screen reader orca blind low vision navigate arrow keys sign-in speak accessible"
sidebar:
  order: 1.5
---

Shuffle's cards, panels and windows all work from the keyboard. A line shows where the keys are.

## Get around

| Press | What happens |
| --- | --- |
| <kbd>Tab</kbd> or <kbd>Shift</kbd> + <kbd>Tab</kbd> | Goes to the next or the previous control. |
| The arrow keys | Move along a list, a row of icons or a menu. |
| <kbd>Enter</kbd> or <kbd>Space</kbd> | Presses the control the line is on. |
| <kbd>Esc</kbd> | Goes back, or closes what's open. |

## In each place

- **Dock and top bar:** press <kbd><a href="/start/first-steps/meta-key/">Meta</a></kbd> + <kbd>Alt</kbd> + <kbd>P</kbd> to go to the dock, and again for the top bar. The arrow keys move along the icons.
- **Your cards:** press <kbd><a href="/start/first-steps/meta-key/">Meta</a></kbd> + <kbd>S</kbd> for Spread. The arrow keys choose a card and <kbd>Enter</kbd> opens it.
- **Search:** press <kbd><a href="/start/first-steps/meta-key/">Meta</a></kbd> and type. <kbd>Down</kbd> and <kbd>Up</kbd> pick a result.
- **Settings:** press <kbd><a href="/start/first-steps/meta-key/">Meta</a></kbd> + <kbd>I</kbd>, then <kbd>Ctrl</kbd> + <kbd>F</kbd> to go to its search box.
- **Notes:** <kbd>Shift</kbd> + <kbd>Tab</kbd> leaves the note's words for its buttons.
- **Helpers:** <kbd>F10</kbd> opens the list of Helpers.

See also [every keyboard shortcut](/shuffle/keys-and-touch/shortcuts/).

## Use a screen reader

Shuffle works with **Orca**, the usual screen reader on Linux. It reads the control the keys are on, each search result as you reach it, and notifications as they arrive.

1. Press <kbd><a href="/start/first-steps/meta-key/">Meta</a></kbd> + <kbd>I</kbd> to open **Settings** and choose **Accessibility**.
2. Under **Seeing**, turn on **Screen reader**. If it says Orca isn't installed, install it first. Open **Konsole** and type:

```sh frame="terminal" title="Konsole"
sudo pacman -S orca
```

On the sign-in screen, press <kbd><a href="/start/first-steps/meta-key/">Meta</a></kbd> + <kbd>Alt</kbd> + <kbd>S</kbd> to start or stop it. It never says a letter of your password.

For zoom, larger text and other help, see **Accessibility** in Settings.
