// ZEP과 잠그는 사이트의 열림 상태 (Firebase turtle-coding 프로젝트 → Firestore codingclub/zep 문서)
// 문서 모양: { g12: true/false, g36: true/false, world: true/false(3D 세상 만들기), koko: (코코의 코드 탐험), ramen: (로이의 라면가게), updated }
// START_OPEN = 선생님이 한 번도 누르지 않았을 때 열려 있는 것 (나머지는 닫혀 있음)
(function () {
  const cfg = {
    apiKey: 'AIzaSyAhg3BDuDCz-AfRtS87De1hv8gfZgzmCv8',
    authDomain: 'turtle-coding.firebaseapp.com',
    projectId: 'turtle-coding',
    storageBucket: 'turtle-coding.firebasestorage.app',
    messagingSenderId: '198857698614',
    appId: '1:198857698614:web:d9efa609440752a848d797'
  };
  const START_OPEN = ['koko', 'ramen'];
  let db = null;
  const fs = () => { if (!db) { if (!firebase.apps.length) firebase.initializeApp(cfg); db = firebase.firestore(); } return db; };
  const ref = () => fs().collection('codingclub').doc('zep');
  window.ZEP = {
    // 바뀔 때마다 cb({g12, g36 …}) — 못 읽으면 빈 상태(START_OPEN만 열림)
    watch: cb => ref().onSnapshot(d => cb(d.exists ? d.data() : {}), () => cb({})),
    isOpen: (s, key) => key in s ? !!s[key] : START_OPEN.includes(key),
    set: (key, open) => ref().set({ [key]: open, updated: firebase.firestore.FieldValue.serverTimestamp() }, { merge: true }),
    auth: () => { fs(); return firebase.auth(); }
  };
})();
