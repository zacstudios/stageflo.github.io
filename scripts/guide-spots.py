"""Finds the red highlight in each guide picture, so the guide player knows where to zoom.

Run after `npm run docs:guides` has taken new pictures:  python3 scripts/guide-spots.py
Needs only Pillow. Writes src/app/guides/spots.json (percent of the picture: left, top, right, bottom).
"""
import glob
import json

from PIL import Image, ImageChops

# Pictures with no highlight, or where the order or meaning needs saying.
BY_HAND = {
    "bible/4-paste-dialog": ([[7, 32, 92, 65]], "look"),
    "livestream-look/3-the-look": ([[36, 28, 80, 67]], "look"),
    "lower-third/1-style": ([[81, 28, 97, 54]], "tap"),
    "music-director/3-chart": ([[2, 77, 98, 86]], "look"),
    "run-service/2-live": ([[78, 12, 99, 44]], "look"),
    "run-service/6-stage-link": ([[1, 1, 44, 12]], "look"),
    "set-up-screens/4-more": ([[19, 42, 98, 95]], "look"),
    "stage-layout/3-chords": ([[93, 54, 98, 61]], "tap"),
    "standby/2-visualizer": ([[3, 28, 96, 92]], "look"),
    "sunday-template/6-result": ([[1, 27, 42, 90]], "look"),
    "team-phones/3-phone-home": ([[4, 16, 96, 30]], "tap"),
    "team-phones/4-stage-link": ([[2, 11, 98, 47]], "look"),
    "slide-editor/4-type": ([[37, 44, 53, 56]], "look"),
    "hotkeys/2-add": ([[93, 14, 99, 90]], "tap"),
    "lower-third/2-static-link": ([[85, 52, 97, 88]], "tap"),
    "lower-third/3-keying": ([[1, 22, 99, 88]], "look"),
    "voice-to-verse/4-heard": ([[4, 37, 95, 79]], "look"),
    "voice-to-verse/6-on-screen": ([[78, 8, 99, 52]], "look"),
    "voice-to-verse/7-maybe": ([[6, 32, 94, 73]], "look"),
    "quick-text/4-live": ([[78, 12, 99, 38]], "look"),
    "powerpoint/5-in-the-plan": ([[21, 14, 77, 46]], "look"),
    "timers/3-timer": ([[8, 39, 17, 48]], "tap"),
}
LOOK = {
    "service-summary/2-correct",
    "hotkeys/4-saved",
    "run-service/3-next-item", "run-service/5-section-timer",
    "sections/5-result", "share-plan/3-message", "team-phones/1-scan-to-join", "team-phones/2-stage-link-pin", "timers/2-kind",
}
# Where the lower ring is clicked first: the section, and the Advanced page.
BOTTOM_FIRST = {"sections/4-add-to-plan", "hotkeys/1-open"}


def between(channel, low, high):
    return channel.point([255 if low < v < high else 0 for v in range(256)])


def highlights(path):
    image = Image.open(path).convert("RGB")
    width, height = image.size
    r, g, b = image.split()
    mask = ImageChops.darker(ImageChops.darker(between(r, 215, 256), between(g, 50, 115)), between(b, 70, 140))
    data = mask.tobytes()
    red = set()
    at = data.find(b"\xff")
    while at >= 0:
        red.add((at % width, at // width))
        at = data.find(b"\xff", at + 1)

    # Red pixels up to six apart are the same ring: smooth edges leave small gaps in it.
    near = set(red)
    edge = near
    for _ in range(3):
        edge = {(x + dx, y + dy) for x, y in edge for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1))
                if 0 <= x + dx < width and 0 <= y + dy < height} - near
        near |= edge

    found = []
    while near:
        todo = [min(near, key=lambda p: (p[1], p[0]))]
        near.discard(todo[0])
        ring = []
        while todo:
            x, y = todo.pop()
            if (x, y) in red:
                ring.append((x, y))
            for p in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
                if p in near:
                    near.discard(p)
                    todo.append(p)
        if len(ring) <= 150:
            continue
        xs, ys = [p[0] for p in ring], [p[1] for p in ring]
        left, top, right, bottom = min(xs), min(ys), max(xs), max(ys)
        # A ring is hollow; a solid patch is something red in the app, such as a colour dot.
        solid = len(ring) > 0.5 * (right - left + 1) * (bottom - top + 1)
        if right - left > 30 and bottom - top > 20 and not solid:
            found.append([round(100 * v, 1) for v in (left / width, top / height, right / width, bottom / height)])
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
