"""Remake the hero stills shown while the 3D loads (web/src/assets/hero-phone.webp, hero-desktop.webp).
Run after changing the model, light or first camera shot:
  cd web && npm run build && npx vite preview --port 4173   (leave it running)
  python3 tools/hero-still/capture.py                       (needs: pip install playwright pillow, playwright install chromium)
Then build again."""
import io, pathlib
from PIL import Image
from playwright.sync_api import sync_playwright

OUT = pathlib.Path(__file__).resolve().parents[2] / "web/src/assets"
CSS = ("body *{visibility:hidden!important}.scene-bg,.scene-bg *{visibility:visible!important}"
       "[data-three-noise-overlay]{display:none!important}")
with sync_playwright() as p:
    b = p.chromium.launch(args=["--use-gl=angle", "--ignore-gpu-blocklist"])
    for name, w, h, scale in (("phone", 640, 900, 1.5), ("desktop", 1920, 900, 1)):
        g = b.new_context(viewport=dict(width=w, height=h), device_scale_factor=scale).new_page()
        g.goto("http://localhost:4173/")
        g.wait_for_function("!document.querySelector('.loading-screen')", timeout=180000)
        g.add_style_tag(content=CSS)
        g.wait_for_timeout(3000)
        shot = Image.open(io.BytesIO(g.screenshot(timeout=120000))).convert("RGB")
        shot.save(OUT / f"hero-{name}.webp", quality=80, method=6)
        print("saved", name, shot.size)
