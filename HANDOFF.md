# Handoff notes

`index.html` plus the `.js` and picture files are the whole app. No build step is needed to run it.

Rules to keep when changing it:
- Change only the numbers that were edited. Keep everything else in a profile identical (IDs, moves, attires), apart from the fixes shown on screen.
- Check that each downloaded file still opens and that only the intended edits changed.
- If a file cannot be read, say so and change nothing.
- Never guess field names or make up official ratings.

## Moveset Mover

Open a wrestler, choose Moves, then Choose moveset JSON. Preview changes by group or individual move. Apply creates one Undo step. Download a copy carries current edits plus selected moves and skips automatic fixes. Both paths use the existing build and readback checks.

- The original website map is `TMAP` in `index.html`. `TMAP_EXTRA` adds fields from the standalone build. `TMAP_ALT` contains its alternate slot order. Keep both layouts available under "Slot order and empty slots".
- Grapple order still needs checking in DISCOVERY. Other differences cover Royal Rumble, corner, rope and apron slots. Flagged changes start unchecked. Clearing blank signatures and finishers requires opting in. Unknown move IDs are skipped.
- AI sequences have a separate tab. Only show sequences present in the file. Plans stay in the browser library. Moveset Mover leaves AI data, combos and weight detection untouched.
- Keep existing browser storage and backup compatibility. The tag team update for Jurassic Express (Thoracic Express) remains in the normal move generator.

Work on the `website` branch and pull before changing anything.

## Owner's rule: their changes go to the website

- The owner's ratings, renders and other picture changes must carry over to the website. Visitors choose whether to use them.
- "Website updates" makes `creator-ratings.json` (ratings plus pictures). The owner uploads it on the `website` branch. Pull `website` first and fast-forward `main` from it before changing anything.
- No importing UI for ratings: the owner does not want it.
