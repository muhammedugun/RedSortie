/* Menü yapıştırıcı: ikon seti (IC) */
// menu glue
const IC=(()=>{const m=(c,b)=>'<svg class="ic '+c+'" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">'+b+'</svg>',st='fill="none" stroke="currentColor" stroke-linecap="square"';return{
tr:m('tr','<path d="M4 1.5h8V6a4 4 0 0 1-8 0z"/><path '+st+' stroke-width="1.5" d="M4 3H1.8v1.4A2.9 2.9 0 0 0 4.4 7.3M12 3h2.2v1.4a2.9 2.9 0 0 1-2.6 2.9"/><rect x="7" y="9.6" width="2" height="2.6"/><rect x="4.5" y="12" width="7" height="2.4" rx=".6"/>'),
lk:m('lk','<path '+st+' stroke-width="1.7" d="M4.6 7.2V5a3.4 3.4 0 0 1 6.8 0v2.2"/><rect x="3" y="7" width="10" height="7.5" rx="1.2"/><rect x="7.2" y="9.4" width="1.6" height="3" fill="#151515"/>'),
ul:m('ul','<path '+st+' stroke-width="1.7" d="M4.6 7.2V5a3.4 3.4 0 0 1 6.6-1.1"/><rect x="3" y="7" width="10" height="7.5" rx="1.2"/><rect x="7.2" y="9.4" width="1.6" height="3" fill="#151515"/>'),
ok:m('ok','<path '+st+' stroke-width="2.6" d="M2.5 8.6l3.8 3.7 7.2-8"/>'),
pl:m('pl','<path d="M3.5 2l10 6-10 6z"/>'),
pv:m('pv','<path d="M12.5 2l-10 6 10 6z"/>'),
bk:m('bk','<path '+st+' stroke-width="2.4" d="M14 8H3M7.6 3.4L3 8l4.6 4.6"/>'),
nx:m('nx','<path '+st+' stroke-width="2.2" d="M2 8h11M9 3.6L13.4 8 9 12.4"/>')}})();
