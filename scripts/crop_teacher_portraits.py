import os
from PIL import Image

src_dir = r"C:\Users\npmin\Downloads\Sitemap EPath.xlsx (1)\Hình Profile GV"
out_dir = r"C:\Users\npmin\.gemini\antigravity\brain\420729d4-8aa2-4149-ad50-6092033963cb\scratch\crops"
os.makedirs(out_dir, exist_ok=True)

# 1. Việt Đặng: 1204 x 1280
img_vd = Image.open(os.path.join(src_dir, "Việt Đặng.jpg"))
w, h = img_vd.size
# 4:5 aspect ratio -> width = int(h * 4 / 5) = 1024
target_w = 1024
x1 = (w - target_w) // 2
crop_vd = img_vd.crop((x1, 0, x1 + target_w, h)).resize((800, 1000), Image.Resampling.LANCZOS)
crop_vd.save(os.path.join(out_dir, "viet-dang.jpg"), quality=95)
print("Việt Đặng cropped:", crop_vd.size)

# 2. Trần Xuân Quốc: 1200 x 1800 -> head is at top (y=227..742)
img_txq = Image.open(os.path.join(src_dir, "Trần Xuân Quốc IELTS.jpg"))
w, h = img_txq.size
# 4:5 aspect ratio -> height = int(w * 5 / 4) = 1500
crop_txq = img_txq.crop((0, 0, 1200, 1500)).resize((800, 1000), Image.Resampling.LANCZOS)
crop_txq.save(os.path.join(out_dir, "tran-xuan-quoc.jpg"), quality=95)
print("Trần Xuân Quốc cropped:", crop_txq.size)

# 3. Lois Abigail Malvar: 1122 x 1402
img_lois = Image.open(os.path.join(src_dir, "Lois Abigail Malvar.png"))
w, h = img_lois.size
target_h = int(w * 5 / 4) # 1402 is already ~1122 * 5/4
crop_lois = img_lois.crop((0, 0, w, int(w * 5 / 4))).resize((800, 1000), Image.Resampling.LANCZOS)
crop_lois.save(os.path.join(out_dir, "lois-abigail-malvar.png"))
print("Lois Abigail Malvar cropped:", crop_lois.size)

# 4. Thư Huỳnh: 854 x 1280, face is at [176, 129, 157, 157]
img_th = Image.open(os.path.join(src_dir, "Thư Huỳnh.jpg"))
w, h = img_th.size
# We want a portrait of her from head to upper torso
# face center ~ (254, 207). Let's take width ~ 460, height ~ 575 (ratio 4:5)
crop_w = 460
crop_h = int(crop_w * 5 / 4) # 575
cx, cy = 254, 220
x1 = max(0, cx - crop_w // 2)
y1 = max(0, cy - int(crop_h * 0.35)) # ~18px headroom above face
x2 = x1 + crop_w
y2 = y1 + crop_h
crop_th = img_th.crop((x1, y1, x2, y2)).resize((800, 1000), Image.Resampling.LANCZOS)
crop_th.save(os.path.join(out_dir, "thu-huynh.jpg"), quality=95)
print("Thư Huỳnh cropped:", crop_th.size, f"from box ({x1}, {y1}, {x2}, {y2})")
