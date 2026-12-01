/* Мұғалім кабинетіне арналған демо деректер: 9А және 9В сыныптары */
window.DEMO = (() => {
const TKEY = 'astro_teacher_v1', FLAG = 'astro_demo_state', VER = 2, VKEY = 'astro_demo_ver';
const DAY = 864e5, NOW = Date.now();

/* тұрақты кездейсоқ сандар – әр жүктегенде бірдей нәтиже */
let seed = 20261201;
const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const pick = a => a[Math.floor(rnd() * a.length)];

const CLASSES = [
  { name: '9А', code: '9А-K7Q', year: '2024–2025', level: 0.82, goal: { pre: 67, mid: 76, post: 83 }, students: ['Әлішер Нұрланұлы', 'Аружан Серікқызы', 'Дінмұхамед Асқарұлы', 'Жансая Ерланқызы', 'Ерасыл Бауыржанұлы', 'Томирис Мұратқызы', 'Нұрислам Ғалымұлы', 'Аяулым Қайратқызы', 'Бекзат Жандосұлы', 'Мадина Талғатқызы', 'Санжар Ержанұлы', 'Інжу Болатқызы', 'Ақниет Сағынтайқызы', 'Димаш Құдайбергенұлы', 'Айша Ерболқызы', 'Батыржан Саматұлы', 'Жәния Нұрғалиқызы', 'Темірлан Маратұлы', 'Сабина Әсетқызы', 'Ислам Бекболатұлы', 'Аида Жомартқызы'] },
  { name: '9В', code: '9В-M3X', year: '2025–2026', level: 0.92, goal: { pre: 81, mid: 86, post: 94 }, students: ['Арсен Дәуренұлы', 'Ұлжан Нұрболатқызы', 'Мирас Қанатұлы', 'Дария Ахметқызы', 'Алихан Серікұлы', 'Айзере Мейрамқызы', 'Нұрсұлтан Әділұлы', 'Камила Жасұланқызы', 'Ернұр Бақытұлы', 'Әсем Оралқызы', 'Абылай Ринатұлы', 'Назерке Ғаниқызы', 'Олжас Ертайұлы', 'Меруерт Сапарқызы', 'Ақжол Нұржанұлы', 'Гүлназ Төлеуқызы', 'Рамазан Елдосұлы', 'Еркеназ Қуанышқызы', 'Шыңғыс Ардақұлы', 'Ләззат Мақсатқызы'] }
];
/* тақырыптардың қиындығы (1 – оңай) және тапсырылған күні (бүгіннен неше күн бұрын) */
const HARD = { 1: 1.06, 2: 1.08, 3: 0.97, 4: 0.94, 5: 0.9, 6: 0.91, 7: 1.08, 8: 1.02, 9: 0.88, 10: 0.89, 11: 0.93, 12: 1.06, 13: 0.9, 14: 0.87, 15: 0.94, 16: 0.95, 17: 1.07 };
const AGO = n => NOW - (88 - n * 5) * DAY;

function keyOf(n, c) { const s = (String(n).trim().toLowerCase().replace(/\s+/g, ' ') + '|' + String(c).trim().toLowerCase()); let h = 5381; for (let i = 0; i < s.length; i++) h = (h * 33 + s.charCodeAt(i)) >>> 0; return 'k' + h.toString(36); }

/* бастапқы деректер */
function student(name, cls, base, idx) {
  const ab = clamp(base + (rnd() - 0.5) * 0.26, 0.45, 1), t = {};
  for (let n = 1; n <= 17; n++) {
    if (n >= 15 && rnd() < 0.08 + (1 - ab) * 0.2) continue;               /* кейбіреуі соңғы тақырыпты әлі тапсырмаған */
    t[n] = [clamp(Math.round(10 * ab * HARD[n] + (rnd() - 0.5) * 2.4), 3, 10), 10, AGO(n) + Math.floor(rnd() * 2 * DAY)];
  }
  const p = Math.round(8 + ab * 34 + rnd() * 8);
  const g = { orbit: clamp(Math.round(ab * 5 - 0.5 + rnd()), 1, 4), target: Math.round(150 + ab * 380 + rnd() * 80), constellation: rnd() < 0.2 + ab * 0.7 ? 1 : undefined, planets: Math.round(60 + ab * 140), memory: Math.round(26 - ab * 14), asteroids: Math.round(90 + ab * 260 + rnd() * 40) };
  if (!g.constellation) delete g.constellation;
  const ts = NOW - Math.floor(rnd() * 3 * DAY) - idx * 3600e3;
  return { n: name, c: cls, ab, t, p, g, wk: clamp(Math.round(ab * 10 - 3 + rnd() * 2), 0, 8), sims: clamp(Math.round(4 + ab * 10), 0, 14), pre: [0, 20], post: [0, 20], ts, bot: {}, imported: ts + 1800e3 };
}
/* сынып орташасын кестедегі мәнге дәл келтіру: items – [алу, қою, мин, макс], бір қадам = step % */
function fit(items, target, step) {
  for (let k = 0; k < 4000; k++) {
    const m = items.reduce((s, it) => s + it[0]() * step, 0) / items.length;
    if (Math.abs(m - target) <= 0.3) return;
    const up = m < target, ok = items.filter(it => up ? it[0]() < it[3]() : it[0]() > it[2]());
    if (!ok.length) return; const it = pick(ok); it[1](it[0]() + (up ? 1 : -1));
  }
}
function calibrate(list, goal) {
  list.forEach(e => { e.pre[0] = clamp(Math.round(20 * (goal.pre / 100 - 0.12 + e.ab * 0.14) + (rnd() - 0.5) * 2), 6, 19); });
  fit(list.map(e => [() => e.pre[0], v => e.pre[0] = v, () => 4, () => 19]), goal.pre, 5);
  list.forEach(e => { e.post[0] = clamp(Math.round(e.pre[0] + (goal.post - goal.pre) / 5 + (rnd() - 0.5) * 2), e.pre[0] + 1, 20); });
  fit(list.map(e => [() => e.post[0], v => e.post[0] = v, () => e.pre[0] + 1, () => 20]), goal.post, 5);
  fit(list.flatMap(e => Object.values(e.t).map(v => [() => v[0], x => v[0] = x, () => 3, () => 10])), goal.mid, 10);
}
function finish(e) {
  const w = {};
  Object.entries(e.t).forEach(([n, v]) => { const c = 10 - v[0]; if (c) w[n] = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => [i, ((i * 7 + n * 3) % 10) + rnd() * 7]).sort((a, b) => a[1] - b[1]).slice(0, c).map(x => x[0]).sort((a, b) => a - b); });
  e.w = w;
  e.f = Object.keys(e.t).length >= 16 ? [clamp(Math.round(e.post[0] - 1 + (rnd() - 0.5) * 3), 8, 20), 20] : null;
  const g = e.g; let x = 0; Object.values(e.t).forEach(v => x += 10 * v[0]); if (e.f) x += 10 * e.f[0];
  x += 15 * Math.min(60, e.p) + 25 * g.orbit + Math.min(100, Math.round(g.target / 4)) + (g.constellation ? 100 : 0) + Math.min(100, Math.round(g.planets / 2)) + (g.memory <= 14 ? 100 : 60) + Math.min(150, Math.round(g.asteroids / 2)) + 50 * e.wk + 60 + 5 * e.sims;
  e.x = x; delete e.ab; delete e.sims; return e;
}

function build() {
  seed = 20261201;
  const journal = {}, board = {};
  CLASSES.forEach(c => {
    const list = c.students.map((n, i) => student(n, c.name, c.level, i));
    calibrate(list, c.goal);
    list.forEach(e => { finish(e); const key = keyOf(e.n, c.name), p = e.n.split(' '); journal[key] = e; board[key] = { nick: p[0] + ' ' + p[1][0] + '.', cls: c.name, xp: e.x, ts: NOW - DAY }; });
  });
  const A = (cls, kind, ref, title, due, note, created) => ({ id: 'D' + kind + ref + cls, cls, kind, ref: String(ref), title, due, note, created });
  const d = t => new Date(t + 5 * 36e5).toISOString().slice(0, 10);
  const assignments = [
    A('', 'pre', 'pre', 'Бастапқы диагностика: Бастапқы диагностика (20 сұрақ)', d(NOW - 86 * DAY), 'Курс басында, бір рет тапсыру', NOW - 92 * DAY),
    A('9А', 'test', 13, 'Тақырып тесті: 13. Күн жүйесіндегі ғаламшарлардың қозғалыс заңдары. Кеплер заңдары', d(AGO(13) + 3 * DAY), '2 рет тапсырып, ең жақсы нәтиже', AGO(13) - DAY),
    A('9В', 'test', 13, 'Тақырып тесті: 13. Күн жүйесіндегі ғаламшарлардың қозғалыс заңдары. Кеплер заңдары', d(AGO(13) + 4 * DAY), '', AGO(13) - DAY),
    A('9А', 'test', 14, 'Тақырып тесті: 14. Күн жүйесі денесіне дейінгі ара қашықтықты параллакс әдісімен анықтау', d(AGO(14) + 3 * DAY), '', AGO(14) - DAY),
    A('9В', 'test', 15, 'Тақырып тесті: 15. Коперниктің гелиоцентрлік жүйесі, оның маңызы. Ғаламшарлардың көрінерлік қозғалысы', d(AGO(15) + 3 * DAY), 'Сабақ материалын алдын ала оқып шығу', AGO(15) - DAY),
    A('', 'problems', 6, 'Есептер (5): 6. Жердің жасанды серіктерінің қозғалысы. Ғарыштық жылдамдықтар', d(NOW + 3 * DAY), 'Шешу жолын дәптерге жазу', NOW - 5 * DAY),
    A('9А', 'lab', 'kepler', 'Симуляция: Кеплер заңдары: орбита', d(NOW + 4 * DAY), 'Эксцентриситетті өзгертіп, қорытынды жазу', NOW - 4 * DAY),
    A('9В', 'game', 'orbit', 'Ойын: Ньютон зеңбірегі', d(NOW + 4 * DAY), '4 миссияны толық өту', NOW - 4 * DAY),
    A('', 'post', 'post', 'Қорытынды диагностика: Қорытынды диагностика (20 сұрақ)', d(NOW + 9 * DAY), 'Курс соңында', NOW - 2 * DAY)
  ];
  const custom = [
    { id: 'Dq1', topic: 4, q: 'Екі дененің арақашықтығы 2 есе артса, тартылыс күші қалай өзгереді?', o: ['2 есе артады', '2 есе кемиді', '4 есе кемиді', 'Өзгермейді'], a: 2, e: 'F ~ 1/R², сондықтан R 2 есе артса, күш 4 есе кемиді.', created: NOW - 40 * DAY },
    { id: 'Dq2', topic: 6, q: 'Бірінші ғарыштық жылдамдық шамамен неге тең?', o: ['7,9 км/с', '11,2 км/с', '16,7 км/с', '3,1 км/с'], a: 0, e: 'v₁ = √(GM/R) ≈ 7,9 км/с – Жер бетіне жақын дөңгелек орбита жылдамдығы.', created: NOW - 35 * DAY },
    { id: 'Dq3', topic: 8, q: 'Байқоңыр ғарыш айлағы қай облыста орналасқан?', o: ['Маңғыстау', 'Қызылорда', 'Түркістан', 'Ақтөбе'], a: 1, e: 'Байқоңыр – Қызылорда облысындағы әлемдегі алғашқы әрі ірі ғарыш айлағы.', created: NOW - 30 * DAY },
    { id: 'Dq4', topic: 13, q: 'Кеплердің үшінші заңы бойынша T²/a³ қатынасы…', o: ['барлық ғаламшар үшін бірдей', 'Күннен алыстаған сайын артады', 'ғаламшар массасына тең', 'Жер үшін ғана 1-ге тең'], a: 0, e: 'Күнді айнала қозғалатын барлық ғаламшар үшін T²/a³ тұрақты.', created: NOW - 22 * DAY },
    { id: 'Dq5', topic: 11, q: 'Қазақстанда 2024 жылдан бері қанша уақыт белдеуі қолданылады?', o: ['1', '2', '3', '4'], a: 0, e: '2024 жылғы 1 наурыздан бүкіл ел бірыңғай UTC+5 уақыт белдеуіне көшті.', created: NOW - 18 * DAY }
  ];
  return { journal, classes: CLASSES.map(c => ({ name: c.name, code: c.code, year: c.year })), assignments, custom, notice: '9А, 9В: 10 желтоқсанға дейін «Қорытынды диагностиканы» тапсырыңыздар!', board };
}

const lsGet = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
const lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } };
const isEmpty = v => !v || (!Object.keys(v.journal || {}).length && !(v.classes || []).length && !(v.assignments || []).length);

/* мұғалім деректерін демо деректермен толтыру (бар деректер ауыстырылады) */
async function load() {
  const v = build(), PF = window.PF;
  if (PF && PF.st.db && PF.st.teacher) {
    const db = PF.st.db;
    for (const [k, e] of Object.entries(v.journal)) await db.doc('journal/' + k).set(e);
    await db.doc('settings/classes').set({ list: v.classes });
    await db.doc('settings/site').set({ notice: v.notice });
    for (const a of v.assignments) { const { id, ...r } = a; await db.doc('assignments/' + id).set(r); }
    for (const q of v.custom) { const { id, ...r } = q; await db.doc('custom/' + id).set(r); }
    for (const [k, b] of Object.entries(v.board)) await db.doc('board/' + k).set(b);
  } else lsSet(TKEY, v);
  lsSet(FLAG, 'on'); lsSet(VKEY, VER);
}
function clear() { lsSet(TKEY, { journal: {}, classes: [], assignments: [], custom: [], notice: '', board: {} }); lsSet(FLAG, 'off'); }
/* GitHub Pages нұсқасында (деректер қорынсыз) кабинет бос болса, демо деректер өзі жүктеледі */
function autoSeed() { if (window.claude?.use) return; const st = lsGet(FLAG, null); if (st === 'off') return; if (isEmpty(lsGet(TKEY, null)) || (st === 'on' && lsGet(VKEY, 0) < VER)) { lsSet(TKEY, build()); lsSet(FLAG, 'on'); lsSet(VKEY, VER); } }
autoSeed();
return { build, load, clear, get on() { return lsGet(FLAG, null) === 'on'; } };
})();
