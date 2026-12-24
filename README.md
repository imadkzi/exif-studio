# EXIF Studio

Privacy-first JPEG EXIF editor. Runs locally in the browser.

- Preview JPEG images without uploading them
- Inspect EXIF and GPS field counts
- Editable iPhone-style and Canon G7 X exposure reference profiles
- Edit ISO, exposure compensation, aperture, shutter, focal length, white balance, flash and capture date
- Optional cleanup of personal EXIF data including GPS and device identifiers
- Download modified JPEG without re-encoding pixel data

## Run
Open `index.html` in a browser or serve the directory with a static web server.

Uses [piexifjs](https://github.com/hMatoba/piexifjs) via jsDelivr. Camera profiles are reference values, not camera authentication. EXIF editing does not remove C2PA Content Credentials.

## License
MIT
