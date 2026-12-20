# Webcam Image Processing & Face Detection

An interactive image-processing app that runs in the browser. Take a snapshot from your webcam and see it broken down into colour channels, thresholds, colour spaces and face-detection effects, all written pixel by pixel in p5.js.

## Features

- **Snapshot grid:** click anywhere to capture a 160×120 frame from the webcam
- **Greyscale with a brightness boost** (+51 levels, about 20% of the range, clamped at 255)
- **RGB channels:** the red, green and blue channels shown as separate images
- **Per-channel thresholding** with a slider for each channel
- **Colour space conversion** from RGB to **YCbCr** and **HSL**, each with its own threshold slider for segmentation
- **Face detection** (Viola–Jones, via `objectdetect.js`). Press a key to change the detected face:
  - `1` greyscale, `2` blur, `3` HSL colour conversion, `4` pixelation
- **Mouse distance filter:** a lighting effect that follows the cursor, with selectable colours (purple, red, grey, brown)
- **Mouse gesture manipulation:** hover over the box and press `a`, `s` or `d` to switch between circle, triangle and square shapes

## Run it

The app needs camera access, and browsers only allow that on `localhost` or HTTPS. Serve the folder locally:

```bash
python3 -m http.server 8000
# then open http://localhost:8000 and allow camera access
```

Click the canvas to take a snapshot. Click again whenever you want to refresh it, for example after moving into better light for face detection.

## Tech stack

- JavaScript, [p5.js](https://p5js.org/) 1.4 (loaded from a CDN)
- [objectdetect.js](https://github.com/mtschirs/js-objectdetect) with its frontal-face Haar cascade (in `libraries/`)

## How it works

Every effect reads and writes the `pixels[]` array of a `p5.Image` directly, without built-in filters:

- Channel and threshold images copy one channel, or compare it with the slider value.
- YCbCr and HSL are computed per pixel with the standard conversion formulas. The threshold is then applied to one channel of the converted image.
- Face detection runs the Haar cascade on the snapshot. The selected effect is applied only inside the detected bounding box. Blur is a 3×3 box-filter convolution, and pixelation converts the face to greyscale and averages it in 5×5 blocks.

## What I learned

- How colour spaces separate brightness from colour, and why that makes some thresholds far more stable than raw RGB
- Writing convolution-style filters (blur) and block averaging (pixelation) by hand
- The limits of classic face detection: it is sensitive to lighting, background and head angle

## Background

Built for the Graphics Programming module of my BSc Computer Science (University of London).
