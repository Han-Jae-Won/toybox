"""데스크톱 펫 빌드 결과물을 토이박스 사이트(public/)로 복사하고 웹용 이미지를 만듦.

사용: python scripts/prepare_assets.py   (desktop_pet 을 다시 빌드한 뒤 실행)
-> public/downloads/DesktopPets.zip, public/toys/desktop-pet/*, data/desktop-pet.build.json
"""
import hashlib
import json
import os
import shutil
import sys
import time
import zipfile

from PIL import Image, ImageDraw, ImageFont

SITE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PET = os.path.join(os.path.dirname(SITE), "desktop_pet")
OUT = os.path.join(SITE, "public", "toys", "desktop-pet")
DL = os.path.join(SITE, "public", "downloads")
os.makedirs(OUT, exist_ok=True)
os.makedirs(DL, exist_ok=True)

# 1) 실행 파일 zip 압축 + 해시
exe = os.path.join(PET, "dist", "DesktopPets.exe")
zip_path = os.path.join(DL, "DesktopPets.zip")
notice = os.path.join(PET, "NOTICE.md")
with zipfile.ZipFile(zip_path, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=6) as zf:
    zf.write(exe, "DesktopPets.exe")
    if os.path.exists(notice):
        zf.write(notice, "NOTICE.md")
old_exe = os.path.join(DL, "DesktopPets.exe")
if os.path.exists(old_exe):
    os.remove(old_exe)
h = hashlib.sha256(open(zip_path, "rb").read()).hexdigest().upper()
size = os.path.getsize(zip_path)
built = time.strftime("%Y-%m-%d", time.localtime(os.path.getmtime(exe)))

# 2) 광고 영상 + 포스터
shutil.copy2(os.path.join(PET, "ad", "desktop_pet_ad.mp4"), os.path.join(OUT, "promo.mp4"))
stills = os.path.join(PET, "ad", "stills")
shots = [("scene1_85", "hello", "바탕화면에 친구들이 찾아와 인사해요"),
         ("scene2_85", "sticky", "바탕화면 포스트잇 · 할 일·메모 양방향 연동"),
         ("scene3_85", "split", "멀티 모니터 이동 + 화면 2·3·4분할"),
         ("scene4_85", "chatbot", "오프라인 슈퍼 비서 챗봇 + 로컬 AI"),
         ("scene5_85", "work", "영역 캡처·한글 OCR + 뽀모도로 집중 타이머"),
         ("scene6_85", "lineup", "8개 캐릭터 그룹과 30회 무료 체험")]
for src, name, _ in shots:
    im = Image.open(os.path.join(stills, src + ".png")).convert("RGB")
    im.resize((540, 960), Image.LANCZOS).save(os.path.join(OUT, f"{name}.webp"), quality=86)
Image.open(os.path.join(stills, "scene1_85.png")).convert("RGB").resize((540, 960), Image.LANCZOS) \
    .save(os.path.join(OUT, "poster.webp"), quality=86)

# 2-1) 캐릭터 그룹 소개 그림 (그룹마다 한 줄, 실제 캐릭터 그림으로)
CHARS = os.path.join(PET, "chars")
BOLD = r"C:\Windows\Fonts\malgunbd.ttf"
groups = json.load(open(os.path.join(CHARS, "groups.json"), encoding="utf-8"))
pics = []
for g in groups:
    folder = os.path.join(CHARS, g["dir"])
    pics.append((g["name"], sorted(os.path.join(folder, f) for f in os.listdir(folder) if f.endswith(".png"))))
total = sum(len(files) for _, files in pics)
img = Image.new("RGB", (540, 960))
d = ImageDraw.Draw(img)
for y in range(960):
    t = y / 959
    d.line((0, y, 540, y), fill=tuple(round(a + (b - a) * t) for a, b in zip((186, 214, 255), (255, 214, 232))))
d.text((270, 62), f"{len(pics)}그룹 · {total}명의 친구", font=ImageFont.truetype(BOLD, 44), fill="white",
       anchor="mm", stroke_width=5, stroke_fill=(60, 45, 40))
top, row = 112, (960 - 112 - 16) / len(pics)
label = ImageFont.truetype(BOLD, 18)
for i, (name, files) in enumerate(pics):
    y = top + i * row
    d.rounded_rectangle((16, y, 524, y + row - 8), 18, fill=(255, 252, 255))
    d.text((30, y + 8), name, font=label, fill=(90, 75, 120))
    step = len(files) / 6
    for k in range(6):
        c = Image.open(files[int(k * step)]).convert("RGBA")
        c.thumbnail((74, 62), Image.LANCZOS)
        img.paste(c, (round(62 + k * 83 - c.width / 2), round(y + row - 12 - c.height)), c)
img.save(os.path.join(OUT, "groups.webp"), quality=88)
old = os.path.join(OUT, "grow.webp")       # 간식 주기가 없어져서 더는 쓰지 않음
if os.path.exists(old):
    os.remove(old)
shots.insert(1, ("", "groups", f"{len(pics)}가지 그룹, {total}명의 친구"))

# 3) 아이콘 (앱 트레이 아이콘과 같은 그림) + 링크 미리보기 이미지
sys.path.insert(0, PET)
import art  # noqa: E402
icon = art.tray_icon_image(256)
icon.save(os.path.join(OUT, "icon.png"))
icon.resize((64, 64), Image.LANCZOS).save(os.path.join(SITE, "app", "icon.png"))
og = Image.new("RGB", (1200, 630), (236, 226, 255))
lineup = Image.open(os.path.join(stills, "scene6_85.png")).convert("RGB")
crop = lineup.crop((0, 1150, 1080, 1420)).resize((1200, 300), Image.LANCZOS)
og.paste(crop, (0, 330))
og.paste(icon.resize((200, 200), Image.LANCZOS), (80, 70), icon.resize((200, 200), Image.LANCZOS))
og.save(os.path.join(SITE, "public", "og.png"))

json.dump({"size": size, "sha256": h, "built": built,
           "screenshots": [{"src": f"/toys/desktop-pet/{n}.webp", "caption": c} for _, n, c in shots]},
          open(os.path.join(SITE, "data", "desktop-pet.build.json"), "w", encoding="utf-8"),
          ensure_ascii=False, indent=2)
print(f"zip {size / 1024 / 1024:.1f}MB sha256 {h[:16]}… built {built}")
