// 코딩교실에서 들어간 사이트의 '처음으로' 버튼 — 모든 사이트의 첫 화면이 이 파일 하나를 함께 씀
// 누르면 들어왔던 코딩교실 화면(1~2학년/3~6학년의 그 칸)으로 돌아감
// data-when="#칸" : 그 칸이 화면에 보일 때만 버튼을 보여 줌 (게임의 시작 화면 등)
(function () {
  // data-pos="bottom" : 왼쪽 위에 제목이 있는 화면은 왼쪽 아래에 둠
  const me = document.currentScript;
  const when = me && me.dataset.when, bottom = me && me.dataset.pos === 'bottom';
  const font = document.createElement('style');
  // 사이트마다 그 화면에 어울리는 색 [윗색, 아랫색, 두께(진한 색)] — 주소가 긴 것부터 맞춰 봄
  const COLORS = [
    ['/blockcraft/joseon/', '#ef7264', '#c63d31', '#8f261e'],   // 조선 탐험대: 도장 빨강
    ['/blockcraft/',        '#dca35c', '#b4742f', '#7c4a18'],   // 블록크래프트: 나무 판자
    ['/macaron-typing-V2/', '#ff9cc4', '#ee639c', '#b83f74'],   // 마카롱: 분홍
    ['/coding-playground-V2/', '#ff8ba6', '#ef5078', '#b53155'],   // 코딩 놀이터: 제목 다홍
    ['/crayon-sketchbook/', '#ffa766', '#f4762f', '#b84e12'],   // 크레용: 주황
    ['/koko-code/',         '#7eda70', '#42b045', '#27792d'],   // 코코: 시작 단추 초록
    ['/ramen-shop/',        '#ff8a70', '#ec4a35', '#a3201a'],   // 라면가게: 시작 단추 빨강
    ['/block-class/',       '#ffb457', '#ea8a27', '#a95c0e'],   // 도토리: 도토리 주황
    ['/world-maker/',       '#a78bfa', '#6a48d7', '#3d2596'],   // 3D 세상 만들기: 밤하늘 보라
    ['/turtle-playground/', '#ff9a7d', '#f26649', '#b23f28'],   // 거북이: 산호색
  ];
  const [, top, main, edge] = COLORS.find(c => location.pathname.startsWith(c[0])) || ['', '#72cdff', '#2f86e0', '#1f64b4'];
  font.textContent = `
    @font-face { font-family: 'ClubPop'; src: url('/coding-club/ONE-Mobile-POP.woff2') format('woff2'); font-display: swap; }
    #clubHome { pointer-events: auto; position: fixed; top: 18px; left: 18px; z-index: 2147483000; display: inline-flex; align-items: center; gap: 12px; box-sizing: border-box;
      height: 62px; padding: 0 30px 0 24px; border-radius: 24px; background: linear-gradient(${top}, ${main} 70%); color: #fff; text-decoration: none; white-space: nowrap;
      font: 26px/1.1 'ClubPop', 'Pretendard', sans-serif; letter-spacing: 0; text-shadow: 0 2px 0 ${edge};
      box-shadow: 0 7px 0 ${edge}, 0 13px 18px rgba(0,0,0,.25); transition: filter .12s; }
    #clubHome::before { content: ''; position: absolute; left: 12px; right: 12px; top: 6px; height: 17px; border-radius: 14px; background: linear-gradient(rgba(255,255,255,.55), rgba(255,255,255,.06)); pointer-events: none; }
    #clubHome:hover { filter: brightness(1.08); }
    #clubHome:active { translate: 0 4px; box-shadow: 0 3px 0 ${edge}, 0 6px 10px rgba(0,0,0,.25); }
    #clubHome:focus-visible { outline: 4px solid #fff; outline-offset: 4px; }
    #clubHome[hidden] { display: none; }
    #clubHome svg { position: relative; width: 36px; height: 34px; fill: #fff; stroke: none; filter: drop-shadow(0 2px 0 ${edge}); }
    #clubHome span { position: relative; }`;
  if (bottom) font.textContent += ' #clubHome { top: auto; bottom: 22px; }';
  document.head.appendChild(font);

  const a = document.createElement('a');
  a.id = 'clubHome';
  a.innerHTML = '<svg viewBox="0 0 64 60"><path d="M32 6L6 29c-3 3-1 7 2 7h5v17a5 5 0 0 0 5 5h8V45a6 6 0 0 1 12 0v13h8a5 5 0 0 0 5-5V36h5c3 0 5-4 2-7z"/></svg><span>처음으로</span>';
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
