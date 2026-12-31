# El gato asomando de un surco. Lo llama icono.js, que le pasa el dibujo del gato.
import io, os, sys
from PIL import Image, ImageDraw
gato = Image.open(io.BytesIO(sys.stdin.buffer.read())).convert('RGBA')
gato = gato.crop(gato.getbbox()).crop((0, 0, 44, 33))
N = 72  # rejilla de píxeles gordos; Android enseña más o menos los 48 del centro
f = Image.new('RGBA', (N, N)); d = ImageDraw.Draw(f)
f.alpha_composite(gato, ((N - gato.width) // 2 + 4, 17))
T = 48
d.rectangle((0, T, N, N), fill='#5a2c1c')
for x in range(-2, N, 8):
    d.rectangle((x, T - 1, x + 5, T), fill='#8a4a2c'); d.rectangle((x + 1, T - 2, x + 4, T - 2), fill='#a8623a')
    d.rectangle((x + 2, T + 4, x + 5, T + 5), fill='#7a3e26'); d.rectangle((x - 2, T + 9, x + 1, T + 10), fill='#7a3e26')
d.line((0, T + 1, N, T + 1), fill='#3a1810')
res = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../android/app/src/main/res')
lleno = Image.new('RGBA', (N, N), '#7ACCF0'); lleno.alpha_composite(f)
centro = lleno.crop((12, 12, 60, 60))
def baja(im, n):
    return im.resize((im.width * 12, im.height * 12), Image.NEAREST).resize((n, n), Image.LANCZOS)
def recorta(im, forma):
    n = im.width; m = Image.new('L', (n * 4, n * 4)); q = ImageDraw.Draw(m); c = (0, 0, n * 4 - 1, n * 4 - 1)
    q.ellipse(c, fill=255) if forma == 'round' else q.rounded_rectangle(c, n * .8, fill=255)
    im.putalpha(m.resize((n, n), Image.LANCZOS)); return im
for k, e in {'mdpi': 1, 'hdpi': 1.5, 'xhdpi': 2, 'xxhdpi': 3, 'xxxhdpi': 4}.items():
    c = f'{res}/mipmap-{k}/ic_launcher'
    baja(f, int(108 * e)).save(c + '_foreground.png'); n = int(48 * e)
    recorta(baja(centro, n), '').save(c + '.png'); recorta(baja(centro, n), 'round').save(c + '_round.png')
