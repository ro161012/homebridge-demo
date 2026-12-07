import io, json, os, urllib.request
from PIL import Image, ImageDraw, ImageEnhance, ImageOps

ROOT = "assets/textures"
MAP = {
    "tatami": "tatami_mat_borderless",
    "wood": "wood_floor",
    "plank": "wood_floor",
    "cabinet": "japanese_cedar_planks",
    "plaster": "white_stucco",
    "doma": "dirt_floor",
    "grass": "leafy_grass",
    "moss": "forest_ground_04",
    "raked": "raked_dirt",
    "thatch": "thatch_roof_angled",
    "tile": "long_white_tiles",
    "stone": "granite_tile_04",
    "stoneWall": "japanese_stone_wall",
    "counter": "granite_tile_04",
    "fabric": "rough_linen",
    "bamboo": "bamboo_veneer",
    "table": "wood_table",
    "lacquer": "lacquered_cherry_wood",
}
UA = {"User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/131 Safari/537.36"}


def get(url):
    last = None
    for _ in range(3):
        try:
            req = urllib.request.Request(url, headers=UA)
            with urllib.request.urlopen(req, timeout=60) as response:
                return response.read()
        except Exception as exc:
            last = exc
    raise last


def save(image, path, quality):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    image = ImageOps.exif_transpose(image).convert("RGB")
    image.save(path, "JPEG", quality=quality, optimize=True, progressive=True)
    print(f"{path} {image.width}x{image.height} {os.path.getsize(path)//1024}KB", flush=True)


for key, asset in MAP.items():
    data = json.loads(get(f"https://api.polyhaven.com/files/{asset}"))
    diffuse_url = (data.get("Diffuse") or {}).get("1k", {}).get("jpg", {}).get("url")
    normal_url = (data.get("nor_gl") or {}).get("1k", {}).get("jpg", {}).get("url")
    rough_url = (data.get("Rough") or {}).get("1k", {}).get("jpg", {}).get("url")
    if not (diffuse_url and normal_url and rough_url):
        raise SystemExit(f"missing maps for {key} ({asset})")

    diffuse = Image.open(io.BytesIO(get(diffuse_url))).convert("RGB")
    normal = Image.open(io.BytesIO(get(normal_url))).convert("RGB")
    rough = Image.open(io.BytesIO(get(rough_url))).convert("L")

    if key == "tatami":
        weave = diffuse.resize((1024, 1024), Image.LANCZOS).crop((0, 256, 1024, 768))
        mat = Image.new("RGB", (1024, 512))
        mat.paste(weave, (0, 0))
        draw = ImageDraw.Draw(mat)
        border = 26
        draw.rectangle((0, 0, 1024, border), fill=(48, 54, 43))
        draw.rectangle((0, 512 - border, 1024, 512), fill=(48, 54, 43))
        for x in range(0, 1024, 5):
            draw.line((x, 0, x, border), fill=(30, 35, 27), width=1)
            draw.line((x, 512 - border, x, 512), fill=(30, 35, 27), width=1)
        draw.line((0, border, 1024, border), fill=(124, 129, 100), width=2)
        draw.line((0, 512 - border - 2, 1024, 512 - border - 2), fill=(124, 129, 100), width=2)
        save(mat, f"{ROOT}/tatami/diffuse.jpg", 90)
        normal = normal.resize((1024, 1024), Image.LANCZOS).crop((0, 256, 1024, 768)).resize((512, 256), Image.LANCZOS)
        rough = rough.resize((1024, 1024), Image.LANCZOS).crop((0, 256, 1024, 768)).resize((512, 256), Image.LANCZOS)
    else:
        diffuse = diffuse.resize((1024, 1024), Image.LANCZOS)
        if key not in {"wood", "stone", "plaster"}:
            diffuse = ImageEnhance.Color(diffuse).enhance(0.94)
        save(diffuse, f"{ROOT}/{key}/diffuse.jpg", 90 if key == "plaster" else 88)
        normal = normal.resize((512, 512), Image.LANCZOS)
        rough = rough.resize((512, 512), Image.LANCZOS)

    save(normal, f"{ROOT}/{key}/normal.jpg", 90)
    save(rough, f"{ROOT}/{key}/rough.jpg", 82)

print("texture build complete")
