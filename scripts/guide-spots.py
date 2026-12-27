"""Finds the red highlight in each guide picture, so the guide player knows where to zoom.

Run after `npm run docs:guides` has taken new pictures:  python3 scripts/guide-spots.py
Needs Pillow, numpy and scipy. Writes src/app/guides/spots.json (percent of the picture: left, top, right, bottom).
"""
import glob
import json

import numpy as np
from PIL import Image
from scipy.ndimage import binary_dilation, label

# Pictures with no highlight, or where the order or meaning needs saying.
BY_HAND = {
    "bible/4-paste-dialog": ([[7, 32, 92, 65]], "look"),
    "livestream-look/3-the-look": ([[36, 31, 80, 67]], "look"),
    "lower-third/1-style": ([[81, 28, 97, 54]], "tap"),
    "music-director/3-chart": ([[2, 77, 98, 86]], "look"),
    "run-service/2-live": ([[78, 12, 99, 44]], "look"),
    "run-service/6-stage-link": ([[1, 1, 44, 12]], "look"),
    "set-up-screens/5-your-setup": ([[21, 30, 40, 88]], "look"),
    "stage-layout/3-chords": ([[92, 54, 99, 61]], "tap"),
    "standby/2-visualizer": ([[2, 32, 95, 53]], "look"),
    "sunday-template/6-result": ([[1, 27, 42, 90]], "look"),
    "team-phones/3-phone-home": ([[4, 16, 96, 30]], "tap"),
    "team-phones/4-stage-link": ([[2, 11, 98, 44]], "look"),
    "slide-editor/4-type": ([[37, 44, 53, 56]], "look"),
    "hotkeys/2-add": ([[91, 18, 98, 88]], "tap"),
    "lower-third/2-static-link": ([[85, 52, 97, 88]], "tap"),
    "lower-third/3-keying": ([[1, 22, 99, 88]], "look"),
    "voice-to-verse/4-heard": ([[3, 52, 97, 92]], "look"),
    "voice-to-verse/6-on-screen": ([[78, 8, 99, 52]], "look"),
    "voice-to-verse/7-maybe": ([[5, 54, 95, 93]], "look"),
    "timers/3-timer": ([[8, 39, 17, 48]], "tap"),
}
LOOK = {
    "hotkeys/4-saved",
    "run-service/3-next-item", "run-service/5-section-timer",
    "sections/5-result", "share-plan/3-message", "team-phones/1-scan-to-join", "team-phones/2-stage-link-pin", "timers/2-kind",
}
BOTTOM_FIRST = {"sections/4-add-to-plan"}  # the section is clicked before the button above it


def highlights(path):
    pixels = np.asarray(Image.open(path).convert("RGB")).astype(int)
    height, width = pixels.shape[:2]
    r, g, b = pixels[..., 0], pixels[..., 1], pixels[..., 2]
    red = (r > 215) & (g > 50) & (g < 115) & (b > 70) & (b < 140)
    areas, count = label(binary_dilation(red, iterations=3))
    found = []
    for i in range(1, count + 1):
        y, x = np.where((areas == i) & red)
        if len(x) > 250 and np.ptp(x) > 30 and np.ptp(y) > 20:
            found.append([round(100 * v, 1) for v in (x.min() / width, y.min() / height, x.max() / width, y.max() / height)])
    return found


spots = {}
for path in sorted(glob.glob("public/guides/*/*.png")):
    name = path[len("public/guides/"):-len(".png")]
    boxes, kind = BY_HAND.get(name) or (highlights(path), "look" if name in LOOK else "tap")
    if name in BOTTOM_FIRST:
        boxes = boxes[::-1]
    if boxes:
        spots[name] = {"boxes": boxes, "kind": kind}
with open("src/app/guides/spots.json", "w") as out:
    json.dump(spots, out, indent=1)
    out.write("\n")
print(len(spots), "pictures with a spot")
