# In bảng giá Petrolimex (chép từ webgia.com) dạng JSON. Tham số: file bản trước, để biết giá tăng hay giảm
import json, re, sys, urllib.request
u = 'https://webgia.com/gia-xang-dau/petrolimex/'
t = urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0'}), timeout=60).read().decode('utf-8', 'replace')
so = lambda s: int(s.replace('.', ''))
ds = [[re.sub(r'<[^>]+>', '', a).strip(), so(b), so(c)] for a, b, c in re.findall(r'<tr><th>(.*?)</th><td[^>]*>([\d.]+)</td><td[^>]*>([\d.]+)</td></tr>', t)]
luc = re.search(r'Cập nhật lúc (\d\d:\d\d):\d\d (\d\d)/(\d\d)/(\d{4})', t)
assert luc and len(ds) >= 3 and all(5000 < x < 200000 for r in ds for x in r[1:]) and any('RON' in r[0] for r in ds), 'Không đọc được bảng giá xăng'
try: cu = json.load(open(sys.argv[1]))
except Exception: cu = {'ds': [], 'doi': ''}
gc = {r[0]: r for r in cu['ds']}
if cu['ds'] and any(r[0] in gc and gc[r[0]][1:3] != r[1:] for r in ds):
    doi = '-'.join(luc.group(4, 3, 2)); ds = [r + gc[r[0]][1:3] if r[0] in gc else r for r in ds]
else: doi = cu.get('doi', ''); ds = [r + gc[r[0]][3:5] if r[0] in gc else r for r in ds]
print(json.dumps({'luc': f'{luc[1]} {luc[2]}/{luc[3]}/{luc[4]}', 'doi': doi, 'ds': ds}, ensure_ascii=False))
