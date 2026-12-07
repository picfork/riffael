# ponytail: 标题里的 12 写死了，作品数变了要重跑。分享图（中英各一张）和位图图标。用法：python3 -I og.py <repo>
import sys
from PIL import Image, ImageDraw, ImageFont
R = sys.argv[1]
def ok(L, C, h):  # oklch -> sRGB
    import math
    a, b = C*math.cos(math.radians(h)), C*math.sin(math.radians(h))
    l_, m_, s_ = L+0.3963377774*a+0.2158037573*b, L-0.1055613458*a-0.0638541728*b, L-0.0894841775*a-1.2914855480*b
    l, m, s = l_**3, m_**3, s_**3
    rgb = (4.0767416621*l-3.3077115913*m+0.2309699292*s, -1.2684380046*l+2.6097574011*m-0.3413193965*s, -0.0041960863*l-0.7034186147*m+1.7076147010*s)
    f = lambda x: 12.92*x if x <= 0.0031308 else 1.055*x**(1/2.4)-0.055
    return tuple(round(max(0, min(1, f(x)))*255) for x in rgb)
PAPER, INK, INK2, RED, RED_INK = ok(.965,.009,85), ok(.21,.012,60), ok(.38,.012,60), ok(.55,.19,32), ok(.98,.005,85)
fs = R+'/node_modules/@fontsource/sofia-sans-extra-condensed/files/sofia-sans-extra-condensed-latin-'
disp, disp5 = fs+'300-normal.woff', fs+'500-normal.woff'
cjk = '/System/Library/Fonts/Hiragino Sans GB.ttc'
serif = '/System/Library/Fonts/Supplemental/Georgia.ttf'
portrait = Image.open(R+'/src/assets/portrait.jpg').convert('RGB')
pw = round(630*portrait.width/portrait.height)
portrait = portrait.resize((pw, 630), Image.LANCZOS)
def seal(size):
    im = Image.new('RGB', (size, size), RED); d = ImageDraw.Draw(im)
    f = ImageFont.truetype(serif, round(size*0.72))
    d.text((size/2, size*0.54), 'R', font=f, fill=RED_INK, anchor='mm'); return im
for lang, sub in (('zh', '一人公司，Build in Public'), ('en', 'One-person company, building in public')):
    im = Image.new('RGB', (1200, 630), PAPER); d = ImageDraw.Draw(im)
    im.paste(portrait, (1200-pw, 0))
    x = 64
    im.paste(seal(44), (x, 56)); d.text((x+60, 78), 'Riffael', font=ImageFont.truetype(disp5, 44), fill=INK, anchor='lm')
    big = ImageFont.truetype(disp, 116)
    d.text((x, 190), 'ONE PERSON.', font=big, fill=INK)
    d.text((x, 310), '12', font=big, fill=RED)
    d.text((x+d.textlength('12 ', font=big), 310), 'LIVE PRODUCTS.', font=big, fill=INK)
    sf = ImageFont.truetype(cjk if lang == 'zh' else R+'/node_modules/@fontsource/barlow/files/barlow-latin-500-normal.woff', 30)
    d.text((x, 520), sub, font=sf, fill=INK2)
    d.text((x, 562), 'riffael.com', font=ImageFont.truetype(disp5, 30), fill=RED)
    im.save(f'{R}/public/og-{lang}.jpg', quality=86, optimize=True)
seal(180).save(R+'/public/apple-touch-icon.png')
seal(48).save(R+'/public/favicon.ico', sizes=[(16, 16), (32, 32), (48, 48)])
