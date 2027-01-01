/* Giao diện sáng hoặc tối, riêng từng máy ở tk_nen: 's' sáng, 't' tối, trống là theo máy. Nạp ở đầu trang để không nháy màu khi mở */
const datNen = () => {
  let n = ''; try { n = localStorage.getItem('tk_nen') || ''; } catch (e) { }
  const r = document.documentElement; if (n === 's' || n === 't') r.dataset.theme = n === 't' ? 'dark' : 'light'; else delete r.dataset.theme;
  mauTren(0);
};
/* Dải trên cùng của điện thoại tối theo nền khi hộp mở */
const mauTren = mo => { const n = document.documentElement.dataset.theme; document.querySelectorAll('meta[name=theme-color]').forEach((m, i) => m.content = (mo ? ['#696a6e', '#0e0f15'] : ['#f8f8f7', '#131419'])[n ? +(n === 'dark') : i]); };
datNen();
