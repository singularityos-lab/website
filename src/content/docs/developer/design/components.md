---
title: Components
description: Every main libsinty widget, live on the page, with when to use it, when not to, and the Foundation code that makes it.
tableOfContents:
  maxHeadingLevel: 3
sidebar:
  order: 4
---

Each piece below is alive. It plays by itself, and when you put the pointer on it
you can use it. The names are the constructors of the `sinty` package, from
[libsinty](https://github.com/singularityos-lab/libsinty).

Use one of these before you draw a widget of your own, and do not restyle a shared
one inside a single app: every app follows the person's theme, accent and text
size because these do. For how libsinty came to be, read
[One library became two](/news/one-library-became-two/).

<link rel="stylesheet" href="/news/sinty-os-27/sui/sintyui.css">
<link rel="stylesheet" href="/developer/demos.css">
<script src="/developer/demos.js" defer></script>

## Windows and dialogs

### App window

The window of every app. There is no title bar strip: the controls are bubbles that float over your content. Put at most four there, the most used on the left.

<div data-demo="app-window"></div>

```foundation title="sinty.NewAppWindow"
const window = sinty.NewAppWindow("Notes", 900, 620, emitter, closed)
window.AddBubbleIcon("document-new-symbolic", "New note", fn() void { newNote() })
```

### Dialog

A short task that belongs to the window, such as naming a new notebook. It has one main button.

<div data-demo="app-dialog"></div>

```foundation title="sinty.NewAppDialog"
const dialog = sinty.NewAppDialog(window.Window, "New notebook", 420, true)
dialog.Content.Append(sinty.NewEntryRow("Name", "").AsWidget())
dialog.OpenDialog()
```

Settings do not go in a dialog. [Expose them](/docs/exposing-settings/) and they appear in the system Settings.

### Confirmation

Ask only before something that cannot be undone. The button says what happens: Delete, not OK.

<div data-demo="confirm-dialog"></div>

```foundation title="sinty.NewConfirmDialog"
const ask = sinty.NewConfirmDialog(window.Window, "Delete this note?",
    "user-trash-symbolic", "It cannot be recovered.", "Delete", .Destructive)
```

If you can offer Undo, do the action at once and show a [toast](#toast).

## Navigation

### Sidebar

The places of the app. A detail on the right counts what is inside. On a TV the same rows become tabs at the top.

<div data-demo="sidebar"></div>

```foundation title="sinty.NewSidebarRow"
const row = sinty.NewSidebarRow("folder-symbolic", "All notes")
row.SetDetail("42")
row.SetActive(true)
```

### Split view

A list next to what is selected in it. When the window gets narrow, one side stays and a back button appears.

<div data-demo="split-view"></div>

```foundation title="sinty.NewSplitView"
const split = sinty.NewSplitView(list, detail)
split.SetListWidth(280)
split.AttachBackBubble(window)
```

### Tabs

Several documents in one window. With a single document the tab bar stays hidden.

<div data-demo="tabs"></div>

```foundation title="sinty.NewTabContainer"
const tabs = sinty.NewTabContainer()
tabs.AddTab(page, "Document 1")
```

### Segmented control

Two to four views of the same content. It goes in the bubbles or above the content.

<div data-demo="segmented"></div>

```foundation title="sinty.NewSegmentedControl"
const period = sinty.NewSegmentedControl()
period.AddOption("day", "Day")
period.AddOption("week", "Week")
period.OnSelected(fn(name String) void { showView(name) })
```

Not inside a row: use a selection row there.

### Chips

Tags and filters. People can close them, rename them and drag them into another order.

<div data-demo="chips"></div>

```foundation title="sinty.NewHandledChipBar"
const tags = sinty.NewHandledChipBar()
tags.Add("garden", "Garden")
tags.SetActive("garden")
```

### Context menu

What you can do with the thing under the pointer. Right click the window to open it yourself. On a TV, holding OK opens the same menu.

<div data-demo="context-menu"></div>

```foundation title="sinty.NewContextMenu"
const menu = sinty.NewContextMenu(item)
menu.AddItem("Open", "document-open-symbolic", fn() void { open() })
menu.AddSeparator()
```

Everything in it must also be reachable from the app: many people never right click.

## Rows and forms

### Group

Rows that belong together, with a title that says what they have in common.

<div data-demo="preferences-group"></div>

```foundation title="sinty.NewPreferencesGroup"
const reading = sinty.NewPreferencesGroup("Reading")
reading.SetDescription("How pages open and look.")
reading.AddRow(newTab.AsWidget())
```

A page with one group needs no group title: the page title already says it.

### Switch row

A choice that applies at once. The title says what happens when it is on.

<div data-demo="switch-row"></div>

```foundation title="sinty.NewSwitchRow"
const spelling = sinty.NewSwitchRow("Check spelling",
    "Underline words that are not in the dictionary", true)
spelling.OnActiveChanged(fn() void { applySpelling() })
```

Never write the title as a negative: "Do not wrap lines" makes on mean off.

### Selection row

One choice among several, when the current one is enough to see.

<div data-demo="selection-row"></div>

```foundation title="sinty.NewSelectionRow"
const row = sinty.NewSelectionRow("Save by itself", labels, "After 1 minute")
row.OnSelected(fn(label String) void { setDelay(label) })
```

### Number row

A number inside a known range. Say the range and the unit in the subtitle.

<div data-demo="spin-row"></div>

```foundation title="sinty.NewSpinRow"
const size = sinty.NewSpinRow("Size", "From 6 to 48 points",
    6.0, 48.0, 1.0, 12.0)
```

### Text row

One line of text. Click it and write.

<div data-demo="entry-row"></div>

```foundation title="sinty.NewEntryRow"
const name = sinty.NewEntryRow("Name", "Notes")
name.OnChanged(fn() void { rename() })
```

### Password row

The same row for a secret, hidden until the person asks to see it.

<div data-demo="password-row"></div>

```foundation title="sinty.NewPasswordRow"
const secret = sinty.NewPasswordRow("Password", "")
```

### Expander row

Rows that few people need. The subtitle says what is inside, so nobody has to open it to find out.

<div data-demo="expander-row"></div>

```foundation title="sinty.NewExpanderRow"
const more = sinty.NewExpanderRow("Advanced", "Host name and port", "")
more.AddRow(host.AsWidget())
more.AddRow(port.AsWidget())
```

### Action row

A row that leads to another page or shows a value.

<div data-demo="action-row"></div>

```foundation title="sinty.NewActionRow"
const keys = sinty.NewActionRow("Shortcuts", "Change the keys this app uses")
keys.OnActivated(fn() void { showShortcuts() })
```

### Confirm row

A destructive action in a list. The row itself asks, so no window covers the page.

<div data-demo="confirm-row"></div>

```foundation title="sinty.NewConfirmRow"
const remove = sinty.NewConfirmRow("Delete the notebook", "42 notes",
    "user-trash-symbolic")
remove.SetConfirmLabel("Delete")
remove.OnConfirmed(fn() void { removeNotebook() })
```

## Pages and states

### Welcome page

What people see when nothing is open yet: the color icon of the app and the ways to begin.

<div data-demo="welcome-page"></div>

```foundation title="sinty.NewWelcomePage"
const page = sinty.NewWelcomePage("org.example.notes", "Notes",
    "Write it down and find it on every device.")
```

### Empty page

Nothing to show, and what to do about it. An empty search and an empty folder need different words.

<div data-demo="status-page"></div>

```foundation title="sinty.NewStatusPage"
const empty = sinty.NewStatusPage("edit-find-symbolic",
    "No notes found", "Try other words.")
```

### Skeleton

The shape of what is loading. It keeps the page still when the content arrives.

<div data-demo="skeleton"></div>

```foundation title="sinty.NewSkeletonList"
const waiting = sinty.NewSkeletonList(3, true)
```

Not for waits shorter than a blink: show the content directly.

### Steps

A sequence with a beginning and an end, such as the first start.

<div data-demo="step-island"></div>

```foundation title="sinty.NewStepIsland"
const steps = sinty.NewStepIsland(["Welcome", "Account", "Done"])
steps.OnNextClicked(fn() void { next() })
```

## Feedback

### Toast

Something was done, and it can be undone. It leaves by itself.

<div data-demo="toast"></div>

```foundation title="sinty.NewToast"
const toast = sinty.NewLiveToast("Note moved to Trash")
toast.SetButtonLabel("Undo")
toast.OnButtonClicked(fn() void { restore() })
```

An error that needs an answer goes in a banner or a dialog, because a toast disappears.

### Banner

A condition that lasts, such as a server that does not answer. It stays until it is solved.

<div data-demo="banner"></div>

```foundation title="sinty.NewBanner"
const offline = sinty.NewBanner("The server does not answer.", .Warning)
offline.SetButtonLabel("Reconnect")
```

### Progress

Work whose length you know. Put the number inside.

<div data-demo="progress"></div>

```foundation title="sinty.NewCircularProgress"
const ring = sinty.NewCircularProgress(110)
ring.SetFraction(0.64)
ring.SetLabel("64%")
```

### Sparkline

The last minutes of a value, next to the value itself.

<div data-demo="sparkline"></div>

```foundation title="sinty.NewSparkLine"
const load = sinty.NewSparkLine(24, sinty.CurrentAccentHex())
```

## Controls

### Icon button

An action with a symbol everyone knows. The tooltip is required: it is also what the screen reader says.

<div data-demo="icon-button"></div>

```foundation title="sinty.NewIconButton"
const star = sinty.NewIconButton("starred-symbolic", "Add to favorites", 16)
star.OnClicked(fn() void { favorite() })
```

### Search

Results change while you type. In a window, `AddBubbleSearch` puts it with the other bubbles.

<div data-demo="search-entry"></div>

```foundation title="sinty.NewSearchEntry"
const search = sinty.NewSearchEntry("Search notes")
```

### Color

Shows the color and opens the picker.

<div data-demo="color-button"></div>

```foundation title="sinty.NewColorPickerButton"
const paper = sinty.NewColorPickerButton(current)
paper.OnColorChanged(fn(color sinty.Color) void { setPaper(color) })
```

### Quick setting

A large switch with its state in words. It is the tile of the quick settings, and shell plugins add theirs with it.

<div data-demo="quick-tile"></div>

```foundation title="sinty.NewQuickSettingTile"
const night = sinty.NewQuickSettingTile("Night Light", "weather-clear-night-symbolic", false)
night.SetSubtitle("Until 7:00")
```

### Avatar

A person without a picture. The color comes from the seed, so each person keeps theirs in every app.

<div data-demo="avatar"></div>

```foundation title="sinty.NewAvatar"
const face = sinty.NewAvatar("AC", "ada@example.org", 54)
```

## Rules that hold for all of them

- Icons stand free. No rounded square, tile or plate around them.
- Up to 24 pixels use a symbolic icon; above that, the color icon. See
  [App icons](/developer/design/app-icons/).
- Only what can be clicked reacts to the pointer, and everything that can be
  clicked can also be reached with the keyboard.
