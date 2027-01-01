# In bảng giá vàng các hãng (chép từ webgia.com) dạng JSON. Tham số: file bản trước, để so với ngày trước đó
# Trang cố ý che một số ô (nữ trang, nhẫn vài hãng): chỉ lấy ô hiện rõ, không tìm cách đọc ô bị che
import html, json, re, sys, urllib.request
from concurrent.futures import ThreadPoolExecutor
from datetime import date
# trang: [(tên trong bảng, tên hiện trong app)]
TRANG = {
    'sjc': [('Vàng SJC 1L, 10L, 1KG', 'Vàng miếng SJC'), ('Vàng nhẫn SJC 99,99% 1 chỉ, 2 chỉ, 5 chỉ', 'Nhẫn SJC 99,99%')],
    'doji': [('SJC Lẻ', 'DOJI, miếng SJC')],
    'pnj': [('PNJ', 'PNJ')],
    'bao-tin-minh-chau': [('Nhẫn tròn trơn 999.9 (24k)', 'Bảo Tín Minh Châu, nhẫn trơn')],
    'phu-quy': [('Nhẫn tròn Phú Quý (24K 999.9)', 'Phú Quý, nhẫn tròn')],
    'mi-hong': [('Vàng miếng SJC', 'Mi Hồng, miếng SJC'), ('Vàng 99,9%', 'Mi Hồng, vàng 99,9%')],
}
def tai(k):
    try: return urllib.request.urlopen(urllib.request.Request(f'https://webgia.com/gia-vang/{k}/', headers={'User-Agent': 'Mozilla/5.0'}), timeout=40).read().decode('utf-8', 'replace')
    except Exception as e: print('Không tải được', k, e, file=sys.stderr); return ''
chu = lambda s: re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', s))).strip()
so = lambda s: int(s.replace('.', '')) if re.fullmatch(r'\d{1,3}(\.\d{3})+', s) else 0
def doc(k, t):
    m = re.search(r'ập nhật lúc\s*(\d\d:\d\d):\d\d (\d\d)/(\d\d)/(\d{4})', chu(t)); ra = []
    if not m: return ra
    o = [chu(x) for x in re.findall(r'<t[dh][^>]*>(.*?)</t[dh]>', t, re.S)]
    for ten, hien in TRANG[k]:
        i = next((i for i, x in enumerate(o[:-2]) if x == ten and so(o[i + 1]) and so(o[i + 2])), -1)
        mua, ban = (so(o[i + 1]), so(o[i + 2])) if i >= 0 else (0, 0)
        if 3e6 < mua <= ban < 5e7: ra.append({'ten': hien, 'mua': mua, 'ban': ban, 'gio': m[1], 'ngay': '-'.join(m.group(4, 3, 2))})
        else: print('Không đọc được', hien, file=sys.stderr)
    return ra
def ghep(moi, cu):   # dòng hỏng thì giữ dòng cũ tối đa 7 ngày; t = [ngày, mua, bán] lần cuối của ngày trước
    gc, gm, ra = {r['ten']: r for r in cu}, {r['ten']: r for r in moi}, []
    nay = max(r['ngay'] for r in moi)
    for ten in [h for L in TRANG.values() for _, h in L]:
        r, c = gm.get(ten), gc.get(ten)
        if r and c: r['t'] = [c['ngay'], c['mua'], c['ban']] if c['ngay'] < r['ngay'] else c.get('t')
        if r or c and (date.fromisoformat(nay) - date.fromisoformat(c['ngay'])).days <= 7: ra.append(r or c)
    return ra
if __name__ == '__main__':
    with ThreadPoolExecutor(6) as p: T = dict(zip(TRANG, p.map(tai, TRANG)))
    moi = [r for k in TRANG for r in doc(k, T[k])]
    assert any(r['ten'] == 'Vàng miếng SJC' for r in moi), 'Không đọc được giá vàng SJC'
    try: cu = json.load(open(sys.argv[1]))
    except Exception: cu = {}
    g = re.search(r'Giá vàng thế giới\s*\$([\d,]+\.\d+)', chu(T['sjc'])); oz = float(g[1].replace(',', '')) if g else 0
    print(json.dumps({'ds': ghep(moi, cu.get('ds', [])), 'oz': oz if 500 < oz < 50000 else 0}, ensure_ascii=False))
