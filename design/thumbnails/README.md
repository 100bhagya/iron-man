# Project thumbnails

Card images live in `public/projects/` (1920×1080 JPEG, 16:9) and are set per
project with the `image` field in `data/projects.json`.

## Illustrations

Pulse ADP (internal to Hexalog) and the My Analytics School LMS (behind a
login) have no public UI, so their thumbnails are illustrations built from the
HTML files in this folder. Each is labelled "Illustration"; sample values are
made up.

To re-render one after editing it:

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  --headless=new --hide-scrollbars --window-size=960,540 \
  --force-device-scale-factor=2 --screenshot=out.png \
  "file://$PWD/design/thumbnails/pulse-adp.html"
sips -s format jpeg -s formatOptions 85 out.png --out public/projects/pulse-adp.jpg
```

## Screenshots

Deep Research and the AI Career Assistant use real screenshots of the live
Hugging Face Spaces, captured at 960×540 (2× scale) after running a query, with
the Hugging Face badge and footer hidden.
