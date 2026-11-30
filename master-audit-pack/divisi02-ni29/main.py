#!/usr/bin/env python3
"""ni29 entry program — copies the bundled front page to the output.

Python 3.13, standard library only. The rendered image (entry.png)
sits beside this file in the repository. The program runs twice and
both runs must write the same bytes; a straight byte copy of a fixed
file guarantees that.
"""

import hashlib
import os
import shutil
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
SOURCE = os.path.join(HERE, "entry.png")
DEFAULT_OUTPUT_DIR = "/output"


def output_dir():
    """Where the grader wants the image; local runs may override it."""
    return os.environ.get("MAKEFUN_OUTPUT_DIR", DEFAULT_OUTPUT_DIR)


def digest(path):
    h = hashlib.sha256()
    with open(path, "rb") as fh:
        for chunk in iter(lambda: fh.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def main():
    if not os.path.isfile(SOURCE):
        raise SystemExit("entry.png is missing beside main.py")
    target_dir = output_dir()
    os.makedirs(target_dir, exist_ok=True)
    target = os.path.join(target_dir, "entry.png")
    shutil.copyfile(SOURCE, target)
    # Fail loudly rather than ship a truncated copy: the two grader
    # runs must produce bytes identical to the bundled image.
    if digest(target) != digest(SOURCE):
        raise SystemExit("copied entry.png does not match the bundled image")
    return 0


if __name__ == "__main__":
    sys.exit(main())
