# -*- coding: utf-8 -*-
"""生成项目本地图片素材：8 张车源 SVG 图、8 个品牌 SVG 图标、logo。"""
import os
BASE = os.path.join(os.path.dirname(__file__), '..', 'public', 'images')
os.makedirs(BASE, exist_ok=True)

car_colors = [
    ('#2b5f9e', '#1c3f6b'), ('#1f1f22', '#0d0d0f'), ('#9b1c1c', '#6b1010'),
    ('#2c3e50', '#1a252f'), ('#c8cdd2', '#9da4ab'), ('#1e6b4f', '#124733'),
    ('#2c6fa8', '#1b4d75'), ('#b8860b', '#8a6508'),
]

def car_svg(i, body, dark):
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="720" height="460" viewBox="0 0 720 460">
<defs>
<linearGradient id="bg{i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef3f8"/><stop offset="1" stop-color="#dbe3ec"/></linearGradient>
<linearGradient id="body{i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{body}"/><stop offset="1" stop-color="{dark}"/></linearGradient>
<linearGradient id="glass{i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#cfe6f5"/><stop offset="1" stop-color="#7fa8c4"/></linearGradient>
</defs>
<rect width="720" height="460" fill="url(#bg{i})"/>
<ellipse cx="360" cy="352" rx="272" ry="30" fill="#aab6c4" opacity="0.5"/>
<path d="M96 274 Q112 216 186 206 L248 154 Q272 132 318 130 L452 130 Q496 132 522 158 L576 210 Q646 222 654 274 L654 320 Q654 336 638 336 L112 336 Q96 336 96 320 Z" fill="url(#body{i})"/>
<path d="M258 160 Q276 142 320 142 L444 142 Q480 144 500 166 L538 206 L220 206 Z" fill="url(#glass{i})"/>
<path d="M366 142 L366 206" stroke="{dark}" stroke-width="6"/>
<rect x="96" y="266" width="558" height="12" fill="#ffffff" opacity="0.18"/>
<circle cx="214" cy="332" r="46" fill="#1a1a1c"/><circle cx="214" cy="332" r="26" fill="#c9d1d9"/><circle cx="214" cy="332" r="10" fill="#7b8794"/>
<circle cx="536" cy="332" r="46" fill="#1a1a1c"/><circle cx="536" cy="332" r="26" fill="#c9d1d9"/><circle cx="536" cy="332" r="10" fill="#7b8794"/>
<rect x="628" y="238" width="26" height="14" rx="5" fill="#ffe9a8"/>
<rect x="100" y="240" width="20" height="12" rx="4" fill="#ff6b6b"/>
</svg>'''

def brand_svg(i, name):
    colors = ['#f26522','#1c69d4','#00a1d6','#005bab','#d92828','#1e6b4f','#b81c22','#e31937']
    c = colors[i % len(colors)]
    ch = name[0]
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120">
<circle cx="60" cy="60" r="54" fill="#ffffff" stroke="{c}" stroke-width="4"/>
<circle cx="60" cy="60" r="44" fill="{c}" opacity="0.10"/>
<text x="60" y="76" font-size="46" font-family="Microsoft YaHei, sans-serif" font-weight="bold" fill="{c}" text-anchor="middle">{ch}</text>
</svg>'''

for i in range(8):
    with open(os.path.join(BASE, f'car-{i+1}.svg'), 'w', encoding='utf-8') as f:
        f.write(car_svg(i + 1, *car_colors[i]))

brands = ['奥迪','宝马','奔驰','大众','丰田','本田','比亚迪','特斯拉']
for i, b in enumerate(brands):
    with open(os.path.join(BASE, f'brand-{i+1}.svg'), 'w', encoding='utf-8') as f:
        f.write(brand_svg(i, b))

logo = '''<svg xmlns="http://www.w3.org/2000/svg" width="180" height="52" viewBox="0 0 180 52">
<rect x="0" y="6" width="40" height="40" rx="10" fill="#f26522"/>
<path d="M10 32 L20 14 L30 32 M15 26 L25 26" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>
<text x="48" y="36" font-size="22" font-family="Microsoft YaHei, sans-serif" font-weight="bold" fill="#f26522">瓜子二手车</text>
</svg>'''
with open(os.path.join(BASE, 'logo.svg'), 'w', encoding='utf-8') as f:
    f.write(logo)

print('generated', len(os.listdir(BASE)), 'images in', BASE)
