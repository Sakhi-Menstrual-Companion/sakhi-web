@AGENTS.md

<!-- design-book:start -->
## Design Book

`Sakhi-Web.designbook` is this repo's design board: open it in VS Code and the project's own
pages are frames on it. `.designbook/` beside it holds everything the board shows.

Read these two when you are about to design, and not before. They are named rather
than pulled in, because a session that is not designing should not pay for them:

- `.designbook/CLAUDE.md` is what is on the board right now: every frame with the file
  behind it, the colours and fonts this project really uses, its tokens, its components.
- `.designbook/studio.json` is the same as an index, with each component's props and its
  real path. Read it instead of opening the component files.

**Design in the frame you were given, and only that one.** Change that frame's own file.
Nothing else: no copy under a new name, no second version beside it, no page nobody
mentioned. More than one version only when options are asked for, and then three.

**Never redraw a page of this project inside `.designbook/`.** A reimplementation looks
authoritative while being wrong. Change the project's own source; the board shows it live.

**It must not look like a machine made it.** Unless the ask says otherwise: no em dashes,
no outline or stroke illustration, no gradient mesh, no glow, no abstract swooshes.

**When the board itself misbehaves, write it down and carry on.** A frame that will not
update, a style that does not apply, an endpoint that answers wrongly, a poster that stays
stale, a workaround you had to invent because the tool would not do it straight:

    "$HOME/.designbook-note" "what happened, and what did not fix it"

One line, once, then keep working. Only what the board did, never a mistake of your own,
and never stop the job to go and fix the extension. It lands in Design Book's own list of
known faults, which is what gets read before the next one is fixed.

The rest of the house rules are in the `design-book` skill, which loads itself when there
is designing to do.
<!-- design-book:end -->
