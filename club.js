// 1~2학년·3~6학년 페이지 공통: 칸 카드 그리기, 들어가기, ZEP 잠금
// ★ 확인용: true면 ZEP이 항상 열림. 확인이 끝나면 false로 → 선생님 페이지 스위치로만 열림
const ZEP_PREVIEW_OPEN = false;
const CATS = window.CLUB.cats;
const IC = {
  key:   '<rect x="2.5" y="6" width="19" height="12" rx="2.5"/><path d="M6.5 10h.01M10 10h.01M14 10h.01M17.5 10h.01M8 14h8"/>',
  pc:    '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
  block: '<rect x="3.5" y="13" width="7" height="7" rx="1.5"/><rect x="13.5" y="13" width="7" height="7" rx="1.5"/><rect x="8.5" y="4" width="7" height="7" rx="1.5"/>',
  up:    '<path d="M4 20h5v-5h5v-5h6"/><path d="M16 4h4v4"/><path d="M20 4l-6 6"/>',
  gift:  '<rect x="4" y="9" width="16" height="11" rx="1.5"/><path d="M3 9h18M12 9v11M12 9c-2-4-6-4-6-1.5S10 9 12 9zM12 9c2-4 6-4 6-1.5S14 9 12 9z"/>',
  zep:   '<path d="M7 7h10L7 17h10"/>',
  turtle: '<ellipse cx="12" cy="13" rx="6" ry="4.5"/><circle cx="19.5" cy="12" r="1.8"/><path d="M8 17l-1 2M16 17l1 2M8 9l-1-2M16 9l1-2M6 13H4"/>',
  cube:  '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/>',
  pen:   '<path d="M4 20l4-1 11-11a2.1 2.1 0 0 0-3-3L5 16z"/><path d="M14 7l3 3"/>',
  lock:  '<rect x="4.5" y="10.5" width="15" height="10" rx="2.5"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>',
};
const svg = k => `<svg viewBox="0 0 24 24">${IC[k]}</svg>`;
let zepOpen = false, opened = null;   // opened = 선생님 페이지 스위치 상태 {g12, g36, world …}, 아직 못 읽었으면 null
const OURS = 'https://dlrka0131-cyber.github.io/';
// 우리 사이트로 들어갈 때 지금 자리를 적어 둠 → 그 사이트의 '처음으로'(home.js)가 여기로 돌아옴
document.addEventListener('click', e => {
  if (e.target.closest('a[data-ours]')) try { localStorage.setItem('clubBack', location.pathname + location.hash); } catch (err) {}
});

// 첫 화면: 칸 카드 (그림은 img/cards/, 칸 이름과 그림 이름이 다른 것만 ART에 적음)
const ART = { block: 'mid', python: 'turtle' };
function drawHome() {
  document.getElementById('home').innerHTML = CATS.map(([id, name, , c]) => `
    <a class="cat${id === 'zep' && !zepOpen ? ' locked' : ''}" href="#${id}" style="--c:${c}">
      <span class="art"><img src="img/cards/${ART[id] || id}.webp?v=1" alt=""></span>
      <span class="name pop">${name}</span>
      ${id === 'zep' ? `<span class="lk">${svg('lock')}잠겨 있어요</span>` : ''}
    </a>`).join('');
}

// 들어간 화면: 사이트 카드
const win = (img, extra = '') => `<span class="win"><span class="bar"><i></i><i></i><i></i></span><img src="img/sites/${img}.jpg?v=4" alt="">${extra}</span>`;
function drawInside(id) {
  const cat = CATS.find(c => c[0] === id);
  const home = document.getElementById('home'), inside = document.getElementById('inside');
  document.body.classList.toggle('in', !!cat);   // 들어간 화면에서는 위쪽 제목·띠를 숨김
  if (!cat) { home.hidden = false; inside.hidden = true; return; }
  const [, name, ic, c, t, sites] = cat;
  inside.style.cssText = `--c:${c};--t:${t}`;
  document.getElementById('iname').innerHTML = `<span class="ico">${svg(ic)}</span>${name}`;
  let html;
  if (id === 'zep' && !zepOpen) {
    html = `<div class="shut">${svg('lock')}<div><b class="pop">지금은 잠겨 있어요</b><span>선생님이 열어 주면 들어갈 수 있어요</span></div></div>`;
  } else if (id === 'zep') {
    html = sites.map(([n, img, codes]) => `<div class="site">${win(img, `<span class="rooms">${codes.map((k, i) =>
      `<a href="https://zep.us/play/${k}" target="_blank">${i + 1}번 방</a>`).join('')}</span>`)}<b>${n}</b></div>`).join('');
  } else {
    html = sites.map(([n, img, url, lock]) => lock && !opened
      ? `<div class="site wait">${win(img)}<b>${n}</b></div>`   // 열렸는지 읽는 동안(잠깐)은 모양만 보이고 안 눌림
      : lock && !ZEP.isOpen(opened, lock)
      ? `<div class="site off">${win(img, `<span class="lk">${svg('lock')}잠겨 있어요</span>`)}<b>${n}</b></div>`
      : `<a class="site" href="${url}"${url.startsWith(OURS) ? ' data-ours' : ' target="_blank"'}>${win(img)}<b>${n}</b></a>`).join('');
  }
  const box = document.getElementById('sites');
  box.innerHTML = html;
  box.dataset.n = (id === 'zep' && !zepOpen) ? 0 : sites.length;   // 사이트 수에 따라 카드 크기
  home.hidden = true; inside.hidden = false; window.scrollTo(0, 0);
}
function route() { drawInside(location.hash.slice(1)); }
addEventListener('hashchange', route);

function setOpen(s) { opened = s; zepOpen = ZEP_PREVIEW_OPEN || !!(s && s[window.CLUB.zepKey]); drawHome(); route(); }
setOpen(null); try { ZEP.watch(setOpen); } catch (e) { setOpen({}); }
setTimeout(() => { if (!opened) setOpen({}); }, 4000);   // 인터넷이 막혀 못 읽으면 처음 상태로
