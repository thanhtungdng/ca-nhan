import json, re, urllib.request
u = 'https://portal.vietcombank.com.vn/Usercontrols/TVPortal.TyGia/pXML.aspx'
t = urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0'}), timeout=60).read().decode('utf-8', 'replace')
so = lambda s: float(s.replace(',', '')) if re.search(r'\d', s) else 0
ds = {m[0]: [so(x) for x in m[1:]] for m in re.findall(r'CurrencyCode="([A-Z]{3})"[^>]*?Buy="([^"]*)"\s+Transfer="([^"]*)"\s+Sell="([^"]*)"', t)}
luc = re.search(r'<DateTime>([^<]+)', t)
assert luc and ds.get('USD', [0, 0, 0])[2] > 0, 'Không đọc được bảng tỷ giá'
print(json.dumps({'luc': luc[1], 'ds': ds}))
