import sys
from PIL import Image

# Deterministic palette quantization: fixed 256-colour adaptive palette, no
# dithering, so the same input PNG always yields the same output bytes.
for path in sys.argv[1:]:
    im = Image.open(path).convert('RGB')
    q = im.quantize(colors=256, method=Image.MEDIANCUT, dither=Image.NONE)
    q.save(path, optimize=True)
    print(path, im.size)
