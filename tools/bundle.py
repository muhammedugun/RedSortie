#!/usr/bin/env python3
"""index.html + css/ + js/ dosyalarını tek bir HTML dosyasına birleştirir.
Kullanım:  python3 tools/bundle.py [çıktı_yolu]     (varsayılan: dist/red_sortie.html)
Her yerel .js dosyası ayrı <script> bloğu olarak gömülür (tarayıcı davranışı birebir aynı kalır)."""
import re, sys, os
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
out = sys.argv[1] if len(sys.argv) > 1 else os.path.join(root, 'dist', 'red_sortie.html')
read = lambda p: open(os.path.join(root, p), encoding='utf-8').read().rstrip('\n')
html = open(os.path.join(root, 'index.html'), encoding='utf-8').read()
html = re.sub(r'<link rel="stylesheet" href="(css/[^"]+)">', lambda m: '<style>\n' + read(m.group(1)) + '\n</style>', html)
html = re.sub(r'<script src="(js/[^"]+)"></script>', lambda m: '<script>' + read(m.group(1)) + '\n</script>', html)
os.makedirs(os.path.dirname(out), exist_ok=True)
open(out, 'w', encoding='utf-8').write(html)
print('yazıldı:', out, round(len(html.encode('utf-8')) / 1e6, 2), 'MB')
