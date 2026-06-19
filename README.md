# Ebor Group website

A simple, fast website for **Ebor Group** and its four divisions (Compliance, Recruitment,
International, Education). It is plain HTML and CSS, so there is nothing to install or build:
open the folder, run a tiny local server, and edit the files.

## Continuing this with Claude Code
This project is set up to be picked up by **Claude Code**. The file `CLAUDE.md` in this folder
tells Claude everything it needs (the brand, the colour palette, the structure, what is placeholder,
and the likely next jobs). You do not need to paste anything: just open this folder in Claude Code and
Claude will read `CLAUDE.md` automatically. Then describe what you want, for example:

- "Put in the real phone number and email everywhere."
- "Swap the testimonials for these three real quotes." (paste them)
- "Add the real Ebor Group logo." (give Claude the image)
- "Make the contact form actually send to hello@eborgroup.com."
- "Deploy this so it is live on the internet."

## Run it locally (to see it in a browser)
You need Python (it comes pre-installed on Mac). In a terminal:
```bash
cd ebor-group
python3 -m http.server 4321
```
Then open **http://localhost:4321/** in your browser. Press `Ctrl+C` in the terminal to stop it.

## What's in the folder
- `index.html`: the whole website (one page, scroll to each section).
- `styles.css`: all the colours, fonts and layout. The three brand colours are at the very top.
- `assets/img/`: all the images and logos.
- `CLAUDE.md`: instructions for Claude Code (and a useful reference for you too).

## The brand colours
- Ebor Navy `#0A1D3D`
- Ebor Teal `#00B8C9`
- Ebor Grey `#6B7280`

## Still placeholder (needs real content)
- Contact details (email, phone, office locations)
- The "Ebor Group" intro stats and the Ebor Education wording
- The testimonials
- A proper logo (there is a temporary "EG" mark for now)

Ask Claude to replace any of these once you have the real content.
