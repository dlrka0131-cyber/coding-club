// 코딩교실에서 들어간 사이트의 '처음으로' 버튼 — 모든 사이트의 첫 화면이 이 파일 하나를 함께 씀
// 누르면 들어왔던 코딩교실 화면(1~2학년/3~6학년의 그 칸)으로 돌아감
// data-when="#칸" : 그 칸이 화면에 보일 때만 버튼을 보여 줌 (게임의 시작 화면 등)
(function () {
  // data-pos="bottom" : 왼쪽 위에 제목이 있는 화면은 왼쪽 아래에 둠
  const me = document.currentScript;
  const when = me && me.dataset.when, bottom = me && me.dataset.pos === 'bottom';
  const font = document.createElement('style');
  font.textContent = `
    @font-face { font-family: 'ClubPop'; src: url('/coding-club/ONE-Mobile-POP.woff2') format('woff2'); font-display: swap; }
    #clubHome { pointer-events: auto; position: fixed; top: 18px; left: 18px; z-index: 2147483000; display: inline-flex; align-items: center; gap: 10px;
      padding: 13px 26px 13px 20px; border-radius: 999px; background: #fff; color: #262b47; text-decoration: none; white-space: nowrap;
      font: 24px/1.2 'ClubPop', 'Pretendard', sans-serif; letter-spacing: 0; box-shadow: 0 0 0 3px #ffd23f, 0 6px 0 3px #ffd23f, 0 10px 18px rgba(0,0,0,.18); }
    #clubHome:hover { background: #fff6cf; }
    #clubHome:active { transform: translateY(3px); box-shadow: 0 0 0 3px #ffd23f, 0 3px 0 3px #ffd23f; }
    #clubHome:focus-visible { outline: 4px solid #262b47; outline-offset: 7px; }
    #clubHome[hidden] { display: none; }
    #clubHome svg { width: 28px; height: 28px; fill: none; stroke: #262b47; stroke-width: 2.6; stroke-linecap: round; stroke-linejoin: round; }`;
  if (bottom) font.textContent += ' #clubHome { top: auto; bottom: 22px; }';
  document.head.appendChild(font);

  const a = document.createElement('a');
  a.id = 'clubHome';
  a.innerHTML = '<svg viewBox="0 0 24 24"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/></svg>처음으로';
  const target = () => {
    let back = '';
    try { back = localStorage.getItem('clubBack') || ''; } catch (e) {}
    return back.startsWith('/coding-club/') ? back : '/coding-club/';
  };
  a.href = target();
  a.addEventListener('click', () => { a.href = target(); });
  document.body.appendChild(a);

  if (when) {
    const check = () => {
      const el = document.querySelector(when);
      a.hidden = !(el && el.getClientRects().length && getComputedStyle(el).visibility !== 'hidden' && getComputedStyle(el).opacity !== '0');
    };
    check();
    setInterval(check, 250);
  }
})();
