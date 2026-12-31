# Convierte las piezas de generar.js en los WebP de www/img.
import json,os,sys
from PIL import Image
E=sys.argv[1];S=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','www','img');os.makedirs(S,exist_ok=True)
L=('dia','tarde','noche');M=json.load(open(E+'/granja/dia/medidas.json'))
# Todas las piezas en una lámina por luz, con los mismos huecos en las tres
x=y=alto=0;W=2048
for m in sorted(M['muebles'],key=lambda m:-m['c'][3]):
    w,h=m['c'][2]*2,m['c'][3]*2
    if x+w+2>W:x=0;y+=alto+2;alto=0
    m['p']=[x,y];x+=w+2;alto=max(alto,h)
for l in L:
    A=lambda n:Image.open(f'{E}/granja/{l}/{n}.png').convert('RGBA')
    A('suelo').convert('RGB').save(f'{S}/suelo-{l}.webp',quality=80,method=6)
    t=Image.new('RGBA',(W,y+alto))
    for m in M['muebles']:t.paste(A(m['n']),tuple(m['p']))
    t.save(f'{S}/piezas-{l}.webp',quality=88,method=6)
    Image.open(f'{E}/entrada/{l}/fondo.png').convert('RGB').save(f'{S}/entrada-{l}.webp',quality=82,method=6)
json.dump(M,open(S+'/medidas.json','w'),separators=(',',':'));print('lámina',W,y+alto)
