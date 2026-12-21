# Activity photo gallery

One folder per activity: `a2/`, `a3/`, `a4/`, `a5/`.

To add photos:
1. Copy the image files (JPG/PNG/WebP, ideally max. 1600 px wide) into the activity's folder.
2. Add one entry per photo to that folder's `photos.json`:

```json
{ "file": "photo-1.jpg", "alt": "Describe what the photo shows", "caption": "Optional caption under the photo" }
```

The first photo becomes the cover image on the Journey and News cards.
An album with no photos shows "Photos coming soon".
