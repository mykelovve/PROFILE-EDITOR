# Handoff notes

`index.html` plus the `.js` and picture files are the whole app. No build step is needed to run it.

Rules to keep when changing it:
- Change only the numbers that were edited. Keep everything else in a profile identical (IDs, moves, attires), apart from the fixes shown on screen.
- Check that each downloaded file still opens and that only the intended edits changed.
- If a file cannot be read, say so and change nothing.
- Never guess field names or make up official ratings.

Latest: "Tribute Mover" (on a wrestler, under Moves) copies the moves in a Tribute moveset file into the profile. The slot map is TMAP in index.html; the grapple order still needs checking in DISCOVERY. AI sequences are shown when a file has them, but profiles from DISCOVERY have no field for them.

Work on the `website` branch and pull before changing anything.
