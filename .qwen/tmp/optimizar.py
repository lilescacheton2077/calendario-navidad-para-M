import glob
import os
import subprocess
import sys

BASE = r"C:\Users\oxavi\Desktop\Nueva carpeta\fotos"
OUT = os.path.join(BASE, "opt")
os.makedirs(OUT, exist_ok=True)

FF = "ffmpeg"
created = []


def run(args):
    subprocess.run([FF, "-hide_banner", "-loglevel", "error", "-y"] + args,
                   check=True)


def size_kb(path):
    return os.path.getsize(path) / 1024


images = [p for p in glob.glob(os.path.join(BASE, "*"))
          if p.lower().endswith((".jpg", ".jpeg", ".png"))
          and not os.path.basename(p).startswith(".trashed-")]

for src in sorted(images):
    name = os.path.splitext(os.path.basename(src))[0] + ".jpg"
    dst = os.path.join(OUT, name)
    if os.path.exists(dst) and os.path.getmtime(dst) >= os.path.getmtime(src):
        continue
    run(["-i", src,
         "-vf", "scale=w='min(1000,iw)':h='min(1000,ih)':force_original_aspect_ratio=decrease:flags=lanczos",
         "-q:v", "4", "-map_metadata", "-1", "-pix_fmt", "yuvj420p", dst])
    print(f"{os.path.basename(src):55s} {size_kb(src):9.0f} KB -> {size_kb(dst):7.0f} KB")
    created.append(dst)

videos = [p for p in glob.glob(os.path.join(BASE, "*"))
          if p.lower().endswith(".mp4") and os.path.getsize(p) > 1_500_000]

for src in sorted(videos):
    name = os.path.basename(src)
    dst = os.path.join(OUT, name)
    poster = os.path.join(OUT, "poster-" + os.path.splitext(name)[0] + ".jpg")
    if not os.path.exists(dst):
        run(["-i", src,
             "-vf", "scale=-2:'min(1280,ih)'",
             "-c:v", "libx264", "-preset", "medium", "-crf", "26",
             "-profile:v", "main", "-pix_fmt", "yuv420p",
             "-c:a", "aac", "-b:a", "96k", "-movflags", "+faststart", dst])
        print(f"{name:55s} {size_kb(src):9.0f} KB -> {size_kb(dst):7.0f} KB")
        created.append(dst)
    if not os.path.exists(poster):
        run(["-ss", "0.5", "-i", src, "-frames:v", "1",
             "-vf", "scale=w='min(700,iw)':h=-2", "-q:v", "5", "-map_metadata", "-1", poster])
        created.append(poster)

print("\nTotal generado:", len(created), "archivos")
