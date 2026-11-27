"""데스크톱 펫 빌드 결과물을 토이박스 사이트(public/)로 복사하고 웹용 이미지를 만듦.

사용: python scripts/prepare_assets.py   (desktop_pet 을 다시 빌드한 뒤 실행)
-> public/downloads/DesktopPets.exe, public/toys/desktop-pet/*, data/desktop-pet.build.json
"""
import hashlib
import json
import os
import runpy
import shutil
import sys
import time

from PIL import Image

SITE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PET = os.path.join(os.path.dirname(SITE), "desktop_pet")
OUT = os.path.join(SITE, "public", "toys", "desktop-pet")
DL = os.path.join(SITE, "public", "downloads")
os.makedirs(OUT, exist_ok=True)
os.makedirs(DL, exist_ok=True)

# 1) 실행 파일 + 해시
exe = os.path.join(PET, "dist", "DesktopPets.exe")
shutil.copy2(exe, os.path.join(DL, "DesktopPets.exe"))
h = hashlib.sha256(open(exe, "rb").read()).hexdigest().upper()
size = os.path.getsize(exe)
built = time.strftime("%Y-%m-%d", time.localtime(os.path.getmtime(exe)))

# 2) 광고 영상 + 포스터
shutil.copy2(os.path.join(PET, "ad", "desktop_pet_ad.mp4"), os.path.join(OUT, "promo.mp4"))
stills = os.path.join(PET, "ad", "stills")
shots = [("scene1_80", "hello", "바탕화면에 친구들이 떨어져서 인사해요"),
         ("scene2_80", "climb", "창 위를 걷고 벽을 타요"),
         ("scene3_80", "grow", "간식을 주면 쑥쑥 자라요"),
         ("scene4_80", "battle", "곡예도 하고 한판 승부도!"),
         ("scene5_80", "work", "뽀모도로·할 일·알림까지 든든한 비서"),
         ("scene6_80", "lineup", "16명의 친구 중에서 골라요")]
for src, name, _ in shots:
    im = Image.open(os.path.join(stills, src + ".png")).convert("RGB")
    im.resize((540, 960), Image.LANCZOS).save(os.path.join(OUT, f"{name}.webp"), quality=86)
Image.open(os.path.join(stills, "scene1_80.png")).convert("RGB").resize((540, 960), Image.LANCZOS) \
    .save(os.path.join(OUT, "poster.webp"), quality=86)

# 3) 아이콘 (앱 트레이 아이콘과 같은 그림) + 링크 미리보기 이미지
sys.path.insert(0, PET)
pet = runpy.run_path(os.path.join(PET, "pet.pyw"), run_name="site")
icon = pet["tray_icon_image"](256)
icon.save(os.path.join(OUT, "icon.png"))
icon.resize((64, 64), Image.LANCZOS).save(os.path.join(SITE, "app", "icon.png"))
og = Image.new("RGB", (1200, 630), (236, 226, 255))
lineup = Image.open(os.path.join(stills, "scene6_80.png")).convert("RGB")
crop = lineup.crop((0, 1150, 1080, 1420)).resize((1200, 300), Image.LANCZOS)
og.paste(crop, (0, 330))
og.paste(icon.resize((200, 200), Image.LANCZOS), (80, 70), icon.resize((200, 200), Image.LANCZOS))
og.save(os.path.join(SITE, "public", "og.png"))

json.dump({"size": size, "sha256": h, "built": built,
           "screenshots": [{"src": f"/toys/desktop-pet/{n}.webp", "caption": c} for _, n, c in shots]},
          open(os.path.join(SITE, "data", "desktop-pet.build.json"), "w", encoding="utf-8"),
          ensure_ascii=False, indent=2)
print(f"exe {size / 1024 / 1024:.1f}MB sha256 {h[:16]}… built {built}")
