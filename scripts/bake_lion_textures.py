import os
import sys
from collections import deque
import numpy as np
from PIL import Image, ImageFilter


def remove_outer_black_bfs(im: Image.Image) -> tuple[Image.Image, np.ndarray]:
    """
    Remove ONLY pure-black pixels connected to the image perimeter via 4-neighbor BFS.
    Interior dark details (mouth cavity, nostrils, pupils, chin shadow) remain 100% solid.
    """
    arr = np.asarray(im.convert("RGB"), dtype=np.float32) / 255.0
    rgb_u8 = (arr * 255.0).astype(np.uint8)
    h, w, _ = rgb_u8.shape

    mx = np.max(rgb_u8, axis=2)
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    # Tight outer perimeter check + shield inner sculpted mane radius so dark cast-bronze shadow grooves stay 100% solid
    inner_ellipse = (((xx - w * 0.50) / (w * 0.25)) ** 2 + ((yy - h * 0.50) / (h * 0.27)) ** 2) <= 1.0
    bg_candidate = (mx <= 10) & (~inner_ellipse)

    visited = np.zeros((h, w), dtype=bool)
    q = deque()

    for x in range(w):
        if bg_candidate[0, x]:
            visited[0, x] = True
            q.append((0, x))
        if bg_candidate[h - 1, x] and not visited[h - 1, x]:
            visited[h - 1, x] = True
            q.append((h - 1, x))
    for y in range(h):
        if bg_candidate[y, 0] and not visited[y, 0]:
            visited[y, 0] = True
            q.append((y, 0))
        if bg_candidate[y, w - 1] and not visited[y, w - 1]:
            visited[y, w - 1] = True
            q.append((y, w - 1))

    while q:
        cy, cx = q.popleft()
        for dy, dx in ((-1, 0), (1, 0), (0, -1), (0, 1)):
            ny, nx = cy + dy, cx + dx
            if 0 <= ny < h and 0 <= nx < w and not visited[ny, nx] and bg_candidate[ny, nx]:
                visited[ny, nx] = True
                q.append((ny, nx))

    alpha = np.where(visited, 0.0, 1.0).astype(np.float32)

    # Anti-alias exterior silhouette boundary smoothly while keeping interior completely opaque
    alpha_img = Image.fromarray((alpha * 255).astype(np.uint8), mode="L")
    alpha_eroded = alpha_img.filter(ImageFilter.MinFilter(3))
    alpha_feathered = alpha_eroded.filter(ImageFilter.GaussianBlur(radius=1.1))
    alpha_clean = np.asarray(alpha_feathered, dtype=np.float32) / 255.0
    # Guarantee strict 0 far outside and 1 inside core interior
    alpha_clean = np.clip((alpha_clean - 0.12) / 0.78, 0.0, 1.0)

    rgba = np.dstack([
        rgb_u8,
        (alpha_clean * 255.0).astype(np.uint8),
    ])
    return Image.fromarray(rgba, mode="RGBA"), alpha_clean


def bake_lion_texture_set(closed_path: str, roar_path: str, out_dir: str):
    os.makedirs(out_dir, exist_ok=True)
    closed_img = Image.open(closed_path).convert("RGB")
    roar_img = Image.open(roar_path).convert("RGB")

    def normalize_square(im: Image.Image, size: int = 1024) -> Image.Image:
        w, h = im.size
        side = min(w, h)
        left = (w - side) // 2
        top = (h - side) // 2
        cropped = im.crop((left, top, left + side, top + side))
        return cropped.resize((size, size), Image.Resampling.LANCZOS)

    c_sq = normalize_square(closed_img, 1024)
    r_sq = normalize_square(roar_img, 1024)

    c_rgba, c_alpha = remove_outer_black_bfs(c_sq)
    r_rgba, r_alpha = remove_outer_black_bfs(r_sq)

    c_rgba.save(os.path.join(out_dir, "lion-albedo.png"))
    r_rgba.save(os.path.join(out_dir, "lion-roar-albedo.png"))

    # Smooth sculptural multi-scale anatomical relief from roaring sculpture (dominant hero map)
    arr = np.asarray(r_sq, dtype=np.float32) / 255.0
    luma = 0.299 * arr[:, :, 0] + 0.587 * arr[:, :, 1] + 0.114 * arr[:, :, 2]
    h, w = luma.shape
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)

    # Smooth spherical skull dome + protruding brow & snout bridge
    face_r = np.sqrt(((xx - w * 0.50) / (w * 0.29)) ** 2 + ((yy - h * 0.50) / (h * 0.31)) ** 2)
    macro_dome = np.clip(1.0 - face_r * face_r, 0.0, 1.0) ** 0.72

    snout_r = np.sqrt(((xx - w * 0.50) / (w * 0.115)) ** 2 + ((yy - h * 0.52) / (h * 0.145)) ** 2)
    snout_dome = np.clip(1.0 - snout_r * snout_r, 0.0, 1.0) ** 1.15

    luma_img = Image.fromarray((np.clip(luma, 0.0, 1.0) * 255).astype(np.uint8), mode="L")
    luma_broad = np.asarray(luma_img.filter(ImageFilter.GaussianBlur(radius=6.0)), dtype=np.float32) / 255.0
    luma_mid = np.asarray(luma_img.filter(ImageFilter.GaussianBlur(radius=2.2)), dtype=np.float32) / 255.0

    combined_alpha = np.maximum(r_alpha, c_alpha)
    depth = (0.44 * macro_dome + 0.24 * snout_dome + 0.22 * luma_broad + 0.18 * luma_mid) * combined_alpha
    depth = np.clip(depth, 0.0, 1.0)
    depth_img = Image.fromarray((depth * 255).astype(np.uint8), mode="L").filter(ImageFilter.GaussianBlur(radius=1.8))
    depth_arr = np.asarray(depth_img, dtype=np.float32) / 255.0
    depth_img.save(os.path.join(out_dir, "lion-depth.png"))

    # Balanced silky cast-bronze Sobel normal map (no noisy micro-blotches)
    detail_height = np.clip(depth_arr * 0.68 + luma_mid * combined_alpha * 0.36, 0.0, 1.0)
    gy, gx = np.gradient(detail_height)
    strength = 4.8
    nx = -gx * strength
    ny = gy * strength
    nz = np.ones_like(detail_height)
    norm_len = np.sqrt(nx * nx + ny * ny + nz * nz) + 1e-6
    nx /= norm_len
    ny /= norm_len
    nz /= norm_len

    normal_rgb = np.dstack([
        ((nx * 0.5 + 0.5) * 255).astype(np.uint8),
        ((ny * 0.5 + 0.5) * 255).astype(np.uint8),
        ((nz * 0.5 + 0.5) * 255).astype(np.uint8),
    ])
    Image.fromarray(normal_rgb, mode="RGB").save(os.path.join(out_dir, "lion-normal.png"))

    # Burnished specular ridges (0.22) + satin castbronze recesses (0.58)
    rough = np.clip(0.58 - luma_mid * 0.36, 0.22, 0.62)
    Image.fromarray((rough * 255).astype(np.uint8), mode="L").save(
        os.path.join(out_dir, "lion-roughness.png")
    )
    print("Baked surgical BFS flood-fill lion PBR textures:", out_dir)


if __name__ == "__main__":
    bake_lion_texture_set(sys.argv[1], sys.argv[2], sys.argv[3])
