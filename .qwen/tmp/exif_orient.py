import sys, struct, glob, os

def orientation(path):
    with open(path, 'rb') as f:
        data = f.read(200000)
    if data[:2] != b'\xff\xd8':
        return None
    i = 2
    while i < len(data) - 4:
        if data[i] != 0xFF:
            i += 1
            continue
        marker = data[i + 1]
        if marker in (0xD8, 0xD9) or 0xD0 <= marker <= 0xD7:
            i += 2
            continue
        seglen = struct.unpack('>H', data[i + 2:i + 4])[0]
        seg = data[i + 4:i + 2 + seglen]
        if marker == 0xE1 and seg[:6] == b'Exif\x00\x00':
            tiff = seg[6:]
            endian = '<' if tiff[:2] == b'II' else '>'
            offset = struct.unpack(endian + 'I', tiff[4:8])[0]
            ifd = tiff[offset:]
            count = struct.unpack(endian + 'H', ifd[:2])[0]
            for n in range(count):
                e = ifd[2 + n * 12: 14 + n * 12]
                tag, typ, cnt = struct.unpack(endian + 'HHI', e[:8])
                if tag == 0x0112:
                    return struct.unpack(endian + 'H', e[8:10])[0]
            return 1
        i += 2 + seglen
    return None

for p in sorted(glob.glob(sys.argv[1])):
    print(os.path.basename(p), '->', orientation(p))
