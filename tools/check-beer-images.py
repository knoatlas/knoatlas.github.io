"""Decode catalogue photos and reject blank or damaged image responses."""

import sys
from pathlib import Path

from PIL import Image, ImageStat

EXTENSIONS = {"JPEG": "jpg", "PNG": "png", "WEBP": "webp", "GIF": "gif"}


def photo_extension(path):
    with Image.open(path) as image:
        extension = EXTENSIONS.get(image.format)
        if not extension:
            raise ValueError("unsupported image format")
        image.verify()

    with Image.open(path) as image:
        image.load()
        rgba = image.convert("RGBA")
        background = Image.new("RGBA", rgba.size, "white")
        visible = Image.alpha_composite(background, rgba).convert("RGB")
        if max(ImageStat.Stat(visible).stddev) < 2:
            raise ValueError("blank or nearly uniform image")
    return extension


if __name__ == "__main__":
    paths = sys.argv[1:]
    if paths[:1] == ["--format"]:
        print(photo_extension(paths[1]))
    else:
        failed = False
        for name in paths:
            path = Path(name)
            try:
                if path.suffix != "." + photo_extension(path):
                    raise ValueError("filename extension does not match image format")
            except (OSError, ValueError, SyntaxError) as error:
                print(f"{path}: {error}", file=sys.stderr)
                failed = True
        sys.exit(int(failed))
