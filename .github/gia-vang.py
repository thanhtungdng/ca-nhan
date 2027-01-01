# In bảng giá vàng, bạc dạng JSON. Tham số: file bản trước, để so với ngày trước đó và nối lịch sử giá
# Nguồn: topi.vn (bảng DOJI), webgia.com (các hãng khác), Yahoo Finance (giá thế giới, hợp đồng COMEX)
# webgia.com cố ý che một số ô: chỉ lấy ô hiện rõ, không tìm cách đọc ô bị che
import html, json, re, sys, time, urllib.request
from concurrent.futures import ThreadPoolExecutor
from datetime import date, datetime, timedelta, timezone
VN = timezone(timedelta(hours=7)); W = 'https://webgia.com/gia-vang/'
NHAN, SJC, BAC = 'Nhẫn tròn DOJI Hưng Thịnh Vượng', 'Vàng miếng SJC', 'Bạc DOJI 1 lượng'
# (trang, tên trong bảng, tên hiện trong app, v là vàng / b là bạc / n là nữ trang và nguyên liệu, số gam của đơn vị niêm yết)
DS = [
    ('topi', 'Nhẫn tròn 9999 Hưng Thịnh Vượng', NHAN, 'v', 3.75),
    ('topi', 'Kim TT/AVPL', 'Kim TT, AVPL DOJI', 'v', 3.75),
    ('doji', 'SJC Lẻ', 'Vàng miếng SJC tại DOJI', 'v', 3.75),
    ('sjc', 'Vàng SJC 1L, 10L, 1KG', SJC, 'v', 3.75),
    ('sjc', 'Vàng nhẫn SJC 99,99% 1 chỉ, 2 chỉ, 5 chỉ', 'Nhẫn SJC 99,99%', 'v', 3.75),
    ('pnj', 'PNJ', 'Vàng PNJ', 'v', 3.75),
    ('bao-tin-minh-chau', 'Nhẫn tròn trơn 999.9 (24k)', 'Nhẫn trơn Bảo Tín Minh Châu', 'v', 3.75),
    ('phu-quy', 'Nhẫn tròn Phú Quý (24K 999.9)', 'Nhẫn tròn Phú Quý', 'v', 3.75),
    ('mi-hong', 'Vàng miếng SJC', 'Vàng miếng SJC tại Mi Hồng', 'v', 3.75),
    ('mi-hong', 'Vàng 99,9%', 'Vàng 99,9% Mi Hồng', 'v', 3.75),
    ('topi', 'Nữ trang 9999', 'Nữ trang DOJI 99,99%', 'n', 3.75),
    ('topi', 'Nữ trang 999', 'Nữ trang DOJI 99,9%', 'n', 3.75),
    ('topi', 'Nữ trang 99', 'Nữ trang DOJI 99%', 'n', 3.75),
    ('doji', 'Bạc DOJI 99.9 - 1 Lượng', BAC, 'b', 37.5),
    ('doji', 'Bạc DOJI 99.9 - 5 Lượng', 'Bạc DOJI 5 lượng', 'b', 187.5),
    ('doji', 'Bạc 999 (Miếng - Thanh - Thỏi)', 'Bạc 999 tại DOJI, miếng, thanh, thỏi', 'b', 37.5),
    ('bao-tin-manh-hai', 'Bạc Thỏi BTMH 1 lượng', 'Bạc thỏi Bảo Tín Mạnh Hải 1 lượng', 'b', 37.5),
    ('bao-tin-manh-hai', 'Bạc thỏi BTMH 999 1 KG', 'Bạc thỏi Bảo Tín Mạnh Hải 1 kg', 'b', 1000),
]
URL = {'topi': 'https://topi.vn/gia-vang-doji-hom-nay.html', 'bd': W + 'sjc/bieu-do-3-thang.html',
       'GC': 'https://query1.finance.yahoo.com/v8/finance/chart/GC=F?range=6mo&interval=1d', 'SI': 'https://query1.finance.yahoo.com/v8/finance/chart/SI=F?range=6mo&interval=1d'}
def tai(k):
    for lan in range(2):
        try: return urllib.request.urlopen(urllib.request.Request(URL.get(k) or W + k + '/', headers={'User-Agent': 'Mozilla/5.0'}), timeout=25).read().decode('utf-8', 'replace')
        except Exception as e: loi = e
        time.sleep(2)
    print('Không tải được', k, loi, file=sys.stderr); return ''
chu = lambda s: re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', s))).strip()
so = lambda s: int(re.sub(r'\D', '', s)) if re.fullmatch(r'\d{1,3}([.,]\d{3})+( ?đ)?', s) else 0
def luc(t):   # [ngày, giờ]
    m = re.search(r'ập nhật lúc:?\s*(\d\d?:\d\d)(?::\d\d)?\s*(?:ngày)?\s*(\d\d?)/(\d\d?)/(\d{4})', chu(t))
    return ('%s-%02d-%02d' % (m[4], int(m[3]), int(m[2])), m[1].zfill(5)) if m else None
def doc(k, t, nay):
    l = luc(t); ra = []
    if not l or l[0] > nay: return ra
    o = [chu(x) for x in re.findall(r'<t[dh][^>]*>(.*?)</t[dh]>', t, re.S)]
    for trang, ten, hien, loai, g in DS:
        if trang != k: continue
        i = next((i for i, x in enumerate(o[:-2]) if x.lower() == ten.lower() and so(o[i + 1]) and so(o[i + 2])), -1)
        mua, ban = (so(o[i + 1]), so(o[i + 2])) if i >= 0 else (0, 0); d = 37.5 / g   # so theo lượng
        if (1e5 if loai == 'b' else 3e7) < mua * d <= ban * d < (2e7 if loai == 'b' else 5e8): ra.append({'ten': hien, 'l': loai, 'g': g, 'mua': mua, 'ban': ban, 'ngay': l[0], 'gio': l[1]})
        else: print('Không đọc được', hien, file=sys.stderr)
    return ra
def ghep(moi, cu, nay):   # dòng hỏng thì giữ dòng cũ tối đa 7 ngày; t = [ngày, mua, bán] lần cuối của ngày trước
    gc, gm, ra = {r['ten']: r for r in cu}, {r['ten']: r for r in moi}, []
    for ten in [x[2] for x in DS]:
        r, c = gm.get(ten), gc.get(ten)
        if r and c and r['ngay'] < c['ngay']: r = c   # nguồn trả bản lưu cũ hơn bản đang có
        elif r and c: r['t'] = [c['ngay'], c['mua'], c['ban']] if c['ngay'] < r['ngay'] else c.get('t')
        r = r or c
        if r and (date.fromisoformat(nay) - date.fromisoformat(r['ngay'])).days <= 7: ra.append(r)
    return ra
def nen(cu, ds, bd):   # lịch sử mỗi ngày một dòng [ngày, mua, bán], giữ 400 ngày; SJC có sẵn 3 tháng từ biểu đồ webgia.com
    ls = {k: {x[0]: x[1:] for x in v} for k, v in cu.items()}
    s = {n: json.loads(d) for n, d in re.findall(r'name:"([^"]+)",data:(\[\[.*?\]\])', bd)}
    if 'Mua vào' in s and 'Bán ra' in s:
        b = dict(map(tuple, s['Bán ra'])); cu_sjc = ls.setdefault(SJC, {}); tam = {}
        for m, gia in s['Mua vào']:   # triệu đồng một lượng, mốc giờ ghi theo giờ Việt Nam
            if m in b: tam[datetime.fromtimestamp(m / 1000, timezone.utc).strftime('%Y-%m-%d')] = [round(gia * 1e5), round(b[m] * 1e5)]
        for d, x in tam.items(): cu_sjc.setdefault(d, x)
    for r in ds:
        if r['ten'] in (NHAN, SJC, BAC): ls.setdefault(r['ten'], {})[r['ngay']] = [r['mua'], r['ban']]
    return {k: [[d, *v[d]] for d in sorted(v)][-400:] for k, v in ls.items()}
def yahoo(t, a, b):
    try:
        r = json.loads(t)['chart']['result'][0]; q = r['indicators']['quote'][0]['close']; lech = r['meta']['gmtoffset']
        n = {datetime.fromtimestamp(x + lech, timezone.utc).strftime('%Y-%m-%d'): round(y, 2) for x, y in zip(r['timestamp'], q) if y and a < y < b}
        gia = r['meta']['regularMarketPrice']; assert a < gia < b and len(n) > 20
        return {'gia': round(gia, 2), 'luc': datetime.fromtimestamp(r['meta']['regularMarketTime'], VN).strftime('%Y-%m-%d %H:%M'), 'n': [[d, n[d]] for d in sorted(n)]}
    except Exception as e: print('Không đọc được giá thế giới', e, file=sys.stderr); return None
if __name__ == '__main__':
    trang = list(dict.fromkeys(x[0] for x in DS)); can = trang + ['bd', 'GC', 'SI']; nay = datetime.now(VN).strftime('%Y-%m-%d')
    with ThreadPoolExecutor(5) as p: T = dict(zip(can, p.map(tai, can)))
    try: cu = json.load(open(sys.argv[1]))
    except Exception: cu = {}
    moi = [r for k in trang for r in doc(k, T[k], nay)]
    assert moi, 'Không đọc được giá nào'
    sjc = next((r['ban'] for r in moi if r['ten'] == SJC), 0)   # giá nhẫn lệch SJC quá 15% là đọc nhầm cột hoặc nhầm đơn vị
    moi = [r for r in moi if r['ten'] != NHAN or not sjc or abs(r['ban'] / sjc - 1) < .15]
    ds = ghep(moi, cu.get('ds', []), nay); tg = cu.get('tg', {})
    print(json.dumps({'ds': ds, 'ls': nen(cu.get('ls', {}), moi, T['bd']), 'tg': {'v': yahoo(T['GC'], 500, 50000) or tg.get('v'), 'b': yahoo(T['SI'], 5, 1000) or tg.get('b')}}, ensure_ascii=False, separators=(',', ':')))
