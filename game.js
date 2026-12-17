(()=>{
// Localization core. UI bindings are added separately.
const i18n = (() => {
  const supported = new Set(['ru', 'en', 'tr']);
  const dictionaries = Object.fromEntries([...supported].map(lang => [lang, Object.create(null)]));
  let language = 'ru';
  const normalize = value => String(value || '').trim().toLowerCase().split(/[-_]/)[0];
  function setLanguage(value) {
    const code = normalize(value);
    language = supported.has(code) ? code : (code ? 'en' : 'ru');
    return language;
  }
  function register(lang, entries) {
    if (!supported.has(lang)) throw new RangeError('Unsupported locale: ' + lang);
    for (const [key, value] of Object.entries(entries)) {
      if (typeof value !== 'string') throw new TypeError('Invalid translation: ' + key);
      dictionaries[lang][key] = value;
    }
  }
  function t(key, params = {}) {
    const value = dictionaries[language][key] ?? dictionaries.en[key] ?? dictionaries.ru[key] ?? key;
    return value.replace(/\{([a-zA-Z0-9_]+)\}/g, (match, name) =>
      Object.prototype.hasOwnProperty.call(params, name) ? String(params[name]) : match);
  }
  function number(value, options) {
    return new Intl.NumberFormat(language, options).format(value);
  }
  function missing(lang) {
    return Object.keys(dictionaries.ru).filter(key => !Object.prototype.hasOwnProperty.call(dictionaries[lang], key));
  }
  register('ru', {'game.title':'Майнеры против монстров','ui.continue':'Продолжить','ui.defeat':'Вы проиграли'});
  register('en', {'game.title':'Miners vs. Monsters','ui.continue':'Continue','ui.defeat':'You Lost'});
  register('tr', {'game.title':'Madenciler ve Canavarlar','ui.continue':'Devam Et','ui.defeat':'Kaybettin'});
  return Object.freeze({setLanguage, register, t, number, missing, get language() { return language; }});
})();
// Only local development and the GitHub preview may override SDK language.
function applyGameLanguage(sdkLanguage, loc = location, doc = document) {
  const preview = ['localhost', '127.0.0.1', '[::1]', ''].includes(loc.hostname) || loc.hostname.endsWith('.github.io');
  const requested = preview ? new URLSearchParams(loc.search).get('lang') : null;
  const validOverride = requested && /^(ru|en|tr)(?:[-_][a-z0-9]+)*$/i.test(requested.trim());
  // Preview overrides persist locally; production always follows the SDK.
  let saved = null;
  if (preview) {
    try {
      if (validOverride) doc.defaultView?.localStorage.setItem('miners.preview.lang', requested.trim());
      saved = doc.defaultView?.localStorage.getItem('miners.preview.lang');
    } catch { /* Storage may be disabled. */ }
  }
  const validSaved = saved && /^(ru|en|tr)(?:[-_][a-z0-9]+)*$/i.test(saved);
  const language = i18n.setLanguage(validOverride ? requested : (validSaved ? saved : sdkLanguage));
  doc.documentElement.lang = language;
  doc.title = i18n.t('game.title');
  // Stage 22: allow translated labels to wrap without changing arena geometry.
  if (!doc.getElementById('localized-layout-stage22')) {
    const style = doc.createElement('style');
    style.id = 'localized-layout-stage22';
    style.textContent = `
      html:is([lang="en"],[lang="tr"]) #panel #content { min-width: 0; max-width: 100%; }
      html:is([lang="en"],[lang="tr"]) #content :is(.tile,.row,.book button,.rating-switch button,.bundle-items > div) { min-width: 0; }
      html:is([lang="en"],[lang="tr"]) #content :is(.tile > b,.tile > small,.tile button,.book button,.rating-switch button,.row > b,.row > span,.bundle-items small) { white-space: normal; overflow-wrap: anywhere; word-break: normal; }
      html:is([lang="en"],[lang="tr"]) #content .row { flex-wrap: wrap; }
      html:is([lang="en"],[lang="tr"]) #content :is(.tile button,.rating-switch button) { height: auto; min-height: 36px; }
      html:is([lang="en"],[lang="tr"]) #content .bundle-items > div { flex: 1 1 0; }
      html:is([lang="en"],[lang="tr"]) #content #leaders span { min-width: 0; overflow-wrap: anywhere; }
      html:is([lang="en"],[lang="tr"]) :is(#defeat-revive,#defeat-restart) { white-space: normal; overflow-wrap: anywhere; height: auto; min-height: 40px; }
    `;
    doc.head.appendChild(style);
  }
  return language;
}
// Public-release defaults: premium access requires the purchased superpack.
const MAGNET_QA_ENABLED = false;
const magnetQA = MAGNET_QA_ENABLED;
const m1=(()=>{
// Original animation 76, atlas coordinates in playback order.
const BURST = [
  [1, 769, 128, 128],
  [261, 769, 128, 128],
  [131, 769, 128, 128],
  [1, 513, 128, 128],
  [261, 513, 128, 128],
  [131, 513, 128, 128],
  [1, 261, 128, 128],
  [261, 257, 128, 128],
  [131, 257, 128, 128],
  [1, 131, 128, 128],
  [261, 1, 128, 128],
  [131, 1, 128, 128],
  [1, 1, 128, 128],
];
const FPS = 12;

return {BURST,FPS};})();
const m3=(()=>{
const asset = (path) => globalThis.__pack?.[path] || path;

return {asset};})();
const m4=(()=>{
const records = [
  ['Зомби', 'zonbe', 'Лес', '01-rotten-flesh'],
  ['Эндермен', 'slender', 'Ночь', '02-ender-pearl'],
  ['Скелет', 'skelet', 'Пустоши', '03-arrow'],
  ['Крипер', 'krip', 'Шахта', '04-tnt'],
  ['Свинозомби', 'svin', 'Нижний мир', '05-gold'],
  ['Паук', 'spidor', 'Пещеры', '06-cobweb'],
  ['Гаст', 'gast', 'Лава', '07-fireball'],
  ['Страж', 'strazh', 'Храм', '08-heart-of-sea'],
  ['Разбойник', 'razboinik', 'Лагерь', '09-banner'],
  ['Голем', 'piglins', 'Бастион', '10-poppy'],
  ['Визер', 'isush', 'Тьма', '11-wither-skull'],
  ['Варден', 'warden', 'Древний город', '12-sculk'],
  ['Эндер-дракон', 'drag', 'Драконий пик', '13-dragon-fireball'],
  ['Хагги-Вагги', 'huggy', 'Фабрика игрушек', '14-blue-wool'],
  ['Фредди', 'm15', 'Старая сцена', '15-microphone'],
  ['Синий', 'blue', 'Парк развлечений', '16-crown'],
  ['Бабка Грэнни', 'm17', 'Крепость', '17-anvil'],
  ['Той Чика', 'toy-chica', 'Пиццерия', '18-cupcake'],
  ['Чу-Чу Чарльз', 'charles', 'Заброшенная башня', '24-gear'],
  ['Кэтнэп', 'catnap', 'Тёмная фабрика', '20-purple-wool'],
  ['Сик', 'seek', 'Тёмный коридор', '21-eye'],
  ['Верити', 'verity', 'Искажённый мир', '22-smiley'],
  ['Тунг Тунг Сахур', 'sahur', 'Рудник', '23-bat'],
  ['Прототип 1006', 'prototype', 'Логово Прототипа', '24-gear'],
  ['Спрингтрап', 'm25', 'Финал', '25-poison'],
  ['Херобрин', 'herobrine', 'Заброшенная башня', '19-netherite-sword'],
];
const MONSTERS = records.map(([name, texture, zone, attack], stage) => ({
  stage,
  attack,
  name,
  texture,
  // A rematch shares its monster's voice. Stage numbers never select April clips.
  voice:
    {"huggy": "mob_14.mp3", "blue": "mob_16.mp3", "toy-chica": "mob_15.mp3", "charles": "slender.webm", "herobrine": "slender.webm", "catnap": "warden.webm", "seek": "strazh.webm", "verity": "isush.webm", "sahur": "mob_23.mp3", "prototype": "drag.webm"}[texture] || (texture === 'piglins'
      ? 'golem.mp3'
      : /^m[0-9]+$/.test(texture)
        ? 'mob_' + texture.slice(1) + '.mp3'
        : texture + '.webm'),
  zone,
  background: 'zone-' + stage,
  backgroundFile: ({
    slender: 'sunset-gold.webp', gast: 'lava-lake.webp',
    m15: 'fnaf-room.webp', 'toy-chica': 'fnaf-room.webp',
    m25: 'fnaf-room.webp', charles: 'sunset-pink.webp',
    herobrine: 'level-19.webp',
  })[texture] || `level-${String(stage + 1).padStart(2, '0')}.webp`,
  sprite: 'mob-' + stage,
  animated: stage === 0,
  boss: [4, 9, 12, 14, 19, 24, 25].includes(stage),
}));
const monsterAt = (i) => MONSTERS[i];

return {MONSTERS,monsterAt};})();
const m5=(()=>{
// unlock level, damage, interval, capacity, reload, travel time, special behaviour
const specs = [
  ['tap', 'Меч', 1, 5, 0.235, 0, 0, 0, 'Каждый третий взмах наносит двойной урон.'],
  ['pistol', 'Пистолет', 2, 14, 0.34, 12, 1, 0.13, 'Лёгкий и точный. Срывай атаки противника.'],
  ['rifle', 'Автомат', 3, 5, 0.096, 30, 1.22, 0.12, 'Непрерывная очередь, пока держишь палец.'],
  ['shotgun', 'Дробовик', 4, 7, 0.82, 6, 1.58, 0.16, 'Семь дробинок. Направь их в центр цели.'],
  [
    'grenade',
    'Граната',
    5,
    73,
    1.14,
    3,
    1.82,
    0.57,
    'Летит по дуге. Взрыв задевает цель даже рядом.',
    'grenade',
  ],
  ['awp', 'Снайперка', 6, 58, 0.96, 5, 1.58, 0.085, 'При срыве атаки урон утраивается.'],
  [
    'flamethrower',
    'Огнемёт',
    7,
    4,
    0.09,
    80,
    1.75,
    0.22,
    'Поджигает цель. Огонь действует ещё 2 секунды.',
    'flame',
  ],
  ['firework', 'Фейерверки', 8, 13, 0.31, 16, 1.65, 0.32, 'Разноцветные ракеты.', 'rocket'],
  [
    'sawlauncher',
    'Дискомёт',
    9,
    32,
    0.87,
    6,
    1.8,
    0.32,
    'Диск возвращается и задевает цель второй раз.',
    'disc',
  ],
  ['tesla', 'Тесла', 11, 6, 0.10, 50, 1.85, 0.10, 'Непрерывная электрическая дуга.', 'tesla'],
  [
    'minigun',
    'Миниган',
    12,
    4,
    0.052,
    100,
    2.1,
    0.105,
    'Разгоняется за секунду непрерывного огня.',
    'minigun',
  ],
  ['tank', 'Танк', 16, 141, 1.92, 3, 3.04, 0.26, 'Прочный корпус вдвое снижает входящий урон.', 'shell'],
  ['sonic', 'Ритм-пушка', 18, 15, 0.26, 32, 1.75, 0.2, 'Каждый четвёртый импульс втрое сильнее.', 'sonic'],
  ['railgun', 'Рельсотрон', 20, 160, 1.89, 100, 2.5, 0.07, 'Непрерывный луч усиливается при контакте с целью.', 'rail'],
  ['bottles','Бутылки',10,35,.65,6,1.6,.38,'Стекло разлетается при ударе.','grenade'],
  ['rpg','РПГ',13,100,1.2,3,2.1,.38,'Взрыв ракеты.','rocket'],
  ['acid','Кислотная пушка',14,22,.35,18,1.9,.35,'Облако наносит дополнительный урон.','acid'],
  ['portal','Портальная граната',15,85,1.1,4,2.1,.48,'Портал схлопывается и наносит урон в области.','grenade'],
  ['airstrike','Авианалёт',17,150,1.8,3,2.8,.65,'Бомбы падают сверху.','shell'],
  ['thunder', 'Молот грома', 23, 112, 1.32, 5, 2.1, 0.31, 'Сотрясение задерживает ответный удар.', 'hammer'],
];
const budget = (i) => Math.round(20 * 1.41 ** Math.min(24, i));
const WEAPONS = specs.sort((a,b)=>a[2]-b[2]).map(
  ([id, name, level, damage, interval, magazine, reload, flight, desc, type], i) => ({
    id,
    name,
    level,
    damage,
    interval,
    magazine,
    reload,
    flight,
    desc,

    kind: ['shell', 'grenade','rocket'].includes(type) ? type : undefined,
    visual: type,
    pellets: id === 'shotgun' ? 7 : 1,
    color:
      { cryo: '#76ecff', sonic: '#d794ff', tesla: '#74efff', railgun: '#54eaff', flamethrower: '#ff7b12' }[
        id
      ] || '#ffda7c',
  }),
);
const NUKE = {id:'nuke', name:'Ядерка', level:26, damage:1, interval:1, magazine:0, reload:0, flight:0, pellets:1, visual:'nuke'};
const MAGNET = {id:'magnet',name:'Магнитная пушка',level:0,damage:280,interval:3,magazine:1,reload:3,flight:0,pellets:1,visual:'magnet'};
const weaponById = (id, power = 0) => {
  const w = id === 'nuke' ? NUKE : id === 'magnet' ? MAGNET : WEAPONS.find((w) => w.id === id);
  if (!w || !power || !w.magazine) return w;
  return {...w, magazine: id === 'railgun' ? 100 : w.magazine + Math.floor(w.magazine * 0.08 * Math.min(power, 12)),
    reload: w.reload * Math.max(0.5, 0.985 ** power),
    interval: w.interval / (1 + Math.min(.5, .007 * power))};
};

return {budget,WEAPONS,weaponById,NUKE};})();
const m2=(()=>{
const { asset }=m3;
const { MONSTERS }=m4;

const { WEAPONS }=m5;
const MANIFEST = Object.freeze(
  Object.fromEntries([
    ['diamond-sword', { url: 'assets/ui/diamond-sword.webp' }],
    ...Array.from({ length: 8 }, (_, i) => [
      `minigun-frame-${i + 1}`,
      { url: `assets/special/minigun-frame-${i + 1}.webp` },
    ]),
    ...[
      'nuke', 'magnet',
      'flamethrower',
      'minigun',
      'minigun-projectile',
      'minigun-casing',
      'sawlauncher',
      'sawlauncher-projectile',
      'tesla',
      'tesla-projectile',
      'firework', 'firework-projectile',
      'bottles', 'bottles-projectile', 'bottles-projectile-amber', 'bottles-projectile-green', 'bottles-projectile-purple',
      'rpg', 'rpg-projectile',
      'portal', 'portal-projectile',
      'acid', 'acid-projectile',
      'airstrike', 'airstrike-projectile',
      'railgun',
      'sonic',
      'thunder',
    ].map((id) => [id, { url: `assets/special/${id}.webp` }]),
    ...['grenade', 'tank', 'tank-shell'].map((id) => [id, { url: `assets/heavy/${id}.webp` }]),
    ...WEAPONS.filter((w) => w.id !== 'tap' && !w.kind && !w.visual).flatMap((w) =>
      Array.from({ length: 3 }, (_, i) => [
        `${w.id}-frame-${i}`,
        { url: `assets/weapons/${w.id}/frame_${i}.webp` },
      ])
        .concat([[`${w.id}-muzzle-0`, { url: `assets/weapons/${w.id}/muzzle_0.webp` }]])
        .concat([
          [
            `${w.id}-projectile`,
            { url: `assets/weapons/${w.id}/${w.id === 'shotgun' ? 'pellet' : 'bullet'}.webp` },
          ],
        ]),
    ),
    ...WEAPONS.filter((w) => w.id !== 'tap' && !w.kind && !w.visual).map((w) => [
      `${w.id}-casing`,
      { url: `assets/weapons/${w.id}/casing.webp` },
    ]),
    ['miners-april', { url: 'assets/miners/april.webp' }],
    ['april-pop', { url: 'assets/fx/april-pop.webp' }],
    ...MONSTERS.flatMap((m) => [
      [m.attack, { url: 'assets/attacks/' + m.attack + '.webp' }],
      [m.background, { url: `assets/zones/${m.backgroundFile}` }],
      [m.sprite, { url: `assets/monsters/${m.texture}${m.animated ? '-0' : ''}.webp` }],
      ...(m.animated ? [[`${m.sprite}-alt`, { url: `assets/monsters/${m.texture}-1.webp` }]] : []),
    ]),
  ]),
);
class AssetLoader {
  constructor(manifest = MANIFEST) {
    this.manifest = manifest;
    this.images = new Map();
    this.pending = new Map();
    this.failures = [];
  }
  get(key) {
    return this.images.get(key) || null;
  }
  // At most three decoded scenes stay resident; 25 large backgrounds otherwise waste GPU/RAM.
  releaseDistantScenes(stage) {
    for (const m of MONSTERS) {
      if (Math.abs(m.stage - stage) <= 1) continue;
      this.images.delete(m.background);
      this.images.delete(m.sprite);
      this.images.delete(m.attack);
      if (m.animated) this.images.delete(`${m.sprite}-alt`);
    }
  }
  load(key) {
    if (this.images.has(key)) return Promise.resolve(this.images.get(key));
    if (this.pending.has(key)) return this.pending.get(key);
    const def = this.manifest[key];
    if (!def) return Promise.resolve(null);
    const promise = new Promise((resolve) => {
      const image = new Image();
      let finished = false;
      const finish = (ok) => {
        if (finished) return;
        finished = true;
        clearTimeout(timer);
        image.onload = null;
        image.onerror = null;
        if (ok) this.images.set(key, image);
        else this.failures.push({ key, url: def.url });
        resolve(ok ? image : null);
      };
      const timer = setTimeout(() => finish(false), 12000);
      image.onload = () => finish(true);
      image.onerror = () => finish(false);
      image.decoding = 'async';
      image.src = asset(def.url);
      if (image.complete && image.naturalWidth > 0) finish(true);
    });
    this.pending.set(key, promise);
    promise.finally(() => this.pending.delete(key));
    return promise;
  }
  async loadScene(monster) {
    const keys = [
      monster.background,
      monster.sprite,
      monster.attack,
      ...(monster.animated ? [`${monster.sprite}-alt`] : []),
    ];
    const result = await Promise.all(keys.map((k) => this.load(k)));
    return {
      loaded: result.filter(Boolean).length,
      total: keys.length,
      failed: keys.filter((_, i) => !result[i]),
    };
  }
  prefetch(monster) {
    if (monster) {
      this.load(monster.background);
      this.load(monster.sprite);
      this.load(monster.attack);
    }
  }
  loadWeapon(id) {
    if (id === 'tap') return this.load('diamond-sword');
    if (id === 'nuke' || id === 'magnet') return this.load(id);
    if (id === 'bottles') return Promise.all(['bottles','bottles-projectile','bottles-projectile-amber','bottles-projectile-green','bottles-projectile-purple'].map(key => this.load(key)));
    if (['firework', 'rpg', 'portal', 'acid', 'airstrike'].includes(id)) return Promise.all([this.load(id),this.load(id+'-projectile')]);
    if (
      ['flamethrower', 'minigun', 'sawlauncher', 'tesla', 'cryo', 'railgun', 'sonic', 'thunder'].includes(id)
    )
      return Promise.all(
        [
          id,
          ...(id === 'minigun'
            ? [
                'minigun-projectile',
                'minigun-casing',
                ...Array.from({ length: 8 }, (_, i) => `minigun-frame-${i + 1}`),
              ]
            : id === 'sawlauncher'
              ? ['sawlauncher-projectile']
              : id === 'tesla'
                ? ['tesla-projectile']
                : []),
        ].map((k) => this.load(k)),
      );
    if (['grenade', 'tank'].includes(id))
      return Promise.all((id === 'grenade' ? ['grenade'] : ['tank', 'tank-shell']).map((k) => this.load(k)));
    return Promise.all(
      Array.from({ length: 3 }, (_, i) => this.load(`${id}-frame-${i}`))
        .concat(this.load(id + '-muzzle-0'))
        .concat(this.load(`${id}-projectile`), this.load(`${id}-casing`)),
    );
  }
}

return {MANIFEST,AssetLoader};})();
const m6=(()=>{
const { asset }=m3;
const { monsterAt }=m4;

const samples = {
  alert: 'alert.mp3',
  menuClick: 'minecraft-click.mp3',
  weaponPickup: 'weapon-pickup.mp3',
  nuke: 'smash-nuke_plane.mp3',
  nukeBoom: 'smash-nuke_explosion.mp3',
  firework: 'smash-firework.mp3',
  fireworkBoom: 'smash-fireworkBoom.mp3',
  bottles: 'smash-bottles.mp3',
  bottlesBoom: 'glass_break_1.mp3',
  bottlesBoom2: 'glass_break_2.mp3',
  bottlesBoom3: 'glass_break_3.mp3',
  rpg: 'smash-rpg.mp3',
  rpgBoom: 'smash-rpgBoom.mp3',
  portal: 'smash-portal.webm',
  portalBoom: 'smash-portalBoom.webm',
  acid: 'smash-acid.mp3',
  acidBoom: 'smash-acidBoom.mp3',
  airstrike: 'smash-airstrike.mp3',
  airstrikeBoom: 'smash-airstrikeBoom.mp3',
  tap: 'hit.webm',
  pistol: 'pistol_shot.mp3',
  rifle: 'rifle_shot.mp3',
  shotgun: 'shotgun_shot.webm',
  awp: 'awp_shot.mp3',
  grenade: 'click.webm',
  grenadeBoom: 'grenade-boom.webm',
  cryo: 'frost.webm',
  shatter: 'shatter.mp3',
  tank: 'tank-shot.mp3',
  tankBoom: 'tank-boom.mp3',
  sonic: 'sonic-shot.webm',
  sawlauncher: 'sawlauncher-shot.webm',
  thunder: 'hammer-thunder.mp3',
  railgun: 'inferno-dragon-fireloop-01.mp3',
  flamethrower: 'flame-loop.mp3',
  minigun: 'minigun-loop.webm',
  reload: 'rifle_reload.webm',
  buy: 'pokypka.webm',
  burst: 'vzriv.webm',
  ric4: 'ric4.mp3',
  ric5: 'ric5.mp3',
  ric6: 'ric6.mp3',
};
const isStream = (id) => id === 'minigun' || id === 'flamethrower';
const isVoice = (id) => id.startsWith('voice:');
class AudioBus {
  constructor() {
    this.enabled = true;
    this.cache = new Map();
    this.loading = new Map();
    this.retryAudioAt = new Map();
    this.nodes = new Set();
    this.last = {};
    this.epoch = 0;
    this.sequence = 0;
    this.musicAllowed = false;
    this.musicUnlocked = false;
    this.musicRevision = 0;
    this.musicVolume = .06;
  }
  prepare() {
    if (!this.enabled || this.ctx) return;
    try {
      const ctx = (this.ctx = new AudioContext());
      this.mix = ctx.createDynamicsCompressor();
      this.mix.threshold.value = -16;
      this.mix.knee.value = 8;
      this.mix.ratio.value = 4;
      this.mix.attack.value = 0.003;
      this.mix.release.value = 0.18;
      this.channels = {};
      for (const [key, level] of Object.entries({weapon: .9, explosion: .82, voice: .85, ui: .8, loop: .72, portal: .85})) {
        const bus = ctx.createGain();
        bus.gain.value = level;
        bus.connect(this.mix);
        this.channels[key] = bus;
      }
      // A soft knee followed by a hard sample ceiling; not a true-peak limiter.
      const limiter = ctx.createWaveShaper();
      const curve = new Float32Array(65537);
      const ceiling = Math.pow(10, -2 / 20), knee = .65;
      for (let i = 0; i < curve.length; i++) {
        const x = 2 * i / (curve.length - 1) - 1, a = Math.abs(x);
        curve[i] = Math.sign(x) * (a <= knee ? a : knee + (ceiling - knee) * Math.tanh((a - knee) / (ceiling - knee)));
      }
      limiter.curve = curve;
      limiter.oversample = '4x';
      this.mix.connect(limiter);
      limiter.connect(ctx.destination);
      this.limiter = limiter;
      if (this.death) this.load(this.death);
      for (const id of ['alert', 'tap', 'burst', 'buy', 'reload', 'menuClick', 'weaponPickup', 'portal', 'portalBoom', 'fireworkBoom']) this.load(id);
    } catch {}
  }
  unlock() {
    if (!this.enabled) return;
    this.musicUnlocked = true;
    this.prepare();
    if (this.ctx?.state === 'suspended') this.ctx.resume().catch(() => {});
    this.syncMusic();
  }
  // Stream music independently of the combat voice pool and decoded sample cache.
  syncMusic() {
    if (!this.enabled || !this.musicAllowed || !this.musicUnlocked || !this.ctx || document.hidden) {
      this.music?.pause();
      return;
    }
    if (!this.music) {
      try {
        const media = new Audio(asset('assets/audio/arena-music.ogg'));
        media.preload = 'none';
        media.loop = true;
        const gain = this.ctx.createGain();
        gain.gain.value = 0;
        const source = this.ctx.createMediaElementSource(media);
        source.connect(gain);
        gain.connect(this.mix);
        this.music = media;
        this.musicGain = gain;
        this.musicSource = source;
        // Smooth both ends of the native loop without adding a second stream.
        const updateEnvelope = () => this.updateMusicEnvelope();
        for (const event of ['playing', 'timeupdate', 'seeked', 'loadedmetadata']) {
          media.addEventListener(event, updateEnvelope);
        }
      } catch { return; }
    }
    if (!this.music.paused || this.musicPending) return;
    this.musicPending = true;
    const revision = this.musicRevision;
    this.musicGain.gain.cancelScheduledValues(this.ctx.currentTime);
    this.musicGain.gain.setValueAtTime(0, this.ctx.currentTime);
    this.music.play().catch(() => {}).finally(() => {
      this.musicPending = false;
      if (!this.enabled || !this.musicAllowed || document.hidden) this.music.pause();
      else if (revision !== this.musicRevision && this.music.paused) this.syncMusic();
    });
  }
  updateMusicEnvelope() {
    if (!this.music || !this.musicGain || !this.ctx || this.music.paused) return;
    const duration = this.music.duration, position = this.music.currentTime;
    const edge = .8;
    const envelope = Number.isFinite(duration) && duration > 0
      ? Math.max(0, Math.min(1, position / edge, (duration - position) / edge)) : 1;
    const now = this.ctx.currentTime, gain = this.musicGain.gain;
    if (typeof gain.cancelAndHoldAtTime === 'function') gain.cancelAndHoldAtTime(now);
    else { const value = gain.value; gain.cancelScheduledValues(now); gain.setValueAtTime(value, now); }
    gain.setTargetAtTime(this.musicVolume * envelope, now, .08);
  }
  setMusicAllowed(allowed) {
    allowed = !!allowed;
    if (allowed !== this.musicAllowed) this.musicRevision++;
    this.musicAllowed = allowed;
    // Resume even if the first gesture happened while a menu was open.
    this.syncMusic();
  }
  setEnabled(enabled) {
    this.enabled = !!enabled;
    this.musicRevision++;
    if (!this.enabled) this.stop();
    this.syncMusic();
  }
  load(id) {
    if (!this.ctx) return;
    if (this.cache.has(id)) return Promise.resolve(this.cache.get(id));
    if (this.loading.has(id)) return this.loading.get(id);
    if (Date.now() < (this.retryAudioAt.get(id) || 0)) return Promise.resolve(null);
    const name = isVoice(id) ? 'death/' + id.slice(6) : 'audio/' + samples[id];
    const job = (async () => {
      try {
        const response = await fetch(asset('assets/' + name));
        if (!response.ok) throw Error('Missing audio');
        const buf = await this.ctx.decodeAudioData(await response.arrayBuffer());
        this.cache.set(id, buf);
        this.retryAudioAt.delete(id);
        return buf;
      } catch {
        this.retryAudioAt.set(id, Date.now() + 2000);
        return null;
      } finally {
        this.loading.delete(id);
      }
    })();
    this.loading.set(id, job);
    return job;
  }
  warm(id) {
    if (!this.ctx) return;
    if (samples[id]) this.load(id);
    if (id === 'cryo') this.load('shatter');
    if (samples[id + 'Boom']) this.load(id + 'Boom');
    if (id === 'bottles') { this.load('bottlesBoom2'); this.load('bottlesBoom3'); }
    if (['minigun', 'pistol', 'shotgun', 'awp', 'rifle'].includes(id))
      for (const n of [4, 5, 6]) this.load('ric' + n);
  }
  // The alert uses the combat clock so pause, interruptions and slow effects never queue sounds.
  warning(seconds) {
    if (seconds == null || !this.enabled || !this.ctx || this.ctx.state !== 'running') {
      if (this.alertNode) {
        this.finish(this.alertNode, 0.04);
        this.alertNode = null;
      }
      return;
    }
    const buffer = this.cache.get('alert');
    if (!buffer || seconds >= buffer.duration - 0.015) return;
    const ctx = this.ctx;
    if (this.alertNode && Math.abs(ctx.currentTime - this.alertStart - seconds) < 0.125) return;
    this.warning(null);
    const n = ctx.createBufferSource();
    n.buffer = buffer;
    if (!this.admit('alert')) return;
    this.track(n, 'alert', 0.54);
    this.alertNode = n;
    this.alertStart = ctx.currentTime - seconds;
    n.start(ctx.currentTime, seconds);
  }
  scene(stage) {
    this.death = 'voice:' + monsterAt(stage).voice;
    this.load(this.death);
    // Release decoded voices away from the active scene. Playing nodes keep their buffer.
    for (const key of this.cache.keys()) if (isVoice(key) && key !== this.death) this.cache.delete(key);
  }
  finish(n, duration = 0.045) {
    if (n.ending) return;
    n.ending = true;
    const t = this.ctx.currentTime;
    const g = n.vol.gain;
    g.cancelScheduledValues(t);
    g.setValueAtTime(g.value, t);
    g.linearRampToValueAtTime(0, t + duration);
    n.stop(t + duration + 0.006);
  }
  portalSound(field) {
    if (!this.enabled || !this.ctx || this.ctx.state !== 'running' || field.collapsed) return;
    if (field.sound && !field.sound.ending && this.nodes.has(field.sound)) return;
    const buf = this.cache.get('portal');
    if (!buf) { this.load('portal'); return; }
    if (!this.admit('portal', true)) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const n = ctx.createBufferSource();
    n.buffer = buf;
    n.loop = true;
    n.portalField = field;
    const gain = this.track(n, 'portal', 0);
    gain.setValueAtTime(0, t);
    gain.linearRampToValueAtTime(.26, t + .055);
    field.sound = n;
    n.start(t, Math.max(0, field.age) % buf.duration);
  }
  endPortalSound(field) {
    const n = field.sound;
    field.sound = null;
    if (n && this.nodes.has(n)) this.finish(n, .08);
  }
  stopLoops() {
    this.sequence++;
    for (const n of this.nodes) if (n.loop && !n.portalField) this.finish(n, 0.066);
  }
  stop(keepUI = false) {
    this.keepUI = keepUI;
    this.warning(null);
    this.epoch++;
    this.sequence++;
    this.last = {};
    for (const n of this.nodes) if (!keepUI || !['menuClick','buy','weaponPickup'].includes(n.key)) this.finish(n, 0.014);
  }
  defeat() {
    this.warning(null);
    for (const n of this.nodes) if (isVoice(n.key)) this.finish(n, 0.14);
    this.play('burst', 0.32);
    this.play(this.death, 0.58);
  }
  ricochet() {
    const t = this.ctx?.currentTime || 0;
    if (t - (this.last.ric ?? -1) < 0.23) return;
    this.last.ric = t;
    const id = 4 + Math.floor(Math.random() * 3);
    this.play('ric' + id, [0.42, 0.84, 0.64][id - 4]);
  }
  play(id, volume = 0.35, loop = false, onStart = null) {
    if (!this.enabled || !this.ctx || !id) return;
    if (id === 'tesla') return this.pulse('tesla', 0.045);
    const ctx = this.ctx,
      t = ctx.currentTime;
    if (loop && Array.from(this.nodes).some((n) => n.key === id && n.loop && !n.ending)) return;
    if (t - (this.last[id] ?? -10) < 0.026 && !isVoice(id) && id !== 'portalBoom') return;
    this.last[id] = t;
    const buf = this.cache.get(id);
    if (buf) return this.start(id, buf, volume, loop, onStart);
    const epoch = this.epoch,
      seq = this.sequence;
    this.load(id).then((buffer) => {
      if ((epoch !== this.epoch && !(['menuClick','buy','weaponPickup'].includes(id) && this.keepUI)) || !this.enabled || (loop && seq !== this.sequence)) return;
      if (!loop && !isVoice(id) && id !== 'burst' && ctx.currentTime - t > (id === 'portalBoom' ? 0.75 : 0.25)) return;
      if (buffer) this.start(id, buffer, volume, loop, onStart);
      else if (id !== 'railgun') this.pulse('fallback', 0.08);
    });
  }
  priority(key, loop = false) {
    if (key === 'portal' || key === 'portalBoom') return 5;
    if (['nukeBoom', 'nuke', 'alert', 'burst'].includes(key)) return 4;
    if (isVoice(key) || key.endsWith('Boom') || loop) return 3;
    if (['menuClick', 'weaponPickup', 'buy', 'reload'].includes(key)) return 2;
    return key === 'tesla' || key === 'fallback' || key.startsWith('ric') ? 0 : 1;
  }
  admit(key, loop = false) {
    const active = [...this.nodes].filter(n => !n.ending);
    const priority = this.priority(key, loop);
    const same = active.filter(n => n.key === key);
    const limit = key === 'portal' ? 4 : loop || ['nuke', 'nukeBoom', 'alert'].includes(key) ? 1 : key === 'tesla' ? 3 : 4;
    if (same.length >= limit) return false;
    // Bound fading tails too; reserve four slots for important effects.
    // Reserve four additional bounded slots exclusively for portal audio.
    const portal = key === 'portal' || key === 'portalBoom';
    if (this.nodes.size >= (portal ? 32 : 28)) return false;
    if (active.length < (portal ? 28 : priority >= 3 ? 24 : 20)) return true;
    const victim = active.filter(n => !n.loop && this.priority(n.key) < priority)
      .sort((a,b) => this.priority(a.key) - this.priority(b.key) || a.startedAt - b.startedAt)[0];
    if (!victim) return false;
    this.finish(victim, .025);
    return true;
  }
  track(n, key, level) {
    const gain = this.ctx.createGain();
    gain.gain.value = level;
    n.vol = gain;
    n.key = key;
    n.startedAt = this.ctx.currentTime;
    n.connect(gain);
    const category = isVoice(key) ? 'voice' :
      ['menuClick','weaponPickup','buy','reload','alert'].includes(key) ? 'ui' :
      ['portal','portalBoom'].includes(key) ? 'portal' :
      key.endsWith('Boom') || key === 'burst' || key === 'nuke' ? 'explosion' :
      isStream(key) || key === 'railgun' ? 'loop' : 'weapon';
    gain.connect(this.channels[category]);
    this.nodes.add(n);
    n.onended = () => {
      this.nodes.delete(n);
      if (n.portalField?.sound === n) n.portalField.sound = null;
      n.portalField = null;
      if (this.alertNode === n) this.alertNode = null;
      n.disconnect();
      gain.disconnect();
    };
    return gain.gain;
  }
  pulse(id, level) {
    if (!this.enabled || !this.ctx || !this.admit(id)) return;
    const ctx = this.ctx,
      t = ctx.currentTime,
      n = ctx.createOscillator(),
      electric = id === 'tesla';
    n.type = electric ? 'sawtooth' : 'triangle';
    n.frequency.setValueAtTime(electric ? 125 : 230, t);
    n.frequency.exponentialRampToValueAtTime(56, t + 0.09);
    const gain = this.track(n, id, level);
    gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
    n.start(t);
    n.stop(t + 0.13);
  }
  start(id, buf, volume, loop, onStart = null) {
    const ctx = this.ctx,
      t = ctx.currentTime;
    if (loop && Array.from(this.nodes).some((n) => n.key === id && n.loop && !n.ending)) return;
    if (!this.admit(id, loop)) return;
    const n = ctx.createBufferSource();
    n.buffer = buf;
    n.loop = loop;
    // Source files have been normalized; retire legacy per-monster boosts.
    volume = Math.max(0, Math.min(1, Number.isFinite(volume) ? volume : 0));
    const gain = this.track(n, id, volume);
    if (loop) {
      gain.setValueAtTime(0, t);
      gain.linearRampToValueAtTime(volume, t + .035);
    }
    if (id === 'rifle') {
      // The reference clip begins with an isolated report followed by a quiet gap,
      // then a continuous burst. Play the isolated report for each game event.
      gain.setValueAtTime(volume, t + 0.266);
      gain.linearRampToValueAtTime(0, t + 0.34);
      n.start(t, 0.064, 0.34);
    } else if (!loop && isStream(id)) {
      gain.setValueAtTime(volume, t + 0.07);
      gain.linearRampToValueAtTime(0, t + 0.21);
      n.start(t, 0, 0.22);
    } else {
      // Let one-shots, including the echo of the AWP, reach their natural end.
      n.start(t, id === 'tap' ? 0.205 : 0);
    }
    if (onStart) onStart(ctx, n, t);
  }
}

return {AudioBus};})();
const m9=(()=>{
const { budget, weaponById }=m5;
const { monsterAt }=m4;
const bases = [
  110, 340, 670, 1080, 2150, 1540, 1860, 2200, 2400, 3950, 2750, 2900, 5300, 3250, 5500, 3660, 4020, 4390,
  4780, 7320, 5250, 5500, 5950, 6440, 10700,
];
const stageOf = (k) => k % 25;
const lap = (k) => Math.floor(k / 25);
const maxHP = (k) =>
  lap(k) === 0
    ? Math.round(bases[k] * 1.135 ** k * (k < 3 ? 1 : k < 8 ? 1.2 : k < 15 ? 1.65 : 2.15))
    : Math.round(
        (1750 + bases[stageOf(k)] * 0.85) *
          1.135 ** Math.min(32, 25 + stageOf(k)) *
          (1 + Math.min(2, (lap(k) - 1) * 0.19)),
      );
const pot = (k) =>
  budget(stageOf(k)) * (monsterAt(stageOf(k)).boss ? 2 : 1) + (lap(k) ? budget(22) : 0);
// Each pair of upgrades is priced against the encounter that released it.
const MAX_POWER = 64;
const cap = (s) => Math.min(MAX_POWER, (s.kills + 1) * 2);
const price = (s) => Math.max(5, 5 * Math.round(pot(Math.floor(s.power / 2)) * (s.power % 2 ? 0.6 : 0.3) / 5));
const damage = (s, id) => weaponById(id).damage * 1.10 ** s.power;
const score = (s) => {
  const kills = Math.max(s.kills, Number.isSafeInteger(s.bestKills) ? s.bestKills : 0);
  return kills * 100 + Math.floor(kills / 25) * 1500 +
    [5, 10, 13, 15, 20, 25].filter((i) => i <= stageOf(kills)).length * 250;
};
const payout = (k, hp) => Math.floor((pot(k) * 0.6 * (maxHP(k) - hp)) / maxHP(k));
const prize = (s) => Math.max(8, Math.round(pot(s.kills) * 0.24));

return {stageOf,lap,maxHP,pot,MAX_POWER,cap,price,damage,score,payout,prize};})();
const m8=(()=>{
const { WEAPONS, weaponById, budget }=m5;
const { maxHP, pot, payout, price, cap, prize, score }=m9;
const week = (d) => Math.floor((d + 3) / 7);
const day = (now = Date.now()) => Math.floor((now + 10800000) / 86400000);
function fresh() {
  return {
    v: 5,
    milestones: 0,
    kills: 0,
    hp: maxHP(0),
    coins: 0,
    power: 0,
    owned: ['tap'],
    equipped: 'tap',
    remainder: 0,
    hero: 100,
    sound: true,
    stamp: 0,
    tokens: [],
    noAds: false,
    noReload: false,
    superPack: false,
    hasHerobrine: false,
    daily: { date: 0, claimed: 0, kills: 0, weak: 0, used: [] },
  };
}
function today(s, date = day()) {
  s.milestones = (s.milestones || 0) | s.daily.claimed;
  if (!s.extra) s.extra = { streak: 1, last: date, streakClaim: false, week: week(date), weekBase: score(s), ranked: false, rankClaim: false, claimed: 0, interrupts: 0 };
  const e = s.extra;
  if (date > e.last) { e.streak = date === e.last + 1 ? e.streak + 1 : 1; e.last = date; if(e.streak === 1) e.streakClaim = false; }
  if (week(date) > e.week) { e.week = week(date); e.weekBase = score(s); }
  if (date > s.daily.date) { s.daily = { ...fresh().daily, date }; e.claimed = 0; e.interrupts = 0; }
  const d = s.daily;
  return [
    ['Подарок дня', 1, 1],
    ['Победи трёх мобов', d.kills, 3],
    ['Сорви 20 атак', e.interrupts, 20],
    ['Используй три оружия', d.used.length, 3],
    ['Победи 5 мобов', d.kills, 5], ['Победи 15 мобов', d.kills, 15], ['Победи 20 мобов', d.kills, 20],
    ['Сорви 30 атак', e.interrupts, 30], ['Сорви 50 атак', e.interrupts, 50],
    ['Используй 5 оружий', d.used.length, 5], ['Используй 10 оружий', d.used.length, 10],
    ['Заходи 7 дней подряд', e.streak, 7], ['Попади в топ-10 рейтинга', Number(e.ranked), 1],
    ['Победи 1 моба', d.kills, 1], ['Победи 10 мобов', d.kills, 10], ['Победи 25 мобов', d.kills, 25],
    ['Сорви 5 атак', e.interrupts, 5], ['Сорви 10 атак', e.interrupts, 10], ['Сорви 75 атак', e.interrupts, 75],
    ['Используй 2 оружия', d.used.length, 2],
  ].map(([name, value, goal], i) => ({
    name,
    value: Math.min(value, goal),
    goal,
    ready: value >= goal,
    got: i === 11 ? e.streakClaim : i === 12 ? e.rankClaim : !!((i < 4 ? d.claimed : e.claimed) & (1 << i)),
    amount: i < 4 ? prize(s) * (i ? 2 : 1) : Math.max(1, Math.round(Math.min(prize(s), 1500) * (i === 11 ? 4 : i >= 13 ? [0.2,0.6,1,0.3,0.5,1,0.2][i-13] : 1))),
  }));
}
function claim(s, i, date) {
  const q = today(s, date)[i];
  if (!q || !q.ready || q.got) return 0;
  if (i < 4) { s.daily.claimed |= 1 << i; s.milestones |= 1 << i; }
  else if (i === 11) s.extra.streakClaim = true;
  else if (i === 12) s.extra.rankClaim = true;
  else s.extra.claimed |= 1 << i;
  s.coins += q.amount;
  unlock(s);
  return q.amount;
}
function unlock(s) {
  if (magnetQA && !s.owned.includes('magnet')) s.owned.push('magnet');
  for (const w of WEAPONS) if (w.level <= s.kills + 1 && !s.owned.includes(w.id)) s.owned.push(w.id);
  if (mastered(s) && !s.owned.includes('nuke')) s.owned.push('nuke');
  if (!mastered(s)) { s.owned = s.owned.filter(id=>id !== 'nuke'); if(s.equipped==='nuke') s.equipped='tap'; }
  return s;
}
function equip(s, id) {
  if (!weaponById(id) || !s.owned.includes(id)) return false;
  s.equipped = id;
  return true;
}
function upgrade(s) {
  if (s.power >= cap(s) || s.coins < price(s)) return false;
  s.coins -= price(s);
  s.power++;
  return true;
}
function hit(s, amount, id, weak) {
  if (s.hp <= 0 || !Number.isFinite(amount) || amount <= 0) return null;
  // Preserve fractions across hits, including the first 10% increase on the sword.
  const effective = amount + s.remainder;
  if (s.secretBoss) {
    const dealt = Math.min(s.hp, Math.max(1, Math.round(effective)));
    s.hp -= dealt;
    s.remainder = s.hp ? Math.max(-0.5, effective - dealt) : 0;
    return {dealt, gain:0, dead:s.hp===0};
  }
  const dealt = Math.min(s.hp, Math.max(1, Math.round(effective))),
    before = payout(s.kills, s.hp);
  s.hp -= dealt;
  const dead = s.hp === 0;
  const gain = s.practice ? 0 : (dead ? pot(s.kills) : payout(s.kills, s.hp)) - before;
  s.coins += gain;
  s.remainder = dead ? 0 : Math.max(-0.5, effective - dealt);

  if (!s.practice && !s.daily.used.includes(id)) s.daily.used.push(id);
  if (dead) {
    if (!s.practice) s.daily.kills++;
    s.kills++;
    if (!s.practice) s.bestKills = Math.max(s.bestKills || 0, s.kills);
    if (!s.practice) unlock(s);
    s.hp = maxHP(s.kills);
    s.hero = 100;
  }
  return { dealt, gain, dead };
}
function valid(s) {
  const int = (v, max = Number.MAX_SAFE_INTEGER) => Number.isSafeInteger(v) && v >= 0 && v <= max;
  if (
    !s ||
    ![3, 4, 5].includes(s.v) ||
    !int(s.kills, 1e7) ||
    !int(s.hp, maxHP(s.kills)) ||
    !s.hp ||
    !int(s.coins) ||
    !int(s.power, s.v === 5 ? cap({kills: 1e7}) : cap(s)) ||
    (s.runEpoch !== undefined && !int(s.runEpoch)) ||
    !int(s.stamp) ||
    !int(s.hero, 100)
  )
    return null;
  const migrate = (id) => id === 'cryo' ? 'firework' : id;
  if(Array.isArray(s.owned)&&Array.isArray(s.daily?.used)) s={...s,owned:[...new Set(s.owned.map(migrate))],equipped:migrate(s.equipped),daily:{...s.daily,used:[...new Set(s.daily.used.map(migrate))]}};
  if (s.v < 5 && Array.isArray(s.owned) && Array.isArray(s.daily?.used)) {
    s = {
      ...s,
      owned: [...new Set(s.owned.map(migrate))],
      equipped: migrate(s.equipped),
      daily: { ...s.daily, used: [...new Set(s.daily.used.map(migrate))] },
      milestones: s.daily.claimed,
    };
  }
  const d = s.daily;
  if (
    typeof s.sound !== 'boolean' ||
    s.practice ||
    !Array.isArray(s.owned) ||
    !s.owned.every(weaponById) ||
    !s.owned.includes('tap') ||
    !s.owned.includes(s.equipped) ||
    !Array.isArray(s.tokens) ||
    !s.tokens.every((t) => typeof t === 'string') ||
    !d ||
    ![d.date, d.claimed, d.kills, d.weak].every((n) => int(n)) ||
    !Array.isArray(d.used) ||
    !d.used.every(weaponById)
  )
    return null;
  if (s.v === 3) {
    // Migrate on a copy so a previous-format backup can still be read.
    if (s.power > 32 || s.power > s.kills + 1) return null;
    s = { ...s, owned: [...s.owned], v: 4, power: s.power * 2, remainder: 0 };
    for (const [id, n] of Object.entries(s.tuning || {})) {
      const w = weaponById(migrate(id));
      if (!w || !int(n, 5)) return null;
      const base = budget(id === 'firework' ? 13 : Math.max(10, w.level - 1));
      for (let j = 0; j < n; j++) s.coins += Math.round(base * (1.85 + 1.6 * j));
    }
    delete s.tuning;
    delete s.xp;
  }
  if (!Number.isFinite(s.remainder) || Math.abs(s.remainder) > 0.500001 || !int(s.coins)) return null;
  if (s.extra && (!['streak','last','week','weekBase','claimed','interrupts'].every(k=>int(s.extra[k])) || !['streakClaim','ranked','rankClaim'].every(k=>typeof s.extra[k]==='boolean'))) delete s.extra;
  if (!int(s.milestones, 15) || !int(d.claimed, 15)) return null;
  s.noAds = s.noAds === true;
  s.noReload = s.noReload === true;
  s.superPack = s.superPack === true;
  s.hasHerobrine = s.hasHerobrine === true || s.superPack;
  if (s.superPack) { s.noAds = true; if (!s.owned.includes("magnet")) s.owned.push("magnet"); }
  else if (!magnetQA) { s.owned = s.owned.filter(id => id !== "magnet"); if (s.equipped === "magnet") s.equipped = "tap"; }
  s.v = 5;
  s.bestKills = Math.max(s.kills, int(s.bestKills, 1e7) ? s.bestKills : 0);
  s.milestones |= d.claimed;
  delete s.masterPractice;
  return unlock(s);
}

function progress(s) {
  const wins = Math.min(25, s.kills),
    items = WEAPONS.filter((w) => s.owned.includes(w.id)).length;
  const goals = [0, 1, 2, 3].filter((i) => s.milestones & (1 << i)).length;
  return {
    wins,
    items,
    goals,
    percent: Math.floor((100 * (wins + items + goals)) / (25 + WEAPONS.length + 4)),
  };
}
function mastered(s) {
  return !!s.masterPractice || (s.kills >= 25 && s.milestones === 15 && WEAPONS.every(w=>s.owned.includes(w.id)));
}

return {day,fresh,today,claim,unlock,equip,upgrade,hit,valid,progress,mastered};})();
const m7=(()=>{
const { fresh, valid }=m8;
const { maxHP, cap, pot }=m9;
const { WEAPONS, weaponById, NUKE }=m5;
const { MONSTERS }=m4;
const oldMax = [
  10, 100, 1000, 1e4, 1e5, 1e6, 1e7, 2e7, 3e7, 5e7, 1e8, 25e7, 1e9, 18e8, 27e8, 4e9, 58e8, 85e8, 12e9, 19e9,
  24e9, 35e9, 48e9, 65e9, 9e10,
];
const hpKeys = [
  'SaveCurHP',
  'SaveCurHPs',
  'skelHP',
  'kripHPY',
  'svinHP',
  'spidHP',
  'gastHP',
  'strazhHP',
  'razboinikHP',
  'piglinsHP',
  'isushHP',
  'burHP',
  'dragHP',
];
function parse(v) {
  try {
    return typeof v === 'string' ? JSON.parse(v) : v;
  } catch {
    return null;
  }
}
function get(k) {
  try {
    const value = localStorage.getItem(k);
    return parse(value) ?? (k === 'CurrentMob' ? value : null);
  } catch {
    return null;
  }
}
function legacy(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const c3 = raw.Money != null && (raw.Tap != null || raw.CurrentMob != null || raw.SaveCurHP != null);
  let i = raw.stage,
    hp = raw.hp;
  if (c3) {
    const name = String(raw.CurrentMob || '')
      .toLowerCase()
      .replace(/[- ]/g, '');
    i = MONSTERS.slice(0, 13).findIndex(
      (m) => name && m.name.toLowerCase().replace(/[- ]/g, '').startsWith(name),
    );
    if (i < 0) {
      const ids = [
        'zonbe',
        'endermen',
        'skelet',
        'krip',
        'svin',
        'spidor',
        'gast',
        'strazh',
        'razboinik',
        'piglins',
        'isush',
        'bur',
        'drag',
      ];
      i = Math.max(0, ids.indexOf(name));
      if (name === 'final') i = 13;
    }
    while (i < 13 && Number(raw[hpKeys[i]] ?? -1) === 0) i++;
    hp = Number(raw[hpKeys[i]] ?? oldMax[i]);
  } else if (
    !Number.isInteger(raw.version) ||
    raw.version < 2 ||
    raw.version > 8 ||
    !Number.isInteger(i) ||
    i < 0 ||
    i > 24 ||
    !Number.isFinite(hp) ||
    (raw.coins === 500000000 && Object.keys(raw.guns || {}).length >= 15)
  )
    return null;
  const s = fresh();
  s.kills = i + (hp === 0 ? 1 : 0);
  s.hp = hp > 0 ? Math.max(1, Math.round(maxHP(i) * Math.min(1, hp / oldMax[i]))) : maxHP(s.kills);
  s.power = Math.min(
    cap(s),
    2 *
      Math.max(
        0,
        s.kills - 1,
        Number(c3 ? Math.floor(Math.log10(Math.max(1, raw.Tap || 1))) : raw.arsenalLevel - 1) || 0,
      ),
  );
  s.coins = Math.round(Math.min(pot(s.kills) * 2, Math.max(0, Number(c3 ? raw.Money : raw.coins) || 0)));
  s.owned = WEAPONS.filter((w) => w.id === 'tap' || (c3 ? w.level <= s.kills : raw.guns?.[w.id] > 0)).map(
    (w) => w.id,
  );
  if (s.owned.includes(raw.equipped)) s.equipped = raw.equipped;
  else if (c3) s.equipped = s.owned.at(-1);
  s.noAds = raw.noAds === true;
  if (Array.isArray(raw.processedTokens)) s.tokens = raw.processedTokens.filter((t) => typeof t === 'string');
  return valid(s);
}
async function construct() {
  const name = 'c3-localstorage-j94zzmovqiy';
  try {
    if (indexedDB.databases && !(await indexedDB.databases()).some((x) => x.name === name)) return null;
    return await new Promise((resolve) => {
      const open = indexedDB.open(name);
      open.onupgradeneeded = () => open.transaction.abort();
      open.onerror = open.onblocked = () => resolve(null);
      open.onsuccess = () => {
        const db = open.result,
          k = 'keyvaluepairs';
        if (!db.objectStoreNames.contains(k)) {
          db.close();
          return resolve(null);
        }
        const tx = db.transaction(k, 'readonly'),
          st = tx.objectStore(k),
          values = {};
        for (const key of [...hpKeys, 'Money', 'Tap', 'CurrentMob', 'kripHP']) {
          const req = st.get(key);
          req.onsuccess = () => (values[key] = req.result);
        }
        tx.oncomplete = () => {
          db.close();
          values.kripHPY ??= values.kripHP;
          resolve(legacy(values));
        };
        tx.onabort = () => {
          db.close();
          resolve(null);
        };
      };
    });
  } catch {
    return null;
  }
}
class SaveManager {
  constructor(service) {
    this.net = service;
    this.key = 'mvm3.' + service.uid;
    this.cloudTask = Promise.resolve(false);
    this.saved = -1;
  }
  async load() {
    this.key = 'mvm3.' + this.net.uid;
    // Older builds created the local key before the SDK resolved its user ID.
    let previous = null;
    if (this.net.uid !== 'local' && !get(this.key) && !this.net.remote) {
      const owner = get('mvm3.transfer');
      if (!owner || owner === this.net.uid) {
        previous = valid(get('mvm3.local'));
        if (previous)
          try {
            localStorage.setItem('mvm3.transfer', JSON.stringify(this.net.uid));
          } catch {}
      }
    }
    const primary = valid(get(this.key)), backup = valid(get(this.key + '.bak'));
    const local = primary || backup || previous,
      remote = valid(parse(this.net.remote));
    // Merge only the monotonic historical record, not balances.
    if (local && remote) local.bestKills = remote.bestKills = Math.max(local.bestKills || 0, remote.bestKills || 0, local.kills, remote.kills);
    // Preserve the cloud-confirmed purchase ledger when snapshots disagree.
    if (local && remote) {
      const a = new Set(local.tokens), b = new Set(remote.tokens);
      if (a.size !== b.size || [...a].some(token => !b.has(token))) {
        // Do not merge coin balances or token lists: pending local purchases
        // must be replayed by the SDK against the confirmed cloud snapshot.
        console.warn('Purchase ledger conflict; retaining cloud economy');
        // A newer explicit campaign restart is independent of payment history.
        if ((local.runEpoch || 0) > (remote.runEpoch || 0)) {
          for (const key of ['kills', 'hp', 'hero', 'remainder', 'runEpoch']) remote[key] = local[key];
          remote.stamp = Math.max(local.stamp, remote.stamp);
        }
        return remote;
      }
      for (const key of ['noAds', 'noReload', 'superPack', 'hasHerobrine']) {
        if (local[key] || remote[key]) local[key] = remote[key] = true;
      }
      if (local.superPack || remote.superPack) {
        for (const state of [local, remote]) {
          state.noAds = state.hasHerobrine = true;
          if (!state.owned.includes('magnet')) state.owned.push('magnet');
        }
      }
    }
    // Explicit restarts and revivals supersede older campaign snapshots.
    if (local && remote && (local.runEpoch || 0) !== (remote.runEpoch || 0))
      return (local.runEpoch || 0) > (remote.runEpoch || 0) ? local : remote;
    // A snapshot is an atomic economy/progress record. Prefer the newer one,
    // rather than rolling back purchases or upgrades based on combat HP.
    if (local && remote && local.stamp !== remote.stamp)
      return remote.stamp > local.stamp ? remote : local;
    if (local || remote) return !local || remote?.stamp > local.stamp ? remote : local;
    let old = legacy(parse(this.net.old));
    const owner = get('mvm3.transfer');
    if (!old && (!owner || owner === this.net.uid)) {
      for (let i = 8; i >= 2 && !old; i--)
        old =
          legacy(get('mvm2.stage' + i + '.snapshot')) || legacy(get('mvm2.stage' + i + '.snapshot.backup'));
      old ??= await Promise.race([construct(), new Promise((r) => setTimeout(() => r(null), 1250))]);
      if (!old)
        old = legacy(Object.fromEntries(['Money', 'Tap', 'CurrentMob', ...hpKeys].map((k) => [k, get(k)])));
      if (old)
        try {
          localStorage.setItem('mvm3.transfer', JSON.stringify(this.net.uid));
        } catch {}
    }
    this.migrated = !!old;
    // Never overwrite an unreadable existing profile with a fresh one.
    const unreadable = [this.key, this.key + ".bak"].some(key => {
      try { return localStorage.getItem(key) !== null; } catch { return false; }
    }) || this.net.remote != null;
    this.recoveryBlocked = !old && unreadable;
    if (this.recoveryBlocked) console.error("Save recovery required; writes disabled");
    return old || fresh();
  }
  write(s, cloud = false) {
    if (this.recoveryBlocked || !valid(JSON.parse(JSON.stringify(s)))) return Promise.resolve(false);
    const before = s.stamp;
    s.stamp = 0;
    const digest = JSON.stringify(s);
    s.stamp = before;
    if (this.digest !== digest) {
      s.stamp = Math.max(before + 1, this.net.now());
      this.digest = digest;
      try {
        const prev = get(this.key);
        if (valid(prev)) localStorage.setItem(this.key + '.bak', JSON.stringify(prev));
        localStorage.setItem(this.key, JSON.stringify(s));
        this.local = true;
      } catch {
        this.local = false;
        this.digest = null;
      }
    }
    if (cloud && this.net.cloud && this.saved !== s.stamp) {
      const data = JSON.parse(JSON.stringify(s));
      this.cloudTask = this.cloudTask.then(async () => {
        if (this.saved >= data.stamp) return true;
        try {
          await this.net.push(data);
          this.saved = data.stamp;
          return true;
        } catch {
          return false;
        }
      });
    }
    return this.cloudTask;
  }
}

return {legacy,SaveManager};})();
const m10=(()=>{
// Animation frames follow the order of object 62 in the April Construct export.
const NAMES = [
  'Фиксай',
  'Тумка',
  'Тутмаус',
  'МистерБист',
  'Владус',
  'Лололошка',
  'Эдисон',
  'Юни',
  'ФиксПлей',
  'Нубик',
  'Компот',
  'Влад А4',
  'Доомер',
];
const FRAMES = [
  [313, 1, 329, 375],
  [1, 1, 310, 398],
  [306, 738, 309, 365],
  [644, 1, 309, 383],
  [617, 1025, 299, 374],
  [1, 1025, 289, 384],
  [292, 1105, 307, 356],
  [601, 1537, 273, 339],
  [637, 513, 310, 370],
  [1, 1537, 248, 345],
  [313, 378, 322, 358],
  [251, 1537, 262, 314],
  [1, 513, 303, 376],
];

const MINERS = FRAMES.map((frame, i) => ({
  name: NAMES[i].toUpperCase(),
  sprite: 'miners-april',
  frame,
  handX: [0.85, 0.85, 0.85, 0.84, 0.85, 0.84, 0.85, 0.84, 0.86, 0.84, 0.85, 0.85, 0.84][i],
  handY: [0.54, 0.53, 0.49, 0.52, 0.52, 0.53, 0.51, 0.51, 0.53, 0.51, 0.52, 0.52, 0.52][i],
}));
const minerAtStage = (i) => MINERS[i === 12 ? 1 : i === 1 ? 12 : i % MINERS.length];

return {NAMES,FRAMES,MINERS,minerAtStage};})();
const m12=(()=>{
// Silhouette-safe ring centers, including both idle frames.
const targets={"zonbe":[[0.49,0.29],[0.63,0.63],[0.36,0.45],[0.57,0.72],[0.58,0.36]],"slender":[[0.49,0.29],[0.63,0.63],[0.36,0.45],[0.47,0.7],[0.58,0.36]],"skelet":[[0.49,0.29],[0.63,0.61],[0.36,0.45],[0.5,0.72],[0.58,0.36]],"krip":[[0.51,0.28],[0.37,0.62],[0.64,0.45],[0.52,0.67],[0.54,0.38]],"svin":[[0.49,0.29],[0.59,0.61],[0.36,0.45],[0.5,0.72],[0.58,0.36]],"spidor":[[0.51,0.49],[0.63,0.63],[0.41,0.52],[0.5,0.72],[0.72,0.44]],"gast":[[0.49,0.29],[0.63,0.63],[0.36,0.45],[0.5,0.72],[0.58,0.36]],"strazh":[[0.49,0.3],[0.6,0.63],[0.36,0.45],[0.5,0.72],[0.58,0.36]],"razboinik":[[0.49,0.29],[0.63,0.63],[0.4,0.45],[0.54,0.73],[0.58,0.36]],"piglins":[[0.49,0.29],[0.63,0.63],[0.36,0.45],[0.53,0.69],[0.58,0.36]],"isush":[[0.49,0.3],[0.48,0.63],[0.36,0.44],[0.5,0.53],[0.58,0.36]],"warden":[[0.49,0.43],[0.63,0.63],[0.39,0.43],[0.5,0.72],[0.59,0.46]],"drag":[[0.53,0.31],[0.53,0.62],[0.36,0.45],[0.5,0.72],[0.48,0.4]],"m15":[[0.49,0.29],[0.63,0.63],[0.36,0.46],[0.54,0.72],[0.58,0.36]],"m17":[[0.49,0.29],[0.63,0.63],[0.39,0.46],[0.5,0.72],[0.58,0.36]],"m25":[[0.49,0.29],[0.6,0.6],[0.37,0.46],[0.51,0.72],[0.58,0.36]],"huggy":[[0.4905,0.2903],[0.6698,0.6153],[0.3349,0.4611],[0.454,0.7306],[0.5794,0.3597]],"blue":[[0.4894,0.2903],[0.6299,0.6306],[0.3595,0.45],[0.4834,0.7069],[0.5801,0.3597]],"toy-chica":[[0.4895,0.2903],[0.6302,0.6306],[0.3593,0.45],[0.4596,0.6806],[0.5793,0.3597]],"herobrine":[[0.4903,0.2903],[0.6306,0.6307],[0.3403,0.4119],[0.4778,0.7067],[0.5806,0.3602]],"catnap":[[0.4903,0.2902],[0.6583,0.6042],[0.3597,0.4494],[0.4306,0.7619],[0.5806,0.3601]],"seek":[[0.4903,0.2903],[0.6333,0.6292],[0.3472,0.4483],[0.4375,0.7158],[0.5806,0.3602]],"verity":[[0.5097,0.2899],[0.3694,0.6302],[0.6403,0.4497],[0.5,0.7205],[0.4194,0.3594]],"sahur":[[0.5061,0.2833],[0.6231,0.5972],[0.3906,0.5139],[0.4802,0.7],[0.5805,0.3597]],"prototype":[[0.5014,0.2857],[0.6306,0.6459],[0.3597,0.4498],[0.5194,0.6976],[0.5194,0.3678]]};

return {targets};})();
const m13=(()=>{
/** Lightweight fixed-cap 2D fragments for Minecraft-style mobs. No gore, no full physics engine.
 * Fragments are source-rects of the original texture, so effects still match every mob art. */
const TAU = Math.PI * 2;
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
// Original smoke texture routine from Smash weapons_v149.js.
const rand=(a,b)=>a+Math.random()*(b-a);
function makeSmokeTexture(size=160,green=false,gas=false){const c=document.createElement('canvas');c.width=c.height=size;const g=c.getContext('2d'),cx=size/2,cy=size/2;for(let i=0;i<18;i++){const x=cx+rand(-size*.17,size*.17),y=cy+rand(-size*.15,size*.15),r=rand(size*.18,size*.38),gr=g.createRadialGradient(x-r*.2,y-r*.25,2,x,y,r);const a=rand(.08,.18);gr.addColorStop(0,gas?`rgba(200,255,82,${a+.18})`:green?`rgba(126,134,80,${a+.08})`:`rgba(108,101,92,${a+.06})`);gr.addColorStop(.55,gas?`rgba(76,121,45,${a+.08})`:green?`rgba(80,85,52,${a})`:`rgba(70,67,63,${a})`);gr.addColorStop(1,'rgba(35,34,32,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}return c}
function closestRectDistance(x, y, r) {
  const px = clamp(x, r.x, r.x + r.width),
    py = clamp(y, r.y, r.y + r.height);
  return Math.hypot(x - px, y - py);
}
function blastDamage(base, x, y, radius, rect) {
  if (!Number.isSafeInteger(base) || base < 1 || !Number.isFinite(radius) || radius <= 0) return 0;
  const d = closestRectDistance(x, y, rect);
  if (d > radius) return 0;
  // Full damage at the surface, graceful falloff for nearby hits.
  return Math.max(1, Math.floor(base * (0.32 + 0.68 * Math.pow(1 - d / radius, 0.7))));
}
class MonsterPhysics {
  constructor() {
    this.pieces = [];
    this.pixelCache = new WeakMap();
    this.waves = [];
    this.smoke = [];
    this.blasts = [];
    this.shrapnel = [];
    this.offsetX = 0;
    this.offsetY = 0;
    this.vx = 0;
    this.vy = 0;
    this.rot = 0;
    this.rv = 0;
    this.dead = false;
  }
  clear() {
    this.pieces.length = 0;
    this.waves.length = 0;
    this.smoke.length = 0;
    this.blasts.length = 0;
    this.shrapnel.length = 0;
    this.offsetX = this.offsetY = this.vx = this.vy = this.rot = this.rv = 0;
    this.dead = false;
  }
  trail(x, y, green = false, scale = 1) {
    if (this.smoke.length >= 180) this.smoke.shift();
    this.smoke.push({
      x,
      y,
      vx: (Math.random() - 0.5) * 30,
      vy: -25 - Math.random() * 20,
      r: (8 + Math.random() * 5) * scale,
      ttl: 0.65,
      max: 0.65,
      green,
      trail: true,
    });
  }
  gasPuff(x,y,rx,ry,scale) {
    if (this.smoke.length >= 180) this.smoke.shift();
    const life=rand(1.6,3.35), side=rand(-1,1);
    this.smoke.push({x:x+side*rx*.55*Math.random()**.62,y:y+rand(-ry*.24,ry*.24),vx:rand(-42,42)*scale,vy:rand(-30,5)*scale,r:rand(18,46)*scale,ttl:life,max:life,green:true,gas:true});
  }
  smokeCloud(x, y, scale = 1) {
    for (let i=0;i<14;i++) {
      if (this.smoke.length >= 180) this.smoke.shift();
      const a=rand(0,TAU), speed=rand(15,55)*scale, life=rand(.9,1.5);
      this.smoke.push({x,y,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed-20*scale,r:rand(12,24)*scale,ttl:life,max:life,green:true});
    }
  }
  hit({ x, y, rect, image, killed = false, blast = 0, radius = 0, force = 1, glass = false }) {
    const cx = rect.x + rect.width / 2,
      cy = rect.y + rect.height / 2;
    const dx = cx - x,
      dy = cy - y,
      length = Math.max(25, Math.hypot(dx, dy));
    this.vx = clamp(this.vx + (dx / length) * force * 75, -170, 170);
    this.vy = clamp(this.vy + (dy / length) * force * 60, -115, 115);
    this.rv = clamp(this.rv + (x > cx ? -0.7 : 0.7) * force, -2.4, 2.4);
    if (blast && !killed && !glass) this.visualExplosion(x, y, radius || 150, blast);

    if (!killed) this.chip(rect, image, x, y, force);
    if (killed) {
      this.explodeChunks(rect, image, x, y, force);
      this.dead = true;
      if (!glass) this.visualExplosion(x, y, radius || 130, Math.max(blast, 18000));
    }
  }
  visualExplosion(x, y, radius = 150, energy = 1) {
    // Adapted from the FNAF weapon_pack explosion approach: overlapping flash lobes,
    // shockwave, fast fragments and expanding dark smoke rather than flat circles.
    const power = clamp(radius / 180, 0.7, 1.5);
    const lobes = Array.from({ length: 9 }, (_, i) => ({
      a: (i / 9) * TAU + (Math.random() - 0.5) * 0.38,
      r: 0.52 + Math.random() * 0.51,
      s: 0.7 + Math.random() * 0.55,
    }));
    this.blasts.push({ x, y, radius, ttl: 0.64, max: 0.64, lobes });
    this.blasts = this.blasts.slice(-3);
    this.waves.push({ x, y, r: 0, radius, ttl: 0.44, max: 0.44 });
    this.waves = this.waves.slice(-4);
    for (let i = 0; i < 23; i++) {
      const a = Math.random() * TAU,
        s = (130 + Math.random() * 410) * power;
      this.shrapnel.push({
        x,
        y,
        vx: Math.cos(a) * s,
        vy: Math.sin(a) * s,
        rot: Math.random() * TAU,
        rv: (Math.random() - 0.5) * 24,
        life: 0.23 + Math.random() * 0.4,
        max: 0.63,
        id: i % 3,
      });
    }
    if (this.shrapnel.length > 75) this.shrapnel = this.shrapnel.slice(-75);
    for (let i = 0; i < 19; i++) {
      const a = Math.random() * TAU,
        s = 26 + Math.random() * 100;
      if (this.smoke.length >= 80) this.smoke.shift();
      const max = 0.7 + Math.random() * 0.58;
      this.smoke.push({
        x: x + (Math.random() - 0.5) * 30,
        y: y + (Math.random() - 0.5) * 30,
        vx: Math.cos(a) * s,
        vy: Math.sin(a) * s - 70,
        r: 13 + Math.random() * 21,
        ttl: max,
        max,
        color: i % 3 === 0 ? '#88817d' : '#4f4a48',
      });
    }
  }
  pushPiece(piece) {
    if (this.pieces.length >= 180) this.pieces.shift();
    this.pieces.push(piece);
  }
  chip(r, image, x, y, force) {
    if (!image) return;
    let pixels = this.pixelCache.get(image);
    if (!pixels) {
      const canvas = document.createElement('canvas');
      canvas.width = canvas.height = 64;
      const ctx = canvas.getContext('2d', {willReadFrequently:true});
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(image, 0, 0, 64, 64);
      const data = ctx.getImageData(0, 0, 64, 64).data;
      pixels = [];
      for (let j=0;j<64;j++) for(let i=0;i<64;i++) {
        const k=(j*64+i)*4;
        if(data[k+3]>230) pixels.push({u:i/63,v:j/63,color:`rgb(${data[k]},${data[k+1]},${data[k+2]})`,light:Math.min(data[k],data[k+1],data[k+2])});
      }
      // Avoid white sticker outlines where the sprite has darker interior pixels.
      const interior=pixels.filter(p=>p.light<220);
      if(interior.length>pixels.length*0.15) pixels=interior;
      this.pixelCache.set(image,pixels);
    }
    if(!pixels.length) return;
    const u=(x-r.x)/r.width,v=(y-r.y)/r.height;
    const nearby=pixels.filter(p=>Math.hypot(p.u-u,p.v-v)<0.20);
    const pool=nearby.length?nearby:pixels;
    const scale=clamp(r.height/320,0.65,1.5);
    for(let i=0;i<(force>1?18:9);i++) {
      const p=pool[Math.floor(Math.random()*pool.length)], size=(4+Math.random()*7)*scale;
      const angle=Math.random()*TAU, speed=(75+Math.random()*170)*scale*force;
      this.pushPiece({color:p.color,x:r.x+p.u*r.width,y:r.y+p.v*r.height,w:size,h:size*(i%3===0?0.65:1),vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed-85*scale,rv:(Math.random()-.5)*12,rot:0,life:.45+Math.random()*.35,bounces:0});
    }
  }
  explodeChunks(r, image, x, y, force) {
    if (!image) return;
    const nx = clamp(Math.round((r.width / r.height) * 8), 4, 9),
      ny = 8,
      w = r.width / nx,
      h = r.height / ny,
      sw = image.width / nx,
      sh = image.height / ny;
    for (let j = 0; j < ny; j++)
      for (let i = 0; i < nx; i++) {
        const px = r.x + i * w,
          py = r.y + j * h,
          a = Math.atan2(py + h / 2 - y, px + w / 2 - x),
          v = (95 + Math.random() * 180) * Math.min(1.35, force);
        this.pushPiece({
          image,
          x: px,
          y: py,
          w,
          h,
          sx: i * sw,
          sy: j * sh,
          sw,
          sh,
          vx: Math.cos(a) * v,
          vy: Math.sin(a) * v - 105,
          rv: Math.random() * 10 - 5,
          rot: 0,
          life: 0.52 + Math.random() * 0.38,
          bounces: 0,
        });
      }
  }
  update(dt, width, height, ground = height * 0.88) {
    // Exponential damping approximates a weakly sprung body without unstable integration.
    this.offsetX = clamp(this.offsetX + this.vx * dt, -24, 24);
    this.offsetY = clamp(this.offsetY + this.vy * dt, -18, 18);
    this.vx += (this.offsetX * -54 - this.vx * 12) * dt;
    this.vy += (this.offsetY * -54 - this.vy * 12) * dt;
    this.rot = clamp(this.rot + this.rv * dt, -0.14, 0.14);
    this.rv += (-this.rot * 50 - this.rv * 12) * dt;
    for (const piece of this.pieces) {
      piece.life -= dt;
      piece.vy += 650 * dt;
      piece.x += piece.vx * dt;
      piece.y += piece.vy * dt;
      piece.rot += piece.rv * dt;
      piece.vx *= Math.exp(-0.35 * dt);
      if (piece.y + piece.h >= ground && piece.vy > 0) {
        piece.y = ground - piece.h;
        piece.vy *= -0.36;
        piece.vx *= 0.76;
        piece.rv *= 0.72;
        piece.bounces++;
      }
      if (piece.x < 0) {
        piece.x = 0;
        piece.vx = Math.abs(piece.vx) * 0.52;
      }
      if (piece.x + piece.w > width) {
        piece.x = width - piece.w;
        piece.vx = -Math.abs(piece.vx) * 0.52;
      }
    }
    { const items = this.pieces; let n = 0; for (const p of items) if (p.life > 0 && p.bounces < 7) items[n++] = p; items.length = n; }
    for (const wave of this.waves) {
      wave.ttl -= dt;
      wave.r = wave.radius * (1 - wave.ttl / wave.max);
    }
    { const items = this.waves; let n = 0; for (const w of items) if (w.ttl > 0) items[n++] = w; items.length = n; }
    for (const s of this.smoke) {
      s.ttl -= dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.vx *= Math.exp(-2 * dt);
      s.vy -= 20 * dt;
      s.r += dt * (s.trail ? 22 : 12);
    }
    { const items = this.smoke; let n = 0; for (const s of items) if (s.ttl > 0) items[n++] = s; items.length = n; }
    for (const b of this.blasts) b.ttl -= dt;
    { const items = this.blasts; let n = 0; for (const b of items) if (b.ttl > 0) items[n++] = b; items.length = n; }
    for (const k of this.shrapnel) {
      k.life -= dt;
      k.x += k.vx * dt;
      k.y += k.vy * dt;
      k.vx *= Math.exp(-3 * dt);
      k.vy += 480 * dt;
      k.rot += k.rv * dt;
    }
    { const items = this.shrapnel; let n = 0; for (const k of items) if (k.life > 0) items[n++] = k; items.length = n; }
  }
  draw(c) {
    c.save();
    for (const p of this.pieces) {
      const alpha = clamp(p.life / 0.38, 0, 1);
      c.save();
      c.globalAlpha = alpha;
      c.translate(p.x + p.w / 2, p.y + p.h / 2);
      c.rotate(p.rot);
      if (p.image) {
        c.drawImage(p.image, p.sx, p.sy, p.sw, p.sh, -p.w / 2, -p.h / 2, p.w, p.h);
      } else {
        c.fillStyle = p.color || '#7bb69b';
        c.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      }
      c.restore();
    }
    c.globalCompositeOperation = 'lighter';
    for (const b of this.blasts) {
      const life = 1 - b.ttl / b.max,
        fade = clamp(b.ttl / 0.25, 0, 1);
      const scale = b.radius * (0.12 + life * 0.57);
      c.globalAlpha = fade * 0.75;
      const glow = c.createRadialGradient(b.x, b.y, 0, b.x, b.y, scale);
      glow.addColorStop(0, '#fffbd0');
      glow.addColorStop(0.22, '#ffe68e');
      glow.addColorStop(0.52, '#ff9521');
      glow.addColorStop(1, 'rgba(255,76,10,0)');
      c.fillStyle = glow;
      c.beginPath();
      c.arc(b.x, b.y, scale, 0, TAU);
      c.fill();
      for (const l of b.lobes) {
        const d = scale * l.r * 0.63,
          r = scale * l.s * 0.26;
        c.globalAlpha = fade * 0.68;
        c.fillStyle = life < 0.18 ? '#ffe29a' : life < 0.36 ? '#ff8b2a' : '#8d3521';
        c.beginPath();
        c.arc(b.x + Math.cos(l.a) * d, b.y + Math.sin(l.a) * d, r, 0, TAU);
        c.fill();
      }
    }
    for (const k of this.shrapnel) {
      c.globalAlpha = clamp(k.life / k.max, 0, 1);
      c.save();
      c.translate(k.x, k.y);
      c.rotate(k.rot);
      c.fillStyle = k.id === 0 ? '#ffe2a4' : k.id === 1 ? '#ff9f35' : '#f7d064';
      c.fillRect(-2.2, -5.3, 4.4, 10.6);
      c.restore();
    }

    for (const wave of this.waves) {
      c.globalAlpha = clamp(wave.ttl / wave.max, 0, 1) * 0.7;
      c.strokeStyle = '#ffd48b';
      c.lineWidth = 8 * (wave.ttl / wave.max) + 1;
      c.beginPath();
      c.arc(wave.x, wave.y, Math.max(0, wave.r), 0, TAU);
      c.stroke();
    }
    c.globalCompositeOperation = 'source-over';
    for (const s of this.smoke) {
      const tex = s.gas ? (this.gasTex ||= makeSmokeTexture(160,true,true)) : s.green ? (this.greenSmokeTex ||= makeSmokeTexture(160,true)) : (this.smokeTex ||= makeSmokeTexture(160,false));
      c.globalAlpha = clamp(s.ttl / s.max, 0, 1) * (s.trail ? .55 : .32);
      c.drawImage(tex,s.x-s.r*2,s.y-s.r*2,s.r*4,s.r*4);
    }
    c.restore();
  }
}

return {closestRectDistance,blastDamage,MonsterPhysics,makeSmokeTexture};})();
const m11=(()=>{
const { targets }=m12;
const { weaponById }=m5;
const { damage, stageOf }=m9;
const { hit, mastered }=m8;
const { monsterAt }=m4;
const { closestRectDistance }=m13;
const clamp = (v, l, h) => Math.max(l, Math.min(h, v));
const FLIGHT_SECONDS = 2.143125;
// Physical shots continue along the aim ray; targeted strikes retain their own mechanics.
// Signed torque from the selected point toward the weapon, bounded for the sprite rig.
function magnetPullAngle(rx,ry,dx,dy,amount,size) {
  if(![rx,ry,dx,dy,amount,size].every(Number.isFinite)) return 0;
  const d=Math.hypot(dx,dy);
  if(!Number.isFinite(d) || d<1 || size<1) return 0;
  const torque=(rx*dy-ry*dx)/(d*size);
  return Math.max(-1.15,Math.min(1.15,torque*3.4))*amount;
}
function magnetFlightAngle(m,t) {
  const time=clamp(Number.isFinite(t)?t:0,0,.28);
  const angle=Number.isFinite(m?.releaseAngle)?m.releaseAngle:0;
  const spin=Number.isFinite(m?.releaseSpin)?clamp(m.releaseSpin,-8,8):0;
  return clamp(angle+spin*(1-Math.exp(-2*time))/2,-2.5,2.5);
}
// Keep the rotated, deformed sprite above the floor; recovery is a damped visual bounce.
function magnetFloorPose(width,height,tilt,prep,floor,ceiling,desiredY) {
  if(![width,height,tilt,prep,floor,ceiling,desiredY].every(Number.isFinite)) return Number.isFinite(desiredY)?desiredY:0;
  const c=Math.cos(tilt),s=Math.sin(tilt);
  const hw=width*(1-.024*prep)/2,hh=height*(1-.06*prep)/2;
  const offsetY=width*prep*.035*s+height*prep*.027*c;
  const extent=Math.abs(hw*s)+Math.abs(hh*c);
  const bottom=offsetY+extent,top=offsetY-extent;
  return Math.min(floor-bottom,Math.max(ceiling-top,desiredY));
}
function magnetRecoveryBounce(t,height,amount) {
  if(![t,height,amount].every(Number.isFinite)) return 0;
  const u=clamp(t/.45,0,1);
  return Math.sin(Math.PI*u)*Math.pow(1-u,2)*height*.16*amount;
}
const travellingShot = id => !['tap','nuke','magnet','sonic','railgun','airstrike'].includes(id);
function extendShot(o, target, r) {
  const dx=target.x-o.x, dy=target.y-o.y, length=Math.hypot(dx,dy);
  if(length<.001) return {x:target.x,y:target.y,ratio:1};
  const edges=[dx>0?(r.width+40-o.x)/dx:dx<0?(-40-o.x)/dx:Infinity,dy>0?(r.height+40-o.y)/dy:dy<0?(-40-o.y)/dy:Infinity];
  const ratio=Math.max(1,Math.min(...edges));
  return {x:o.x+dx*ratio,y:o.y+dy*ratio,ratio};
}
// A lob reaches the aimed point before continuing along the original aim ray.
function lobOffset(arc, t, aimT = 1) {
  const u = Math.min(1, t / Math.max(.001, aimT));
  return arc * Math.sin(Math.PI * u) ** 2;
}
class WeaponSystem {
  constructor(renderer, audio, onKill) {
    Object.assign(this, { r: renderer, audio, onKill, slots: {}, aim: null, held: false });
    this.start();
  }
  start() {
    for (const f of this.portalFields || []) this.audio.endPortalSound(f);
    Object.assign(this, {
      time: 0,
      spin: 0,
      kick: 0,
      stun: 0,
      attack: this.nextDelay(),
      frost: 0,
      freeze: 0,
      throwSeed: Math.random(),
      delay: 0,
      active: false,
      step: 0,
      idleAt: 10,
      bullets: [],
      flares: [],
      casing: this.casing || [],
      rebounds: [],
      glance: 0,
      lastBounce: -1,
      echoes: [],
      gasClouds: [],
      portalFields: [],
      burn: 0,
      burnTick: 0,
      locked: false,
      buffer: 0,
      global: 0,
      attackMarks: null, magnet: null, magnetAnchor: null, nukeBomb: null, infernoBeam: null, infernoHeat: 0, infernoTick: 0,
    });
    this.slots = {};
    if (this.held) this.aim = this.r.center;
    else this.aim = null;
  }
  slot(id = this.s.equipped) {
    return (this.slots[id] ??= { ammo: weaponById(id, this.s.power).magazine, cd: 0, loading: 0, count: 0 });
  }
  release() {
    this.magnet = null;
    this.magnetAnchor = null;
    this.infernoBeam = null;
    this.infernoHeat = this.infernoTick = 0;
    this.held = false;
    this.buffer = 0;
    this.spin = 0;
    this.audio.stopLoops();
  }
  aimAllowed(p) {
    if (['tap','nuke'].includes(this.s.equipped)) return true;
    const o = this.r.muzzlePoint(this.s.equipped, this.r.center);
    if (this.r.view?.portrait) return p.y < o.y || p.x > o.x;
    return p.x > o.x + 12 && Math.abs(p.y-o.y) <= (p.x-o.x)*2.75;
  }
  press(p) {
    if(!p || ![p.x,p.y].every(Number.isFinite)) return;
    if (!this.aimAllowed(p)) return;
    this.aim = p;
    if (this.s.equipped === 'magnet' && !this.magnet) this.magnetAnchor = this.r.magnetAnchorAt(p);
    this.held = true;
    // Every discrete sword press counts, even between simulation ticks.
    if (this.s?.equipped === 'tap' && !this.locked && !this.stun) {
      this.fire(weaponById('tap'));
      this.buffer = 0;
    } else this.buffer = 0.16;
  }
  lift() {
    this.magnetAnchor = null;
    if(this.s?.equipped === 'magnet') this.buffer = 0;
    if(this.magnet?.phase==='pull') {
      const m=this.magnet;
      m.phase='throw'; m.elapsed=0; m.from=m.amount;
      // Preserve the release pose and add a spin impulse in the pull direction.
      m.releaseAngle=m.angle;
      const sign=Math.sign(m.angle || m.angularVelocity);
      m.releaseSpin=clamp(m.angularVelocity+sign*Math.abs(m.angle)*4.5,-8,8);
    }
    this.held = false;
    this.infernoBeam = null;
    this.infernoHeat = this.infernoTick = 0;
    this.spin = 0;
    this.audio.stopLoops();
  }
  reload() {
    const w = weaponById(this.s.equipped, this.s.power),
      slot = this.slot();
    if (this.s.noReload) { slot.loading = 0; slot.ammo = w.magazine; return; }
    if (slot.loading || slot.ammo >= w.magazine || this.locked) return;
    slot.loading = w.reload;
    slot.beamSpent = 0;
    this.infernoHeat = this.infernoTick = 0;
    slot.reloadTotal = w.reload;
    this.audio.stopLoops();
    this.audio.play('reload', 0.28);
  }
  nextDelay() {
    const boss = this.s && monsterAt(this.s.secretBoss ? 25 : stageOf(this.s.kills)).boss;
    return (boss ? 10 : 12) + Math.random() * 2;
  }
  get incoming() {
    return !!this.attackMarks && this.attack <= this.flightLength;
  }
  get flightLength() { return this.attackMarks?.duration || FLIGHT_SECONDS; }
  get alertTime() {
    return this.active && this.incoming && !this.locked && this.attack <= FLIGHT_SECONDS ? FLIGHT_SECONDS - this.attack : null;
  }
  get flightProgress() {
    return clamp(1 - this.attack / this.flightLength, 0, 1);
  }
  get rings() {
    if (!this.incoming || !this.active || !this.attackMarks) return [];
    const points = this.attackMarks.points;
    const layout = points.map(mark=>({...this.ringAt(mark.index), mark}));
    // Include consumed marks in the layout so surviving markers never jump or grow.
    let spacing = Infinity;
    for (let i=0;i<layout.length;i++) for(let j=0;j<i;j++)
      spacing=Math.min(spacing,Math.hypot(layout[i].x-layout[j].x,layout[i].y-layout[j].y));
    // The animated arrows extend beyond the circle by up to 27 drawing units.
    // Fit the complete marker, not just its hit radius, into half the available gap.
    if (Number.isFinite(spacing)) {
      const limit=Math.max(0,spacing/2-3);
      for(const q of layout) {
        const unit=Math.max(.65,Math.min(1.6,q.r/27));
        q.markerScale=Math.min(1,limit/Math.max(1,q.r+27*unit));
        q.r*=q.markerScale;
        q.unit=unit*q.markerScale;
      }
    }
    return layout.filter(q=>q.mark.left>0);
  }
  aimedMark(p) {
    return this.rings.filter(q=>Math.hypot(p.x-q.x,p.y-q.y)<=q.r+3)
      .sort((a,b)=>Math.hypot(p.x-a.x,p.y-a.y)-Math.hypot(p.x-b.x,p.y-b.y))[0]?.mark;
  }
  resolveMark(mark) { return this.rings.find(q=>q.mark===mark); }
  consumeMark(ring) {
    if (!ring || !this.resolveMark(ring.mark)) return false;
    ring.mark.left--;
    if (this.attackMarks.points.every(q=>q.left<=0)) {
      if (!this.s.practice && this.s.extra) this.s.extra.interrupts++;
      this.attackMarks=null;
      this.attack=this.nextDelay()+this.delay;
      this.delay=0; this.step++;
      this.s.hero=Math.min(100,this.s.hero+5);
    }
    return true;
  }
  // Choose separated weak points once per attack, retaining the rotating first target.
  attackPointOffsets(count) {
    // Search all combinations, maximizing the smallest pairwise distance.
    // Keep the rotating first target when it does not compromise separation.
    let best=[0], bestScore=-Infinity;
    const visit=(chosen,start)=>{
      if(chosen.length===count){
        let gap=Infinity;
        for(let i=0;i<chosen.length;i++) for(let j=0;j<i;j++){
          const a=this.ringAt(chosen[i]), b=this.ringAt(chosen[j]);
          gap=Math.min(gap,Math.hypot(a.x-b.x,a.y-b.y));
        }
        const score=gap+(chosen.includes(0)?1e-6:0);
        if(score>bestScore){bestScore=score;best=chosen.slice();}
        return;
      }
      for(let i=start;i<5;i++) visit([...chosen,i],i+1);
    };
    if(count<=1)return [0];
    visit([],0);
    return best;
  }
  ringAt(offset=0) {
    const b = this.r.monsterRect;
    const index = this.s.secretBoss ? 25 : stageOf(this.s.kills);
    const [u, v] = (targets[monsterAt(index).texture] || targets.herobrine)[(this.step + index + offset) % 5];
    const pose=this.r.collisionPose;
    const dx=b.width*(u-.5),dy=b.height*(v-.5);
    const track=pose && this.portalFields.length;
    const px=dx*(1-.024*(pose?.prep||0))+b.width*(pose?.prep||0)*.035;
    const py=dy*(1-.06*(pose?.prep||0))+b.height*(pose?.prep||0)*.027;
    return {
      x: track ? pose.safeX+px*Math.cos(pose.tilt)-py*Math.sin(pose.tilt) : b.x + u * b.width,
      y: track ? pose.safeY+px*Math.sin(pose.tilt)+py*Math.cos(pose.tilt) : b.y + v * b.height,
      r: clamp(
        Math.min(b.height * 0.099, b.width * 0.21),
        Math.max(11, 17 * (this.r.view?.scale || 1)),
        39 * (this.r.view?.scale || 1),
      ),
    };
  }
  eject(id) {
    const r = this.r,
      hand = r.weaponPose?.(id, this.aim ?? r.center)?.hand || r.weaponHandPoint();
    const scale = clamp(Math.min(r.width || 1280, r.height * 1.8) / 1150, 0.54, 1.08);
    const size = (id === 'minigun' ? 30 : id === 'shotgun' ? 27 : 20) * scale;
    this.casing.push({
      id,
      x: hand.x,
      y: hand.y,
      vx: -(66 + Math.random() * 113) * scale,
      vy: -(86 + Math.random() * 120) * scale,
      gravity: 880 * scale,
      size,
      rot: Math.random() * 3,
      spin: 6 + Math.random() * 10,
    });
    if (this.casing.length > 100) this.casing.shift();
  }
  rebound(b, box) {
    if (this.time - (this.lastBounce ?? -1) < 0.075) return;
    this.lastBounce = this.time;
    this.audio.ricochet?.();
    const away = b.x < box.x + box.width * 0.5 ? -1 : 1,
      up = b.y < box.y + box.height * 0.52 ? -1 : 1;
    const speed = clamp(this.r.height * 1.13, 340, 990);
    this.rebounds.push({
      x: b.x,
      y: b.y,
      vx: away * speed * (0.38 + Math.random() * 0.38),
      vy: up * speed * 0.84,
      life: 0.34,
    });
  }
  updateDebris(dt) {
    // Finish already launched airstrike bombs visually after a kill, without damage.
    if (this.locked) {
      for (const b of this.bullets) {
        b.age += dt;
        const t = Math.min(1, b.age / b.duration), oldY = b.y;
        b.y = b.oy + (b.ty - b.oy) * t;
        const scale = this.r.view.scale;
        const n = Math.min(12, Math.max(1, Math.ceil(Math.abs(b.y-oldY)/Math.max(3,10*scale))));
        for (let j=0;j<n;j++) this.r.physics.trail(b.x,oldY+(b.y-oldY)*j/n,false,scale);
        if (t >= 1) {
          this.audio.play('airstrikeBoom', .41);
          this.r.explosion(b.x,b.y,clamp(this.r.monsterRect.height*.44,54,164));
        }
      }
      this.bullets = this.bullets.filter(b => b.age < b.duration);
    }
    this.kick = Math.max(0, this.kick - dt * 7);
    this.flares = this.flares.filter((f) => (f.life -= dt) > 0);
    for (const p of this.rebounds) {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 380 * dt;
    }
    this.rebounds = this.rebounds.filter((p) => p.x > -40 && p.x < this.r.width + 40 && p.y < this.r.height + 40 && !(p.y < -40 && p.vy < 0));
    for (const c of this.casing) {
      c.x += c.vx * dt;
      c.y += c.vy * dt + 0.5 * c.gravity * dt * dt;
      c.vy += c.gravity * dt;
      c.rot += c.spin * dt;
    }
    this.casing = this.casing.filter(
      (c) => c.y - c.size < this.r.height && c.x + c.size > 0 && c.x - c.size < this.r.width,
    );
  }
  update(dt) {
    if (this.locked) return;
    const s = this.s,
      w = weaponById(s.equipped, s.power);
    this.time += dt;
    this.freeze = Math.max(0, this.freeze - dt);

    this.global = Math.max(0, this.global - dt);
    for (const [id, a] of Object.entries(this.slots)) {
      a.cd = Math.max(-dt, a.cd - dt);
      if (s.noReload) { a.loading = 0; a.ammo = weaponById(id, s.power).magazine; }
      if (a.loading > 0 && (a.loading = Math.max(0, a.loading - dt)) === 0) a.ammo = weaponById(id, this.s.power).magazine;
    }
    this.updateDebris(dt);
    // Smash v149 Nuke.update: gravity-driven descent, with coordinates scaled to this arena.
    if (this.nukeBomb) {
      const b = this.nukeBomb;
      b.life -= dt;
      b.vy += 360 * dt;
      b.y += b.vy * dt;
      if (b.y >= b.ground - 100 || b.life <= 0) {
        this.nukeBomb = null;
        this.r.nukeExplosion(b.x, b.ground);
        this.audio.play('nukeBoom', .65);
        this.apply('nuke', s.hp, this.r.center.x, this.r.center.y, false, Math.min(this.r.width,this.r.height)*.48);
        return;
      }
    }
    this.stun = Math.max(0, this.stun - dt);

    if(w.id!=='magnet') { this.magnet=null; this.magnetAnchor=null; }
    if(w.id==='magnet') {
      const a=this.slot();
      if(this.held && !this.magnet && !this.stun && a.cd<=0 && !a.loading && this.buffer>0 && this.magnetAnchor) {
        this.magnet={phase:'pull',elapsed:0,amount:0,anchor:this.magnetAnchor,angle:0,angularVelocity:0};
        this.magnetAnchor=null; this.active=true;
      }
      const m=this.magnet;
      if(m && ![m.elapsed,m.amount,m.angle,m.angularVelocity,m.anchor?.u,m.anchor?.v,dt].every(Number.isFinite)) {
        this.magnet=null; this.magnetAnchor=null;
      } else if(m) {
        m.elapsed+=Math.max(0,dt);
        if(m.phase==='pull') {
          m.amount=Math.min(1,m.elapsed/2);
          const b=this.r.monsterRect;
          const pose=this.r.collisionPose;
          const o=this.r.muzzlePoint('magnet',this.aim);
          // Use the visible pivot and the current line of pull, not the spawn position.
          const cx=pose?.safeX ?? b.x+b.width/2,cy=pose?.safeY ?? b.y+b.height/2;
          const dx=o.x-cx,dy=o.y-cy;
          const rx=(m.anchor.u-.5)*b.width,ry=(m.anchor.v-.5)*b.height;
          const target=magnetPullAngle(rx,ry,dx,dy,m.amount,Math.max(b.width,b.height));
          const step=Math.min(dt,.05);
          m.angularVelocity+=(target-m.angle)*36*step;
          m.angularVelocity*=Math.exp(-9*step);
          m.angle=clamp(m.angle+m.angularVelocity*step,-1.15,1.15);
        }
        else if(m.phase==='throw' && m.elapsed>=.28) {
          m.angle=magnetFlightAngle(m,.28);
          m.phase='return'; m.elapsed=0; a.cd=w.interval; this.kick=1;
          const b=this.r.monsterRect;
          if(!s.practice && !s.daily.used.includes('magnet')) s.daily.used.push('magnet');
          this.audio.play('rpg',.45);
          this.apply('magnet',damage(s,'magnet')*(.15+.85*m.from),b.x+b.width/2,b.y+b.height/2,false,Math.min(180,this.r.height*.22));
        } else if(m.phase==='return' && m.elapsed>=.45) this.magnet=null;
      }
    }
    const boss = monsterAt(s.secretBoss ? 25 : stageOf(s.kills)).boss;
    if (this.active && !this.stun && (!s.practice || s.secretBoss)) {
      this.attack -= dt;
      if (!this.attackMarks && this.attack <= (stageOf(s.kills)>=7 ? 3.4 : FLIGHT_SECONDS)) {
        const k=s.secretBoss ? 25 : stageOf(s.kills), mode=k<7?0:k<15?1+(this.step%2):1+(this.step%3);
        const count=mode===1?2:mode===3?3:1;
        this.step++;
        this.attackMarks={duration:mode?3.4:FLIGHT_SECONDS,points:this.attackPointOffsets(count).map(index=>({index,left:mode===2?3:1,total:mode===2?3:1}))};
        this.attack=this.attackMarks.duration;
        this.throwSeed=Math.random();
      }
      if (this.attack <= 0) {
        const hurt = Math.ceil((s.secretBoss ? 45 : boss ? 32 : 21) / (s.equipped === 'tank' ? 2 : 1));
        s.hero -= hurt;
        this.r.minerHit(hurt);
        this.attackMarks = null;
        this.attack = this.nextDelay() + this.delay;
        this.delay = 0;
        if (s.hero <= 0) {
          s.hero = 0;
          this.release();
          this.audio.stopLoops();
          return;
        }
      }
      if (this.time >= this.idleAt) {
        this.idleAt = this.time + 18;
        if (s.hp > 0 && this.attack > 4 && this.attack < 9) this.audio.play(this.audio.death, 0.2);
      }
    }
    if (this.held && w.id === 'minigun' && !this.slot().loading) this.spin = Math.min(1, this.spin + dt * (1 + Math.min(.5, .007 * s.power)));
    else this.spin = 0;
    if (
      !['magnet','railgun'].includes(w.id) && (this.held || this.buffer > 0) &&
      !this.stun &&
      !this.global &&
      this.slot().cd <= 0 &&
      !this.slot().loading
    ) {
      this.fire(w);
      this.buffer = 0;
    }
    // Inferno: continuous contact damage and energy drain.
    const infernoWasActive = !!this.infernoBeam;
    this.infernoBeam = null;
    if (w.id === 'railgun' && this.held && !this.stun && !this.slot().loading && this.aim && this.aimAllowed(this.aim) && (s.noReload || this.slot().ammo>0)) {
      const a = this.slot(), o = this.r.muzzlePoint(w.id, this.aim);
      const angle = Math.atan2(this.aim.y-o.y, this.aim.x-o.x);
      const length = Math.hypot(this.r.width,this.r.height)*1.5;
      let p = {x:o.x+Math.cos(angle)*length,y:o.y+Math.sin(angle)*length}, contact = null;
      const aimed=this.resolveMark(this.aimedMark(this.aim));
      if(aimed) { contact={x:aimed.x,y:aimed.y}; p=contact; }
      for(let d=0;!aimed && d<=length;d+=3) {
        const x=o.x+Math.cos(angle)*d,y=o.y+Math.sin(angle)*d;
        if(this.r.opaqueAt(x,y)) { contact={x,y}; p=contact; break; }
      }
      this.infernoBeam={o,p};
      if(!s.practice && !s.daily.used.includes(w.id)) s.daily.used.push(w.id);
      this.audio.play(w.id,.36,true);
      if(contact) {
        this.infernoHeat=Math.min(4,this.infernoHeat+dt);
        this.infernoTick+=dt;
        while(this.infernoTick>=.1 && !this.locked) {
          this.infernoTick-=.1;
          const multiplier=1+this.infernoHeat*.5;
          this.active=true;
          const weak=this.consumeMark(this.resolveMark(aimed?.mark));
          this.apply(w.id,damage(s,w.id)*.1/w.interval*multiplier*(weak?2:1),contact.x,contact.y,weak);
        }
      } else this.infernoHeat=this.infernoTick=0;
      if(!this.locked && !s.noReload) {
        // Preserve the old upgraded magazine's approximate beam duration.
        const duration = (3 + Math.floor(3 * .08 * Math.min(s.power, 12))) * w.interval;
        a.ammo = Math.max(0, a.ammo - 100 * dt / duration);
        if(a.ammo <= 1e-8) { a.ammo = 0; this.infernoBeam = null; this.reload(); }
      }
    } else {
      if (infernoWasActive) this.audio.stopLoops();
      this.infernoHeat=this.infernoTick=0;
    }
    this.buffer = Math.max(0, this.buffer - dt);
    for (const b of this.bullets) {
      if (this.locked) return;
      b.age += dt;
      const t = Math.min(1, b.age / b.duration);
      b.prevX = b.x;
      b.prevY = b.y;
      b.x = b.ox + (b.tx - b.ox) * t;
      b.y = b.oy + (b.ty - b.oy) * t - lobOffset(b.arc, t, b.aimT);
      b.vx = b.x - b.prevX;
      b.vy = b.y - b.prevY;
      if (b.kind === 'rocket' || b.id === 'acid' || b.id === 'airstrike') {
        const scale=this.r.view.scale, step=Math.max(3,10*scale);
        const n=Math.min(12,Math.max(1,Math.ceil(Math.hypot(b.vx,b.vy)/step)));
        for(let j=0;j<n;j++) this.r.physics.trail(b.prevX+b.vx*j/n,b.prevY+b.vy*j/n,b.id==='acid',scale);
      }
      if (!b.back && b.targetMark) {
        // A deliberately aimed shot reaches its selected marker before body collisions.
        if (t >= 1) {
          const q=this.resolveMark(b.targetMark);
          if(q) { b.x=q.x; b.y=q.y; b.collided=true; this.land(b); }
          else if(this.r.opaqueAt(b.x,b.y)) { b.collided=true; this.land(b); }
        }
      } else if (!b.back && travellingShot(b.id)) {
        const n = Math.max(1,Math.ceil(Math.hypot(b.vx,b.vy)/3));
        for (let j=1;j<=n;j++) {
          const x=b.prevX+b.vx*j/n, y=b.prevY+b.vy*j/n;
          if (this.r.opaqueAt(x,y) || this.rings.some(q=>Math.hypot(x-q.x,y-q.y)<=q.r+3)) {
            b.x=x; b.y=y; b.age=b.duration; b.collided=true; this.land(b); break;
          }
        }
        // A physical shot that reaches the off-screen endpoint without contact is a miss.
        // Never call land() merely because its flight timer expired.
      } else if (t >= 1) this.land(b);
    }
    this.bullets = this.bullets.filter((b) => b.age < b.duration);
    // Smash ToxicGasLauncher: expanding area, periodic contact damage, no remote echoes.
    for (const g of this.gasClouds) {
      g.age += dt;
      const rx = Math.min(507, 62 + g.age * 110) * g.scale;
      const ry = Math.min(247, 36 + g.age * 55) * g.scale;
      g.emit += dt * 32;
      while (g.emit >= 1 && g.age < 7.1) {
        g.emit--;
        this.r.physics.gasPuff(g.x, g.y, rx, ry, g.scale);
      }
      while (g.tick < 22 && g.age >= g.tick * .30 && !this.locked) {
        g.tick++;
        const box = this.r.monsterRect;
        let contact = null;
        for (let iy=1; iy<8 && !contact; iy++) for (let ix=1; ix<8; ix++) {
          const x=box.x+box.width*ix/8, y=box.y+box.height*iy/8;
          if (((x-g.x)/rx)**2+((y-g.y)/(ry*1.15))**2<1 && this.r.opaqueAt(x,y)) { contact={x,y}; break; }
        }
        if (contact) this.apply('acid',g.power/22,contact.x,contact.y,false);
      }
    }
    this.gasClouds = this.gasClouds.filter(g=>g.age<7.1);
    for (const f of this.portalFields) {
      if (this.locked) { this.audio.endPortalSound(f); continue; }
      f.age += dt;
      if (!this.locked && f.age < 5.93 && !f.collapsed) this.audio.portalSound(f);
      else this.audio.endPortalSound(f);
      if (!this.locked && f.age >= 5.93 && !f.collapsed) {
        f.collapsed = true;
        const box = this.r.monsterRect;
        const pose = this.r.collisionPose;
        let contact = null;
        for (let iy=1; iy<8 && !contact; iy++) for (let ix=1; ix<8; ix++) {
          const dx=box.width*(ix/8-.5), dy=box.height*(iy/8-.5);
          const a=pose?.tilt || 0;
          const x=(pose?.safeX ?? box.x+box.width/2)+dx*Math.cos(a)-dy*Math.sin(a);
          const y=(pose?.safeY ?? box.y+box.height/2)+dx*Math.sin(a)+dy*Math.cos(a);
          if (Math.hypot(x-f.x,y-f.y)<=620*f.scale && this.r.opaqueAt(x,y)) { contact={x,y}; break; }
        }
        this.audio.play('portalBoom',.41);
        this.r.specialImpact('portal',f.x,f.y);
        if (contact) this.apply('portal',f.power,contact.x,contact.y,false,620*f.scale);
        else this.r.explosion(f.x,f.y,160*f.scale);
      }
    }
    this.portalFields = this.portalFields.filter(f=>f.age<6.38);
    for (const e of this.echoes)
      if ((e.wait -= dt) <= 0 && !this.locked) this.apply(e.id, e.power, e.x, e.y, false);
    this.echoes = this.echoes.filter((e) => e.wait > 0);
    if (this.burn > 0 && !this.locked) {
      this.burn -= dt;
      this.burnTick -= dt;
      if (this.burnTick <= 0) {
        this.burnTick += 0.4;
        const { x, y } = this.r.center;
        this.apply('flamethrower', damage(s, 'flamethrower') * 1.35, x, y, false);
      }
    }
  }
  fire(w) {
    const id = w.id,
      a = this.slot(),
      r = this.r,
      p = this.aim || r.center;
    if (!this.aimAllowed(p)) return;
    a.cd = w.interval + Math.min(0, a.cd) + (id === 'minigun' ? 0.092 * (1 - this.spin) : 0);
    a.count++;
    if (id === 'nuke') {
      if (!mastered(this.s) || this.nukeBomb) return;
      const ground = r.floor || r.height * .78;
      const scale = ground / 900;
      this.nukeBomb = {x: clamp(p.x / r.width, .14, .86), y: -330, vy: 390, life: 4, ground: ground / scale};
      this.release();
      this.audio.play('nuke', .65);
      return;
    }
    if (!this.s.practice && !this.s.daily.used.includes(id)) this.s.daily.used.push(id);
    this.global = 0.033;
    this.kick = 1;
    let power = damage(this.s, id);
    if (id === 'tap' && a.count % 3 === 0) power *= 2;
    if (id === 'sonic' && a.count % 4 === 0) power *= 3;
    const loop = ['flamethrower', 'minigun'].includes(id) && this.held;
    if (!['thunder','portal'].includes(id)) this.audio.play(id, id === 'minigun' ? 0.19 : 0.36, loop);
    const o = r.muzzlePoint(id, p), targetMark=this.aimedMark(p);
    if (id === 'sonic') {
      r.fireSonicFx(o, p, power, a.count, targetMark);
      if (w.magazine && !this.s.noReload && --a.ammo === 0) this.reload();
      return;
    }
    if (!w.visual || id === 'minigun') {
      if (id !== 'tap') {
        this.flares.push({ ...o, id, angle: Math.atan2(p.y-o.y,p.x-o.x), life: 0.07, max: 0.07 });
        this.eject(id);
      }
    }
    const b = r.monsterRect,
      scale = Math.min(b.width, b.height);
    for (let i = 0; i < (id === 'airstrike' ? 3 : w.pellets); i++) {
      const k = (i * Math.PI) / 3,
        spread = i
          ? scale * 0.23
          : id === 'minigun'
            ? scale * 0.11
            : id === 'flamethrower'
              ? scale * 0.08
              : 0;
      const tx = p.x + spread * (i ? Math.cos(k) : Math.random() - 0.5),
        ty = p.y + spread * (i ? Math.sin(k) : Math.random() - 0.5);
      const proj = {
        id,
        kind: w.kind || 'bullet',
        color: w.color,
        x: o.x,
        y: o.y,
        ox: o.x,
        oy: o.y,
        tx,
        ty,
        age: 0,
        duration: w.flight + i * 0.006,
        arc: ['grenade','bottles','portal','thunder'].includes(id) ? Math.min(r.height * .075, Math.hypot(tx-o.x,ty-o.y)*.12) : 0,
        power,
        count: a.count,
      };
      if (id === 'bottles') proj.texture = ['bottles-projectile','bottles-projectile-amber','bottles-projectile-green','bottles-projectile-purple'][Math.floor(Math.random()*4)];
      if(travellingShot(id)) {
        const end=extendShot(o,{x:tx,y:ty},r);
        proj.tx=end.x; proj.ty=end.y;
        proj.duration=Math.max(.016,Math.hypot(end.x-o.x,end.y-o.y)/Math.max(1,r.width*.65)*(w.flight+i*.006));
        // Complete the shallow lob at the pointer, not at the off-screen endpoint.
        if (proj.arc) proj.aimT = 1/end.ratio;
      }
      if(id==='airstrike'){
        const spacing = Math.min(42 * r.view.scale, b.width * .18);
        proj.tx = clamp(p.x + (i - 1) * spacing, b.x, b.x + b.width);
        proj.ty = p.y;
        proj.x = proj.ox = proj.tx;
        proj.y = proj.oy = -100 - i * 36 * r.view.scale;
        proj.duration = w.flight + i * .12;
        proj.power = power / 3;
      }
      if (i===0 && targetMark) {
        const q=this.resolveMark(targetMark);
        if(q) { proj.targetMark=targetMark; proj.tx=q.x; proj.ty=q.y; proj.duration=w.flight; proj.aimT=1; }
      }
      if (id === 'tap') this.land({ ...proj, x: tx, y: ty });
      else this.bullets.push(proj);
    }
    if (w.magazine && !this.s.noReload && --a.ammo === 0) this.reload();
  }
  land(b) {
    if (this.locked || b.back) return;
    const { x, y, id } = b,
      w = weaponById(id),
      r = this.r,
      box = r.monsterRect;
    const radius = w.kind ? clamp(box.height * 0.44, 54, 164) : 0;
    const dist = closestRectDistance(x, y, box);
    const aimed = b.targetMark ? this.resolveMark(b.targetMark) : null;
    if (id === 'bottles') {
      this.audio.play(['bottlesBoom','bottlesBoom2','bottlesBoom3'][Math.floor(Math.random()*3)], .41);
      r.specialImpact(id,x,y,b);
    } else if (id === 'firework') {
      const clock = {};
      r.specialImpact(id,x,y,clock);
      this.audio.play('fireworkBoom', .41, false, (ctx,node,start) => {
        if (ctx.state === 'running') Object.assign(clock,{ctx,node,start});
      });
    } else if (radius && !['portal','thunder'].includes(id)) this.audio.play(id + 'Boom', 0.41);
    if (id === 'portal') {
      this.consumeMark(aimed || this.rings.find(q=>Math.hypot(x-q.x,y-q.y)<=q.r+3));
      this.portalFields.push({x,y,age:0,scale:Math.max(.1,r.view.scale),power:b.power*1.54,collapsed:false});
      return;
    }
    if (id === 'acid') {
      this.consumeMark(aimed || this.rings.find(q=>Math.hypot(x-q.x,y-q.y)<=q.r+3));
      this.gasClouds.push({x,y,age:0,tick:0,emit:1,scale:Math.max(.1,r.view.scale),power:b.power*1.54});
      return;
    }
    if (!b.collided && dist > (radius || Math.max(9, Math.min(20, box.width * 0.1)))) {
      if (radius && id !== 'bottles') r.explosion(x, y, radius);
      return;
    }
    if (!this.active) this.idleAt = this.time + 10;
    this.active = true;
    const ring = aimed || this.rings.find(q=>Math.hypot(x-q.x,y-q.y)<=q.r+3), weak=!!ring;
    if (['rifle', 'pistol', 'minigun', 'shotgun', 'awp'].includes(id)) {
      const edge = Math.max(
        Math.abs((x - box.x) / box.width - 0.5),
        Math.abs((y - box.y) / box.height - 0.5),
      );
      if (!weak && (edge > 0.34 || ++this.glance % 5 === 0)) this.rebound(b, box);
    }
    const factor = weak ? (id === 'awp' ? 3 : id === 'railgun' ? 2 : 1.75) : 1;
    let power = b.power * factor * (radius ? 1 - (0.6 * dist) / radius : 1);
    if (weak) this.consumeMark(ring);
    if (id === 'flamethrower') this.burn = 2;
    if(id==='airstrike') for(let j=1;j<=3;j++) this.echoes.push({id,power:power*.18,x,y,wait:j*.35});
    if (id === 'thunder') this.audio.play('thunder', .41);
    if (id === 'thunder' || (id === 'tesla' && b.count % 3 === 0)) {
      // Delays affect the next windup. An ongoing audio cue always plays once.
      if (this.incoming) this.delay = Math.min(1.2, this.delay + 0.4);
      else this.attack = Math.min(14, this.attack + 0.4);
    }
    if (id === 'cryo') {
      if (++this.frost === 4) {
        this.frost = 0;
        this.freeze = 0.48;
        power *= 2.6;
        this.audio.play('shatter', 0.2);
        r.specialImpact('cryo', x, y);
      }
    }
    if (id === 'tank' && mastered(this.s)) {
      // The shell already triggers the standard fire/smoke blast and tankBoom.
      // Mastery adds damage echoes only, never fireworks.
      for (let i = 1; i <= 3; i++)
        this.echoes.push({
          id,
          power: power * 0.12,
          x: x + Math.sin(i * 2) * 18,
          y: y - i * 8,
          wait: i * 0.14,
        });
    }
    if (id === 'sawlauncher') {
      this.bullets.push({ ...b, back: true, ox: x, oy: y, tx: b.ox, ty: b.oy, age: 0, duration: Math.max(.08, b.age || .08), arc: -24 });
      this.echoes.push({ id, power: power * 0.86, x, y, wait: 0.09 });
    }
    this.apply(id, power, x, y, weak, radius);
  }
  apply(id, power, x, y, weak, radius = 0) {
    if (this.locked) return;
    const h = hit(this.s, power, id, weak);
    if (!h) return;
    this.r.impact(h.dealt, h.dead, x, y, { blast: !!radius, radius, weak, glass: id === 'bottles' });
    if (!['bottles','firework'].includes(id) && (weak || ['tesla', 'sonic', 'railgun', 'thunder', 'sawlauncher'].includes(id)))
      this.r.specialImpact(id, x, y);
    if (h.dead) {
      this.locked = true;
      this.magnet = null;
      this.magnetAnchor = null;
      this.bullets = this.bullets.filter(b => b.id === 'airstrike' && b.age < b.duration);
      this.echoes = [];
      this.gasClouds = [];
      for (const f of this.portalFields) this.audio.endPortalSound(f);
      this.portalFields = [];
      this.audio.stopLoops();
      this.onKill(h);
    }
  }
}

return {WeaponSystem,magnetFlightAngle,magnetFloorPose,magnetRecoveryBounce};})();
const m15=(()=>{
const TAU = Math.PI * 2;
const clip = (n) => Math.min(1, Math.max(0, n));
function windup(sys) {
  if (!sys?.incoming) return 0;
  const t = sys.flightProgress;
  return t < 0.16 ? Math.sin((t / 0.16) * Math.PI * 0.65) : 0.89 * (1 - clip((t - 0.16) / 0.105));
}
function renderThrow(r, c, monster, item) {
  const s = r.weaponSystem,
    t = s.flightProgress,
    random = s.throwSeed;
  const b = r.monsterRect,
    a = r.minerRect;
  const arrow = monster.attack.endsWith('-arrow');
  const toX = a.x + a.width * 0.55,
    toY = a.y + a.height * 0.36;
  const fromX = b.x + b.width * (0.13 + 0.095 * random),
    fromY = b.y + b.height * (0.31 + random * 0.16);
  const size = Math.max(22, Math.min(62, r.width * 0.089, r.height * 0.08)) * (arrow ? 1.32 : 1);
  const u = clip((t - 0.16) / 0.84);
  // Vary height, rotation, and release point per throw. Match position at release.
  const rise =
    Math.max(
      0,
      Math.min(
        fromY - r.view.start - size * 0.62,
        Math.min(r.height * 0.24, Math.abs(fromX - toX) * 0.53) * (0.53 + 0.47 * random),
      ),
    ) * (arrow ? 0.42 : 1);
  const x = (v) => fromX + (toX - fromX) * v;
  const y = (v) => fromY + (toY - fromY) * v - 4 * rise * v * (1 - v);
  const pull = t < 0.16 ? Math.sin(Math.PI * (t / 0.16)) : 0;
  const px = x(u) + pull * b.width * 0.1,
    py = y(u) - pull * size * 0.43;
  c.save();
  if (u > 0) {
    // Several tapered pixel streaks stay on the path.
    c.lineCap = 'round';
    for (let j = 1; j <= 7; j++) {
      const v = Math.max(0, u - j * 0.014),
        v0 = Math.max(0, u - (j - 1) * 0.014);
      c.strokeStyle = j < 4 ? '#ffeda1' : '#ffb84c';
      c.lineWidth = (8 - j) * size * 0.026;
      c.globalAlpha = (8 - j) * 0.059;
      c.beginPath();
      c.moveTo(x(v), y(v));
      c.lineTo(x(v0), y(v0));
      c.stroke();
    }
    for (let j = 1; j <= 6; j++) {
      const v = u - j * 0.019;
      if (v < 0) break;
      const m = size * (0.091 - j * 0.008);
      c.globalAlpha = 0.7 - j * 0.08;
      c.fillStyle = j % 2 ? '#fffbd9' : '#ffbb52';
      c.fillRect(x(v), y(v) + Math.sin(11 * j + u * 7) * size * 0.25, m, m);
    }
  }
  c.globalAlpha = 1;
  c.translate(px, py);
  if (arrow) c.rotate(Math.atan2((toY - fromY) - 4 * rise * (1 - 2 * u), toX - fromX) + Math.PI / 4);
  else c.rotate((random < 0.5 ? -1 : 1) * TAU * ((1.5 + random * 1.6) * u - 0.09 * pull));
  const k =
    (size / Math.max(item.width, item.height)) *
    (0.38 + 0.62 * clip(t / 0.105)) *
    (1 + 0.14 * Math.sin(Math.PI * u));
  c.drawImage(item, (-item.width * k) / 2, (-item.height * k) / 2, item.width * k, item.height * k);
  c.restore();
}
function hitBurst(r, c) {
  if (!r.hurt) return;
  const b = r.minerRect,
    t = 1 - r.hurt / 0.74,
    d = clip(t * 1.75),
    k = Math.min(b.width, b.height);
  c.save();
  c.translate(b.x + b.width * 0.55, b.y + b.height * 0.36);
  const grow = 1 - (1 - Math.min(1, t * 1.65)) ** 3, fade = 1 - t;
  c.globalCompositeOperation = 'lighter';
  const glow = (x,y,r,stops) => {
    const g = c.createRadialGradient(x,y,0,x,y,r);
    for (const [at,color] of stops) g.addColorStop(at,color);
    c.fillStyle=g; c.beginPath(); c.arc(x,y,r,0,TAU); c.fill();
  };
  const radius = k * (0.25 + 0.65 * grow);
  glow(0,0,radius,[[0,`rgba(255,255,245,${fade})`],[.12,`rgba(255,232,135,${.96*fade})`],[.38,`rgba(255,118,25,${.82*fade})`],[.7,`rgba(190,38,8,${.42*fade})`],[1,'rgba(70,15,5,0)']]);
  for(let i=0;i<12;i++) {
    const a=i*TAU/12+Math.sin(i*79)*.16, q=radius*(.55+.45*(.5+.5*Math.sin(i*17)));
    glow(Math.cos(a)*q*.42,Math.sin(a)*q*.34,q*.58,[[0,`rgba(255,190,58,${.58*fade})`],[.55,`rgba(240,70,18,${.4*fade})`],[1,'rgba(80,15,8,0)']]);
  }
  c.globalCompositeOperation='source-over';
  c.globalAlpha = clip((1 - t) * 4);
  c.textAlign = 'center';
  c.lineWidth = 4;
  c.strokeStyle = '#541711';
  c.fillStyle = '#fff4cd';
  c.font = '400 ' + Math.min(35, Math.max(17, k * 0.2)) + 'px Rubik,sans-serif';
  const pos = -b.height * (0.36 + 0.14 * t);
  c.strokeText('−' + r.lastHurt, 0, pos);
  c.fillText('−' + r.lastHurt, 0, pos);
  c.restore();
}

return {windup,renderThrow,hitBurst};})();
const m17=(()=>{
// Normalized convex hulls of visible pixels. No runtime readback on mobile.
const contours={cryo:[0.005,0.45,0.175,0.058,0.37,0.023,0.907,0.131,1,0.426,1,0.6,0.94,0.925,0.098,0.97,0.015,0.92],"diamond-sword":[0.0136,0.5971,0.3197,0.1026,0.4966,0.0073,0.6735,0.1026,0.9796,0.5971,0.9796,0.6007,0.6735,0.8974,0.4966,0.9927,0.3197,0.8974,0.0136,0.6007],"flamethrower":[0.0097,0.4289,0.0116,0.4211,0.0135,0.4158,0.0426,0.3632,0.1277,0.2289,0.1296,0.2263,0.1354,0.2237,0.1683,0.2237,0.2224,0.2342,0.9749,0.4105,0.9845,0.4211,0.9865,0.4237,0.9884,0.4316,0.9884,0.4737,0.9865,0.5,0.9845,0.5053,0.971,0.5289,0.9691,0.5316,0.9188,0.5658,0.9052,0.5737,0.3211,0.7737,0.3172,0.7737,0.3037,0.7684,0.2611,0.7474,0.2515,0.7421,0.2476,0.7395,0.0484,0.6,0.0406,0.5921,0.0232,0.5684,0.0174,0.5579,0.0135,0.5474,0.0116,0.5368,0.0097,0.4711],"minigun":[0.0057,0.4043,0.0079,0.3826,0.0227,0.2978,0.0521,0.1391,0.0544,0.1283,0.0646,0.0891,0.0668,0.087,0.0725,0.0848,0.0804,0.0826,0.2967,0.0348,0.4405,0.0348,0.9638,0.313,0.9683,0.3174,0.9841,0.3348,0.9853,0.3391,0.9932,0.387,0.9932,0.4696,0.9853,0.5217,0.983,0.5261,0.9796,0.5304,0.9672,0.5435,0.9649,0.5457,0.3296,0.9435,0.3126,0.9522,0.308,0.9543,0.2956,0.9587,0.2741,0.963,0.265,0.963,0.1733,0.9543,0.1506,0.9522,0.1359,0.95,0.1234,0.9413,0.1212,0.9391,0.1178,0.9348,0.1121,0.9239,0.1076,0.9109,0.0906,0.8587,0.0883,0.85,0.0057,0.413],"sawlauncher":[0.0145,0.4875,0.0217,0.4688,0.029,0.4594,0.0362,0.4531,0.1739,0.3594,0.1884,0.35,0.1993,0.3438,0.5797,0.3312,0.7935,0.3312,0.8007,0.3344,0.8623,0.3656,0.9022,0.3937,0.9203,0.4094,0.9275,0.4188,0.9457,0.4531,0.9493,0.4625,0.9565,0.5031,0.9565,0.525,0.9457,0.5656,0.9384,0.5813,0.9348,0.5875,0.9167,0.6156,0.8913,0.6375,0.8623,0.6563,0.7899,0.6937,0.1739,0.825,0.1558,0.825,0.1232,0.8156,0.0833,0.8,0.0471,0.7844,0.029,0.775,0.0217,0.7688,0.0145,0.5156],"tesla":[0.0086,0.3453,0.01,0.3363,0.0129,0.3243,0.0158,0.3153,0.0187,0.3093,0.264,0.027,0.2927,0.015,0.4433,0.015,0.6743,0.0961,0.8379,0.2132,0.9498,0.3093,0.9527,0.3123,0.9656,0.3303,0.9756,0.3514,0.99,0.4264,0.9914,0.4474,0.9914,0.4505,0.99,0.4655,0.9885,0.4745,0.9756,0.5405,0.9699,0.5526,0.9641,0.5616,0.957,0.5706,0.9455,0.5826,0.2783,0.979,0.2611,0.979,0.2554,0.976,0.2382,0.964,0.2209,0.9489,0.2109,0.9399,0.1879,0.9159,0.0215,0.7357,0.0172,0.7297,0.0143,0.7237,0.0115,0.7147,0.0086,0.6997],"firework":[0.0028,0.3911,0.0042,0.3836,0.0056,0.378,0.0194,0.3389,0.0236,0.3277,0.0389,0.3054,0.0417,0.3017,0.0486,0.2942,0.0528,0.2905,0.2333,0.1732,0.2375,0.1713,0.2431,0.1695,0.2736,0.1639,0.4139,0.1546,0.7986,0.149,0.8069,0.149,0.8111,0.1508,0.8708,0.1937,0.9042,0.2179,0.9625,0.2626,0.9861,0.2812,0.9917,0.2868,0.9944,0.2905,0.9958,0.2942,0.9958,0.3054,0.9944,0.3091,0.9819,0.3259,0.9611,0.3501,0.8944,0.4246,0.8486,0.4749,0.8444,0.4786,0.8417,0.4804,0.2097,0.8641,0.2,0.8696,0.1958,0.8715,0.1806,0.8715,0.1722,0.8678,0.1583,0.8603,0.1042,0.8305,0.0708,0.8119,0.0625,0.8063,0.0569,0.7989,0.0514,0.784,0.0028,0.419],"railgun":[0.0177,0.4009,0.0231,0.3934,0.0367,0.3785,0.0421,0.3756,0.0639,0.3651,0.3342,0.2757,0.3397,0.2742,0.4049,0.2697,0.4144,0.2697,0.9049,0.3443,0.9633,0.3562,0.9715,0.3681,0.9742,0.3726,0.981,0.3845,0.9823,0.3875,0.9823,0.5127,0.981,0.541,0.9769,0.5484,0.9701,0.5604,0.9674,0.5648,0.9633,0.5708,0.2595,0.6811,0.2432,0.6811,0.2391,0.6796,0.0448,0.5872,0.0421,0.5857,0.038,0.5827,0.0272,0.5708,0.0258,0.5618,0.0177,0.4173],"sonic":[0.0113,0.4043,0.0127,0.3914,0.0155,0.3806,0.0169,0.3763,0.0211,0.3656,0.0239,0.3591,0.0282,0.3505,0.0352,0.3398,0.2507,0.1505,0.2563,0.1462,0.3746,0.0968,0.3831,0.0946,0.4141,0.0882,0.4662,0.0774,0.8437,0.0194,0.8775,0.0194,0.8944,0.0237,0.9028,0.028,0.9056,0.0301,0.9085,0.0344,0.9563,0.1419,0.9592,0.1505,0.9648,0.1763,0.9676,0.1914,0.9718,0.2172,0.9732,0.228,0.9831,0.3656,0.9831,0.5505,0.9648,0.9656,0.2944,0.9806,0.2746,0.9806,0.2648,0.9785,0.2606,0.9763,0.2577,0.9742,0.2535,0.9699,0.2352,0.9484,0.2085,0.914,0.0507,0.7054,0.0493,0.7032,0.0451,0.6946,0.0423,0.6882,0.0394,0.6796,0.0127,0.5785,0.0113,0.5699],"thunder":[0.0093,0.9456,0.0105,0.94,0.2051,0.28,0.2098,0.2667,0.2168,0.2489,0.2191,0.2433,0.2914,0.0811,0.303,0.0589,0.3065,0.0567,0.3089,0.0556,0.317,0.0522,0.3287,0.0478,0.338,0.0444,0.4138,0.0211,0.4196,0.02,0.472,0.0133,0.4814,0.0122,0.5291,0.0067,0.5385,0.0067,0.7145,0.08,0.7401,0.0922,0.7529,0.1,0.7599,0.1044,0.7692,0.1111,0.9196,0.22,0.9266,0.2256,0.9277,0.2267,0.9674,0.2856,0.9709,0.2944,0.9895,0.3478,0.9907,0.3522,0.9907,0.3544,0.9883,0.3633,0.9231,0.5467,0.9196,0.5544,0.9149,0.5633,0.9114,0.5667,0.3765,0.93,0.3695,0.9333,0.366,0.9344,0.127,0.9922,0.1131,0.9956,0.1072,0.9967,0.0886,0.9967,0.0816,0.9956,0.0641,0.9922,0.0455,0.9878,0.035,0.9844,0.0256,0.98,0.0221,0.9778,0.0186,0.9744,0.014,0.9689,0.0117,0.9644,0.0093,0.9578],"rpg-launcher":[0.0547,0.3789,0.0566,0.3438,0.0586,0.3242,0.0605,0.3164,0.0684,0.2969,0.4668,0.1719,0.4883,0.1719,0.6875,0.2266,0.8398,0.3242,0.8457,0.3281,0.9395,0.3945,0.9434,0.4023,0.9434,0.4297,0.9414,0.4336,0.5898,0.7109,0.5801,0.7148,0.5684,0.7188,0.5547,0.7227,0.4082,0.7422,0.3965,0.7422,0.377,0.7344,0.3691,0.7305,0.0703,0.5547,0.0605,0.5352,0.0586,0.5234,0.0566,0.5078,0.0547,0.4727],"grenade":[0.2267,0.5667,0.2333,0.2778,0.24,0.2611,0.2533,0.2389,0.3267,0.1333,0.3333,0.1278,0.3467,0.1222,0.5867,0.1222,0.6,0.1278,0.62,0.1444,0.64,0.1722,0.6733,0.2222,0.72,0.3,0.7333,0.3278,0.7533,0.3722,0.7667,0.4111,0.7733,0.4333,0.78,0.4611,0.7867,0.5111,0.7867,0.5389,0.78,0.7389,0.7733,0.7444,0.5667,0.8778,0.5533,0.8833,0.52,0.8889,0.42,0.8889,0.38,0.8833,0.3667,0.8778,0.3,0.8056,0.2867,0.7889,0.2667,0.7611,0.24,0.7056,0.2333,0.6833,0.2267,0.65],"tank":[0.003,0.6339,0.03,0.5118,0.032,0.5039,0.035,0.4961,0.253,0.0177,0.255,0.0138,0.258,0.0138,0.46,0.0433,0.477,0.0472,0.537,0.063,0.983,0.2697,0.985,0.2717,0.989,0.2795,0.99,0.2835,0.991,0.2933,0.991,0.3622,0.976,0.7697,0.974,0.7854,0.973,0.7913,0.972,0.7953,0.963,0.8268,0.96,0.8346,0.956,0.8425,0.941,0.8681,0.936,0.876,0.929,0.8839,0.908,0.9055,0.882,0.9311,0.854,0.9567,0.847,0.9626,0.83,0.9744,0.822,0.9783,0.817,0.9803,0.802,0.9823,0.22,0.9823,0.17,0.9803,0.163,0.9783,0.15,0.9705,0.147,0.9685,0.126,0.9508,0.107,0.9331,0.097,0.9232,0.076,0.8996,0.054,0.8701,0.043,0.8524,0.041,0.8484,0.028,0.811,0.024,0.7874,0.003,0.6358],"pistol-frame-0":[0.0333,0.8371,0.0458,0.3287,0.1,0.2022,0.1083,0.191,0.1854,0.1236,0.2146,0.1236,0.9292,0.1489,0.9417,0.1517,0.9458,0.1573,0.9708,0.1966,0.9729,0.2022,0.975,0.2135,0.975,0.2612,0.9625,0.3511,0.9604,0.3567,0.9542,0.3708,0.2813,0.927,0.2625,0.927,0.2458,0.9242,0.1021,0.8989,0.0875,0.8961,0.0813,0.8933,0.0375,0.8511,0.0333,0.8455],"pistol-frame-1":[0.0333,0.8427,0.0458,0.3371,0.075,0.2331,0.0771,0.2275,0.0833,0.2191,0.1583,0.1292,0.1833,0.1292,0.9083,0.1517,0.9271,0.1545,0.9313,0.1573,0.9688,0.1966,0.9708,0.1994,0.9729,0.2051,0.975,0.2135,0.975,0.2669,0.9729,0.2781,0.9542,0.3539,0.9521,0.3596,0.9437,0.3764,0.9417,0.3792,0.2813,0.9326,0.2625,0.9326,0.2458,0.9298,0.1979,0.9213,0.1187,0.9073,0.0875,0.9017,0.0833,0.8989,0.0396,0.8567,0.0354,0.8511,0.0333,0.8455],"pistol-frame-2":[0.0292,0.8455,0.0417,0.3371,0.0479,0.2022,0.05,0.1966,0.0563,0.1882,0.125,0.1208,0.1542,0.1208,0.9083,0.1461,0.9271,0.1489,0.9313,0.1517,0.975,0.1938,0.9792,0.1994,0.9812,0.2051,0.9833,0.2219,0.9833,0.2416,0.9812,0.2612,0.9479,0.3539,0.9396,0.3708,0.9375,0.3736,0.2813,0.9326,0.2771,0.9354,0.2667,0.9354,0.0792,0.9017,0.0354,0.8596,0.0313,0.8539,0.0292,0.8483],"rifle-frame-0":[0.2227,0.4437,0.2253,0.4375,0.3867,0.3781,0.5247,0.3594,0.7487,0.3594,0.7513,0.3656,0.776,0.4313,0.7773,0.4406,0.7773,0.45,0.776,0.4594,0.7747,0.4625,0.5326,0.7625,0.526,0.7625,0.2279,0.6094,0.2266,0.6062,0.2253,0.5969,0.224,0.55,0.2227,0.5],"rifle-frame-1":[0.2357,0.4594,0.237,0.4219,0.2396,0.4156,0.3932,0.3563,0.5221,0.3406,0.7383,0.3406,0.7396,0.3438,0.763,0.4094,0.763,0.4375,0.5326,0.7281,0.5313,0.7281,0.2435,0.5813,0.2409,0.5781,0.2396,0.5719],"rifle-frame-2":[0.2227,0.475,0.224,0.4688,0.2253,0.4656,0.3906,0.3781,0.5247,0.3594,0.7422,0.3531,0.75,0.3531,0.7526,0.3594,0.7773,0.425,0.7786,0.4313,0.7786,0.45,0.7773,0.4562,0.5378,0.7625,0.5313,0.7625,0.2331,0.6375,0.2305,0.6312,0.2292,0.625,0.2279,0.6031,0.2227,0.4969],"shotgun-frame-0":[0.0521,0.4688,0.0531,0.4531,0.0542,0.4437,0.0573,0.4344,0.0604,0.4313,0.3854,0.2813,0.3927,0.2781,0.4042,0.275,0.9281,0.2656,0.9323,0.2656,0.9448,0.2906,0.9458,0.2938,0.9469,0.3,0.9469,0.3438,0.9458,0.35,0.8542,0.4531,0.0615,0.7875,0.0563,0.7875,0.0542,0.7813,0.0531,0.7656,0.0521,0.6969],"shotgun-frame-1":[0.05,0.4688,0.051,0.4406,0.0521,0.4344,0.0563,0.4219,0.0604,0.4188,0.3844,0.2719,0.3917,0.2687,0.4906,0.2656,0.9271,0.2562,0.9292,0.2562,0.9313,0.2594,0.9427,0.2813,0.9448,0.2875,0.9458,0.2938,0.9458,0.3344,0.9448,0.3438,0.9427,0.35,0.8531,0.45,0.0594,0.7844,0.0583,0.7844,0.0563,0.7813,0.0531,0.7719,0.0521,0.7594,0.051,0.7281,0.05,0.6656],"shotgun-frame-2":[0.049,0.4562,0.05,0.4437,0.0531,0.4344,0.0563,0.4313,0.3812,0.2719,0.3906,0.2687,0.5042,0.2656,0.9313,0.2562,0.9333,0.2562,0.9354,0.2594,0.9469,0.2813,0.9479,0.2844,0.95,0.2969,0.95,0.3312,0.949,0.3406,0.9479,0.3438,0.9458,0.3469,0.8594,0.4469,0.0573,0.7937,0.0552,0.7937,0.0531,0.7906,0.051,0.7781,0.05,0.7344,0.049,0.6031],"awp-frame-0":[0.074,0.4531,0.075,0.4469,0.0771,0.4437,0.2594,0.2469,0.3854,0.1875,0.4052,0.1875,0.5521,0.2281,0.5615,0.2313,0.926,0.4,0.9271,0.4031,0.9281,0.4094,0.9281,0.4344,0.9271,0.4437,0.926,0.4469,0.924,0.45,0.2823,0.7438,0.076,0.7438,0.074,0.7375],"awp-frame-1":[0.0708,0.4625,0.0719,0.4531,0.074,0.4469,0.076,0.4437,0.2562,0.2469,0.3812,0.1906,0.3906,0.1875,0.3917,0.1875,0.5583,0.2281,0.926,0.3969,0.9271,0.4,0.9281,0.4094,0.9281,0.4375,0.9271,0.4469,0.925,0.45,0.275,0.7469,0.2698,0.7469,0.074,0.7406,0.0719,0.7344,0.0708,0.4844],"awp-frame-2":[0.0729,0.4562,0.076,0.4469,0.0781,0.4437,0.2594,0.2437,0.3865,0.1875,0.4042,0.1875,0.5615,0.2281,0.9271,0.3969,0.9281,0.4,0.9292,0.4063,0.9292,0.4406,0.9281,0.4469,0.9271,0.45,0.2833,0.7438,0.0771,0.7438,0.075,0.7406,0.074,0.7375,0.0729,0.4906],"minigun-frame-1":[0.0057,0.413,0.008,0.3913,0.0194,0.3239,0.0217,0.3109,0.0526,0.1435,0.0549,0.1326,0.0651,0.0935,0.0663,0.0913,0.0697,0.0891,0.0754,0.087,0.2971,0.037,0.4217,0.0348,0.4423,0.0348,0.9623,0.313,0.9657,0.3152,0.984,0.3326,0.9874,0.3391,0.9954,0.3891,0.9954,0.4717,0.9874,0.5239,0.9863,0.5283,0.984,0.5326,0.9691,0.5478,0.9623,0.5543,0.336,0.9435,0.3154,0.9543,0.3063,0.9587,0.296,0.9609,0.2766,0.963,0.2651,0.963,0.216,0.9587,0.192,0.9565,0.1451,0.9522,0.1371,0.95,0.1269,0.9435,0.1246,0.9413,0.1177,0.9326,0.1143,0.9261,0.1109,0.9174,0.0937,0.8652,0.0903,0.8543,0.0891,0.85],"minigun-frame-2":[0.0046,0.4087,0.008,0.3826,0.0091,0.3761,0.0525,0.1413,0.0651,0.0935,0.0674,0.0891,0.0708,0.087,0.0765,0.0848,0.2968,0.037,0.4247,0.0348,0.4429,0.0348,0.968,0.313,0.9886,0.3326,0.992,0.3391,0.9932,0.3522,0.9954,0.3913,0.9966,0.413,0.9966,0.4913,0.992,0.5283,0.9897,0.537,0.9863,0.5413,0.9726,0.5543,0.9646,0.5609,0.3288,0.9478,0.3151,0.9543,0.3025,0.9587,0.2945,0.9609,0.2785,0.963,0.2648,0.963,0.1393,0.9522,0.1256,0.9435,0.1233,0.9413,0.1199,0.937,0.1107,0.9196,0.1084,0.913,0.0925,0.863,0.089,0.8522,0.0879,0.8478,0.0046,0.4152],"minigun-frame-3":[0.0046,0.4087,0.008,0.3826,0.0528,0.1413,0.0654,0.0935,0.0677,0.0913,0.0712,0.0891,0.0792,0.087,0.2974,0.037,0.4225,0.0348,0.442,0.0348,0.9633,0.313,0.9851,0.3304,0.9897,0.3391,0.9908,0.3435,0.9977,0.387,0.9977,0.4696,0.992,0.5196,0.9897,0.5283,0.9885,0.5304,0.9862,0.5326,0.9644,0.5522,0.3295,0.9478,0.3249,0.95,0.3123,0.9543,0.2985,0.9587,0.2767,0.963,0.2641,0.963,0.1561,0.9543,0.1378,0.9522,0.1251,0.9435,0.1206,0.9391,0.1171,0.9348,0.1102,0.9217,0.1056,0.9087,0.0999,0.8913,0.0907,0.863,0.0873,0.85,0.0046,0.4174],"minigun-frame-4":[0.0046,0.4022,0.008,0.3761,0.0517,0.1413,0.0643,0.0935,0.0666,0.0891,0.07,0.087,0.0781,0.0848,0.3008,0.037,0.4237,0.0348,0.4397,0.0348,0.4443,0.037,0.961,0.3109,0.9839,0.3326,0.9874,0.3391,0.9885,0.3435,0.9977,0.4,0.9977,0.4717,0.9966,0.4804,0.9874,0.5239,0.9862,0.5283,0.9851,0.5304,0.9633,0.5522,0.318,0.9522,0.3134,0.9543,0.3065,0.9565,0.2801,0.963,0.2583,0.963,0.147,0.9543,0.1366,0.9522,0.1263,0.9457,0.124,0.9435,0.1171,0.9348,0.1114,0.9239,0.1068,0.9109,0.0987,0.887,0.093,0.8696,0.0896,0.8587,0.0873,0.85,0.0046,0.4152],"minigun-frame-5":[0.0046,0.4109,0.008,0.3826,0.0092,0.3761,0.0217,0.3087,0.0561,0.1391,0.0572,0.1348,0.0686,0.0957,0.0709,0.0913,0.0732,0.0891,0.0778,0.087,0.3009,0.0348,0.4394,0.0348,0.4451,0.037,0.9588,0.313,0.9828,0.3304,0.9874,0.3391,0.9954,0.3935,0.9954,0.4783,0.9863,0.5261,0.9851,0.5304,0.9828,0.5348,0.9805,0.537,0.96,0.5522,0.3307,0.9478,0.3192,0.9543,0.3146,0.9565,0.3032,0.9609,0.2803,0.963,0.254,0.963,0.1487,0.9565,0.1384,0.9543,0.127,0.9478,0.1224,0.9435,0.1167,0.9348,0.1133,0.9283,0.1087,0.9152,0.0892,0.8543,0.087,0.8457,0.0046,0.4152],"minigun-frame-6":[0.0045,0.4087,0.0079,0.3804,0.0522,0.137,0.0544,0.1261,0.0624,0.0935,0.0635,0.0891,0.0658,0.0848,0.068,0.0826,0.0771,0.0804,0.3005,0.0304,0.4433,0.0304,0.9671,0.3109,0.9875,0.3304,0.9909,0.337,0.9921,0.3413,0.9977,0.3935,0.9977,0.4087,0.9966,0.4783,0.9921,0.5174,0.9898,0.5261,0.9887,0.5283,0.9671,0.5478,0.3333,0.9478,0.3141,0.9587,0.2925,0.9652,0.2778,0.9674,0.2608,0.9674,0.1383,0.9587,0.1349,0.9565,0.1247,0.9478,0.1179,0.9391,0.1111,0.9261,0.1066,0.913,0.0941,0.8739,0.0907,0.863,0.0873,0.85,0.0045,0.413],"minigun-frame-7":[0.0057,0.4087,0.0079,0.3891,0.0091,0.3804,0.0238,0.2978,0.0522,0.1413,0.0658,0.0891,0.0669,0.087,0.0714,0.0848,0.2959,0.0326,0.4218,0.0304,0.4422,0.0304,0.9649,0.3109,0.9705,0.3152,0.9864,0.3348,0.9875,0.337,0.9887,0.3413,0.9955,0.4043,0.9955,0.413,0.9943,0.4891,0.9887,0.5239,0.9875,0.5283,0.9853,0.5326,0.9728,0.5478,0.9637,0.5565,0.3333,0.95,0.3129,0.9587,0.3016,0.963,0.2948,0.9652,0.2789,0.9674,0.2551,0.9674,0.1746,0.9609,0.1508,0.9587,0.1383,0.9565,0.1281,0.95,0.1213,0.9435,0.1179,0.9391,0.1122,0.9283,0.11,0.9217,0.093,0.8696,0.0896,0.8587,0.0884,0.8543,0.0057,0.4152],"minigun-frame-8":[0.0056,0.4043,0.0078,0.3826,0.009,0.3739,0.0213,0.3022,0.0515,0.137,0.0582,0.1087,0.0638,0.087,0.0661,0.0826,0.0717,0.0804,0.0806,0.0783,0.2956,0.0304,0.4423,0.0304,0.963,0.3109,0.9664,0.313,0.9821,0.3304,0.9854,0.337,0.9933,0.387,0.9933,0.4696,0.9854,0.5196,0.9843,0.5239,0.9832,0.5261,0.9798,0.5304,0.9675,0.5435,0.9653,0.5457,0.9619,0.5478,0.3303,0.9478,0.3135,0.9565,0.2968,0.963,0.2755,0.9674,0.2587,0.9674,0.1456,0.9565,0.1355,0.9543,0.1254,0.9478,0.1209,0.9435,0.1176,0.9391,0.1131,0.9304,0.1097,0.9217,0.1075,0.9152,0.0896,0.8587,0.0885,0.8543,0.0056,0.4109]};
const feet=[[1,1,1,1,1,1,1,1,1,1,1,0.994,0.93,0.821,0.821,0.821,0.821,0.821,0.821,0.821],[1,1,1,1,1,1,1,1,1,1,1,0.981,0.91,0.752,0.752,0.752,0.752,0.752,0.752,0.732],[1,1,1,1,1,1,1,1,1,1,1,1,0.935,0.841,0.841,0.841,0.841,0.841,0.841,0.819],[1,1,1,1,1,1,1,1,1,1,1,0.971,0.893,0.783,0.783,0.783,0.783,0.783,0.777,0.715],[1,1,1,1,1,1,1,1,1,1,1,1,0.98,0.799,0.799,0.799,0.799,0.799,0.799,0.799],[1,1,1,1,1,1,1,1,1,1,1,1,0.913,0.889,0.889,0.889,0.889,0.889,0.889,0.855],[1,1,1,1,1,1,1,1,1,1,1,0.951,0.889,0.889,0.889,0.889,0.889,0.886,0.844,0.498],[1,1,1,1,1,1,1,1,1,1,1,1,0.967,0.886,0.886,0.886,0.886,0.886,0.886,0.85],[1,1,1,1,1,1,1,1,1,1,1,1,0.919,0.861,0.861,0.861,0.861,0.861,0.861,0.797],[1,1,1,1,1,1,1,1,1,1,1,1,0.923,0.851,0.851,0.851,0.851,0.851,0.851,0.81],[1,1,1,1,1,1,1,1,1,1,1,0.966,0.901,0.882,0.882,0.882,0.882,0.879,0.842,0.512],[1,1,1,1,1,1,1,1,1,1,1,1,0.92,0.824,0.824,0.824,0.824,0.824,0.824,0.809],[1,1,1,1,1,1,1,1,1,1,1,1,0.95,0.875,0.875,0.875,0.875,0.875,0.875,0.812]];

return {contours,feet};})();
const m16=(()=>{
const { contours, feet }=m17;
const { minerAtStage, MINERS }=m10;

function measure(width, height) {
  const box = (sel) => document.querySelector(sel).getBoundingClientRect();
  const hud = box('.health'),
    ammo = box('#ammo'),
    dock = box('#dock'),
    title = box('#title'),
    side = box('.side');
  const portrait = width < height * 0.7;
  const scale = parseFloat(getComputedStyle(document.documentElement).fontSize) / 10;
  const right = dock.top > height * 0.5 ? width : dock.left;
  const start = Math.max(
    title.bottom,
    document.querySelector('#preview')?.getBoundingClientRect().bottom || 0,
  );
  return { hud, ammo, portrait, scale, right, start, side, width, height };
}
function arrange(view, stage, ratio, time) {
  const { hud, ammo, portrait, scale: s, right, start, side, width: w, height: h } = view;
  const miner = minerAtStage(stage);
  const a = miner.frame[2] / miner.frame[3];
  const left = 10 * s;
  const top = Math.max(start + 10 * s, side.bottom + 8 * s);
  // Measure only the portion of the miner below the ammo shelf. Keep the
  // outstretched arm above it without forcing the entire sprite to shrink.
  const boundary = feet[MINERS.indexOf(miner)];
  let playerH = Math.max(
    1,
    Math.min(hud.top - top, h * 0.39, ((ammo.left - left) * 1.24) / a, (198 * s) / a, 285 * s),
  );
  const drop = hud.top - ammo.top + 4 * s;
  for (let n = 0; n < 9; n++) {
    const band = Math.max(0, Math.floor(20 * (1 - drop / playerH)));
    const safe = (ammo.left - left - 4 * s) / (a * boundary[band]);
    if (playerH <= safe + 0.01) break;
    playerH = Math.max(1, safe);
  }
  if (playerH < drop / 0.35) playerH = Math.min(playerH, (ammo.left - left - 4 * s) / a);
  const playerW = playerH * a;
  const hero = { x: left, y: hud.top - playerH - s, width: playerW, height: playerH };
  const ceiling = start + Math.max(14, 18 * s);
  const room = hud.top - ceiling;
  const ground = portrait ? ceiling + room * 0.54 : hud.top - Math.max(14, 50 * s);
  const maxH = portrait ? room * 0.49 : Math.min(hud.top * 0.7, ground - ceiling - 12 * s);
  const maxW = portrait ? w * 0.58 : Math.min(0.38 * (right - 16 * s), right * 0.45 - 35 * s);
  const height = Math.max(1, Math.min(maxH, maxW / ratio)),
    width = height * ratio;
  const cx = Math.min(right - Math.max(12, 34 * s) - width / 2, (right - 16 * s) * (portrait ? 0.74 : 0.79));
  const bob = Math.sin(time * 2.4 + stage) * Math.min(6 * s, h * 0.007);
  const y = ground - height + bob;
  if (portrait) {
    hero.height = Math.max(1, Math.min(hero.height, hud.top - ground - 18 * s));
    hero.width = hero.height * a;
    hero.y = hud.top - hero.height - s;
    hero.width = Math.min(hero.width, ammo.left - left - 4 * s);
    hero.height = hero.width / a;
    hero.y = hud.top - hero.height - s;
    hero.x = Math.max(left, (ammo.left - hero.width) * 0.5);
  }
  return { hero, cx, y, ground, width, height, bob, x: cx - width / 2 };
}

// Values are screen-space sprite dimensions at the design resolution and
// normalized effect origins within each texture (including transparent margins).
const specs = {
  nuke: ['nuke', 160, .5, .5],
  tap: ['diamond-sword', 91, 0.51, 0.04],
  pistol: ['pistol-frame-0', 153, 0.975, 0.238],
  rifle: ['rifle-frame-0', 407, 0.77734, 0.44688],
  shotgun: ['shotgun-frame-0', 268, 0.947, 0.32],
  awp: ['awp-frame-0', 300, 0.928, 0.423],
  grenade: ['grenade', 110, 0.52, 0.45],
  firework: ['firework', 210, .94, .45],
  bottles: ['bottles', 155, .94, .45],
  rpg: ['rpg', 310, .94, .45],
  portal: ['portal', 137, .94, .45],
  acid: ['acid', 210, .94, .45],
  airstrike: ['airstrike', 210, .94, .45],

  magnet: ['magnet', 250, .96, .44],
  tank: ['tank', 290, 0.991, 0.328],
  flamethrower: ['flamethrower', 231, 0.988, 0.463],
  minigun: ['minigun', 252, 0.993, 0.428],
  sawlauncher: ['sawlauncher', 202, 0.935, 0.54],
  tesla: ['tesla', 230, 0.991, 0.447],
  railgun: ['railgun', 273, 0.982, 0.464],
  sonic: ['sonic', 217, 0.983, 0.457],
  thunder: ['thunder', 161, 0.64, 0.27],
};
const rifleFrames = [
  [0.77734, 0.44688],
  [0.76302, 0.425],
  [0.77865, 0.44063],
];
function poseFor(renderer, id, aim) {
  const sys = renderer.weaponSystem;
  const kick = sys?.kick || 0;
  let [key, base, mx, my] = specs[id];
  const frame = kick > 0.65 ? 1 : kick > 0.3 ? 2 : 0;
  let variant =
    frame && key.endsWith('-frame-0')
      ? id + '-frame-' + frame
      : id === 'minigun' && sys?.held
        ? 'minigun-frame-' + (1 + (Math.floor(renderer.time * 19) % 8))
        : null;
  if (variant && renderer.assets.get(variant)) key = variant;
  if (id === 'rifle') [mx, my] = rifleFrames[+key.slice(-1)];
  const image = renderer.assets.get(key);
  if (!image) return null;
  const { ammo, scale: s, portrait, right, start } = renderer.view;
  const hero = renderer.minerRect,
    mob = renderer.baseMonsterRect || renderer.monsterRect;
  const pad = Math.max(3, 3 * s);
  const left = hero.x + hero.width + pad;
  const end = portrait ? right - pad : mob.x - Math.max(14, 28 * s);
  const maxHeight = ammo.top - (portrait ? mob.y + mob.height + 15 * s : start + 14 * s);
  const anchor = ammo.left + ammo.width / 2;
  const target = aim || renderer.center;
  const slope = Math.atan2(target.y - (ammo.top - base * s * 0.21), Math.max(1, target.x - anchor));
  const rotation =
    id === 'nuke'
      ? Math.PI
      : id === 'tank' || id === 'grenade'
      ? 0
      : id === 'tap'
        ? 0.48 + kick * 0.78
        : id === 'thunder'
          ? 0.28 * kick
          : Math.min(0.25, Math.max(-0.38, slope)) - 0.045 * kick;
  const cos = Math.cos(rotation),
    sin = Math.sin(rotation);
  const aspect = image.height / image.width;
  // Measure rotated opaque pixels. A transparent border cannot lift an item off the stand.
  let lo = Infinity,
    hi = -Infinity,
    top = Infinity,
    bottom = -Infinity;
  const hull = contours[key] || [0,0,1,0,1,1,0,1];
  for (let i = 0; i < hull.length; i += 2) {
    const u = hull[i],
      v = hull[i + 1] * aspect;
    const x = u * cos - v * sin,
      y = u * sin + v * cos;
    lo = Math.min(lo, x);
    hi = Math.max(hi, x);
    top = Math.min(top, y);
    bottom = Math.max(bottom, y);
  }
  const width = Math.max(1, Math.min(base * s, (end - left) / (hi - lo), maxHeight / (bottom - top)));
  const height = width * aspect;
  const desired = anchor - ((hi - lo) * width) / 2 + (id === 'tank' ? 82 * s : 0) - kick * (id==='tank'?18:4) * s;
  const x = Math.min(end - (hi - lo) * width, Math.max(left, desired));
  const y = ammo.top - Math.max(0.7, s) + (id === 'acid' ? 16 * s : 0);
  const ox = x - lo * width,
    oy = y - bottom * width + (id==='tank'?Math.sin(renderer.time*48)*.8*s:0);
  const point = (u, v) => ({
    x: ox + width * u * cos - height * v * sin,
    y: oy + width * u * sin + height * v * cos,
  });
  return {
    id,
    key,
    image,
    width,
    height,
    rotation,
    ox,
    oy,
    muzzle: point(mx, my),
    hand: point((mx + 0.15) * 0.5, 0.48),
    bounds: { left: x, right: x + (hi - lo) * width, top: y - (bottom - top) * width, bottom: y },
  };
}

return {measure,arrange,poseFor};})();
const m14=(()=>{
const {magnetFlightAngle,magnetFloorPose,magnetRecoveryBounce}=m11;
const { windup, renderThrow, hitBurst }=m15;
const { measure, arrange, poseFor }=m16;
const { BURST, FPS }=m1;
const { MonsterPhysics, makeSmokeTexture }=m13;
const { minerAtStage }=m10;
const { monsterAt }=m4;
const TAU = Math.PI * 2;
const SONIC_COLORS=['#ff546b','#ffaf47','#fff066','#58e6a7','#49caff','#747cff','#d16fff'];
const SONIC_NOTES=[
 ['00100','00100','00110','00101','00101','11101','01100'],
 ['00110','00101','00101','00101','01101','11100','01100'],
 ['00101','00111','00101','00101','11101','01101','00110']
];
function sonicPixelNote(c,x,y,sz,angle,variant,color,alpha){
 const pixels=SONIC_NOTES[variant%SONIC_NOTES.length];c.save();c.translate(x,y);c.rotate(angle);c.globalAlpha=alpha;c.fillStyle=color;
 for(let row=0;row<pixels.length;row++)for(let col=0;col<5;col++)if(pixels[row][col]==='1')c.fillRect((col-2)*sz,(row-3)*sz,sz,sz);
 c.restore();
}
class SceneRenderer {
  constructor(canvas, assets) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d', { alpha: false, desynchronized: true });
    if (!this.ctx) throw new Error('Canvas 2D unavailable');
    this.assets = assets;
    this.width = 1;
    this.height = 1;
    this.dpr = 1;
    this.time = 0;
    this.shake = 0;
    this.hurtFlash = 0;
    this.hurtTintCache = new WeakMap();
    this.specialFx = [];
    this.sonicWaves = [];
    this.sonicFx = [];
    this.physics = new MonsterPhysics();
    this.particles = [];
    this.floating = [];
    this.monsterRect = { x: 0, y: 0, width: 0, height: 0 };
    this.minerRect = { x: 0, y: 0, width: 0, height: 0 };
    this._stage = -1;
    this.resize();
  }
  resize() {
    const r = this.canvas.getBoundingClientRect();
    this.dockWidth = parseFloat(getComputedStyle(document.getElementById('hud')).right) || 0;
    this.bottom = r.height - document.querySelector('.bottom').getBoundingClientRect().top;
    this.width = Math.max(1, r.width);
    this.height = Math.max(1, r.height);
    this.view = measure(this.width, this.height);

    this.dpr = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(3500000 / (this.width * this.height)));
    const w = Math.max(1, Math.round(this.width * this.dpr)),
      h = Math.max(1, Math.round(this.height * this.dpr));
    if (this.canvas.width !== w || this.canvas.height !== h) {
      this.canvas.width = w;
      this.canvas.height = h;
    }
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
  }
  get center() {
    return {
      x: this.monsterRect.x + this.monsterRect.width * 0.5,
      y: this.monsterRect.y + this.monsterRect.height * 0.5,
    };
  }
  magnetAnchorAt(p) {
    const b=this.monsterRect, pose=this.collisionPose;
    if (!p || !b || ![p.x,p.y,b.x,b.y,b.width,b.height].every(Number.isFinite) || b.width<=0 || b.height<=0 || !this.opaqueAt(p.x,p.y)) return null;
    const {safeX,safeY,tilt,prep}=pose || {safeX:b.x+b.width/2,safeY:b.y+b.height/2,tilt:0,prep:0};
    const dx=p.x-safeX,dy=p.y-safeY;
    const u=(dx*Math.cos(tilt)+dy*Math.sin(tilt)-b.width*prep*.035)/(b.width*(1-.024*prep))+.5;
    const v=(-dx*Math.sin(tilt)+dy*Math.cos(tilt)-b.height*prep*.027)/(b.height*(1-.06*prep))+.5;
    return [u,v].every(Number.isFinite)?{u:Math.max(0,Math.min(1,u)),v:Math.max(0,Math.min(1,v))}:null;
  }
  magnetAnchorWorld(anchor) {
    if (!anchor || ![anchor.u,anchor.v].every(Number.isFinite)) return null;
    const b=this.monsterRect;
    if(!b || ![b.x,b.y,b.width,b.height].every(Number.isFinite)) return null;
    const {safeX,safeY,tilt,prep}=this.collisionPose || {safeX:b.x+b.width/2,safeY:b.y+b.height/2,tilt:0,prep:0};
    const dx=b.width*((anchor.u-.5)*(1-.024*prep)+prep*.035);
    const dy=b.height*((anchor.v-.5)*(1-.06*prep)+prep*.027);
    const x=safeX+dx*Math.cos(tilt)-dy*Math.sin(tilt),y=safeY+dx*Math.sin(tilt)+dy*Math.cos(tilt);
    return [x,y].every(Number.isFinite)?{x,y}:null;
  }
  opaqueAt(x, y) {
    const b = this.monsterRect, im = this.collisionImage;
    if(this.collisionPose) {
      const {safeX,safeY,tilt,prep}=this.collisionPose, dx=x-safeX,dy=y-safeY;
      x=b.x+b.width/2+(dx*Math.cos(tilt)+dy*Math.sin(tilt)-b.width*prep*.035)/(1-.024*prep);
      y=b.y+b.height/2+(-dx*Math.sin(tilt)+dy*Math.cos(tilt)-b.height*prep*.027)/(1-.06*prep);
    }
    if (x < b.x || y < b.y || x >= b.x+b.width || y >= b.y+b.height) return false;
    if (!im) return true;
    this.collisionMasks ??= new WeakMap();
    let mask = this.collisionMasks.get(im);
    if (!mask) {
      const c = document.createElement('canvas'); c.width = 128; c.height = 128;
      const ctx = c.getContext('2d', {willReadFrequently:true});
      ctx.drawImage(im,0,0,128,128); mask = ctx.getImageData(0,0,128,128).data;
      this.collisionMasks.set(im,mask);
    }
    return mask[(Math.floor((y-b.y)/b.height*128)*128+Math.floor((x-b.x)/b.width*128))*4+3] > 80;
  }
  isMonsterHit(clientX, clientY) {
    const r = this.monsterRect,
      rect = this.canvas.getBoundingClientRect();
    const x = clientX - rect.left,
      y = clientY - rect.top;
    return x >= r.x && x <= r.x + r.width && y >= r.y && y <= r.y + r.height;
  }
  impact(damage, killed, x = null, y = null, extra = {}) {
    const center = this.center;
    x ??= center.x;
    y ??= center.y;
    const m = monsterAt(this._stage < 0 ? 0 : this._stage),
      image = this.assets.get(m.sprite);
    if (killed) this.burstStart = this.time;
    this.physics.hit({
      x,
      y,
      rect: this.monsterRect,
      image,
      killed,
      blast: extra.blast ? damage : 0,
      glass: extra.glass,
      radius: extra.radius || 0,
      force: extra.blast ? 2.1 : 0.9,
    });
    this.shake = Math.min(1, this.shake + (killed ? 0.58 : 0.075));
    this.hurtFlash = Math.max(this.hurtFlash, killed ? 0.21 : 0.12);
    if (this.floating.length >= 17) this.floating.shift();
    const prev = this.floating.at(-1);
    if (prev && prev.life > 0.7 && prev.weak === extra.weak && !killed) {
      prev.n += damage;
      prev.text = '−' + formatShort(prev.n);
      return;
    }
    this.floating.push({
      weak: extra.weak,
      n: damage,
      x: this.monsterRect.x - 12 + Math.random() * 24,
      y: Math.max(this.height * 0.25, y - 18),
      life: 0.82,
      text: `−${formatShort(damage)}`,
      killed,
    });
  }
  fireSonicFx(m, aim, power, count, targetMark) {
    const angle=Math.atan2(aim.y-m.y,aim.x-m.x),half=.43,q=1;
    const rand=(a,b)=>a+Math.random()*(b-a);
    // Store effects in Smash's reference coordinates, then scale for Miners.
    const scale=Math.max(.01,this.view.scale);
    m={x:m.x/scale,y:m.y/scale};
    this.sonicWaves.push({x:m.x,y:m.y,a:angle,life:1.72,max:1.72,front:0,power:power*.8,count,hits:0,targetMark});
  for(let i=0;i<36;i++){const a=angle+rand(-half,half),sp=rand(140,560)*q;this.sonicFx.push({kind:'spark',x:m.x,y:m.y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,life:rand(.14,.5),max:.5,r:rand(1.5,4.5),color:SONIC_COLORS[i%7]})}
  for(let i=0;i<22;i++){const a=angle+rand(-.35,.35),sp=rand(170,430)*(.65+q*.35),life=rand(1.85,2.55);this.sonicFx.push({kind:'note',x:m.x,y:m.y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,life,max:life,r:rand(2.6,4.4),rot:rand(-.5,.5),spin:rand(-.8,.8),glyph:i%3,color:SONIC_COLORS[i%7],power:power*.2/22,count,hit:false})}
    this.sonicFx=this.sonicFx.slice(-170);
  }
  updateSonicFx(dt) {
    const sys=this.weaponSystem, scale=Math.max(.01,this.view.scale);
    // Each visible arc has its own swept collision and one hit per shot.
    for(const w of this.sonicWaves){
      const prev=w.front;
      w.life=Math.max(0,w.life-dt);w.front=1180*(1-w.life/w.max);
      if(!sys || sys.locked) continue;
      for(let i=0;i<7 && !sys.locked;i++){
        if(w.hits & (1<<i)) continue;
        const end=w.front-i*24;
        if(end<12) continue;
        const start=Math.max(12,prev-i*24);
        const steps=Math.max(1,Math.ceil((end-start)/6));
        let contact=null;
        const aimed=i===0 && sys.resolveMark(w.targetMark);
        if(aimed) {
          const distance=Math.hypot(aimed.x/scale-w.x,aimed.y/scale-w.y);
          if(end>=distance) contact={x:aimed.x,y:aimed.y,targetMark:aimed.mark};
        }
        for(let j=0;!aimed && j<=steps && !contact;j++){
          const radius=start+(end-start)*j/steps;
          const samples=Math.max(8,Math.ceil(radius*.86/8));
          for(let k=0;k<=samples;k++){
            const a=w.a-.43+.86*k/samples;
            const x=(w.x+Math.cos(a)*radius)*scale,y=(w.y+Math.sin(a)*radius)*scale;
            if(this.opaqueAt(x,y)){contact={x,y};break;}
          }
        }
        if(contact){
          w.hits |= 1<<i;
          sys.land({id:'sonic',power:w.power*(7-i)/28,count:w.count,collided:true,...contact});
        }
      }
    }
    this.sonicWaves=this.sonicWaves.filter(w=>w.life>0);
    for(const f of this.sonicFx){
      const step=Math.min(dt,Math.max(0,f.life)), px=f.x,py=f.y;
      f.life-=dt;f.x+=f.vx*step;f.y+=f.vy*step;
      f.vx*=Math.exp(-step*(f.kind==='note'?.65:2));f.vy*=Math.exp(-step*(f.kind==='note'?.65:2));
      if(f.kind!=='note') continue;
      f.rot+=f.spin*step;
      if(!sys || sys.locked || f.hit || step<=0) continue;
      const samples=Math.max(1,Math.ceil(Math.hypot(f.x-px,f.y-py)*scale/3));
      for(let j=0;j<=samples;j++){
        const x=(px+(f.x-px)*j/samples)*scale,y=(py+(f.y-py)*j/samples)*scale;
        if(!this.opaqueAt(x,y)) continue;
        f.hit=true;
        sys.land({id:'sonic',power:f.power,count:f.count,collided:true,x,y});
        break;
      }
    }
  this.sonicFx=this.sonicFx.filter(f=>f.life>0).slice(-170)
  }
  drawSonicFx(c) {
    const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
    c.save();c.scale(this.view.scale,this.view.scale);
  for(const w of this.sonicWaves){const t=1-w.life/w.max,fade=clamp(w.life/.42,0,1),len=w.front;c.save();c.translate(w.x,w.y);c.rotate(w.a);c.globalCompositeOperation='screen';c.lineCap='round';
   for(let i=0;i<7;i++){const rr=len-i*24;if(rr<12)continue;c.globalAlpha=fade*(.64-i*.055);c.strokeStyle=SONIC_COLORS[i];c.lineWidth=12-i*.7;c.beginPath();c.arc(0,0,rr,-.43,.43);c.stroke()}
   c.globalAlpha=fade*.52;c.strokeStyle='#fff5bd';c.lineWidth=3;c.beginPath();c.arc(0,0,Math.max(1,len-4),-.40,.40);c.stroke();c.restore()}
  for(const f of this.sonicFx){const k=clamp(f.life/f.max,0,1),alpha=f.kind==='note'?clamp(k*3.2,0,1)*.95:k;
   if(f.kind==='note')sonicPixelNote(c,f.x,f.y,f.r,f.rot,f.glyph,f.color,alpha);
   else{c.save();c.globalCompositeOperation='screen';c.globalAlpha=alpha*.8;c.fillStyle=f.color;c.beginPath();c.arc(f.x,f.y,f.r,0,TAU);c.fill();c.restore()}}

    c.restore();
  }
  specialImpact(id, x, y, bullet = null) {
    if (id === 'thunder') {
      const scale = Math.max(.1, this.view.scale), box = this.monsterRect;
      // Sample actual opaque pixels in world coordinates, including the current pose.
      const pose = this.collisionPose;
      const cx = pose?.safeX ?? box.x + box.width/2;
      const cy = pose?.safeY ?? box.y + box.height/2;
      const reach = Math.hypot(box.width, box.height)*.6;
      const step = Math.max(2, reach/48), candidates = [];
      for (let py=cy-reach; py<=cy+reach; py+=step)
        for (let px=cx-reach; px<=cx+reach; px+=step)
          if (this.opaqueAt(px,py)) candidates.push({x:px,y:py});
      if (this.opaqueAt(x,y)) candidates.push({x,y});
      if (!candidates.length) return;
      const used = [];
      for (const side of [0,-1,1]) {
        const tx=x+side*135*scale+(Math.random()-.5)*100*scale;
        const ty=y+(side?25*scale:0)+(Math.random()-.5)*110*scale;
        let best=null, score=Infinity;
        for (const p of candidates) {
          const distance=Math.hypot(p.x-tx,p.y-ty);
          const crowd=used.reduce((sum,q)=>sum+Math.max(0,40*scale-Math.hypot(p.x-q.x,p.y-q.y))*4,0);
          const rank=distance+crowd+(used.includes(p)?1e6:0);
          if(rank<score){best=p;score=rank;}
        }
        used.push(best);
        const endX=best.x, endY=best.y;
        const startX=endX+(side*170+(Math.random()-.5)*130)*scale;
        const startY=15*scale;
        const segments=9+Math.floor(Math.random()*7);
        const points=Array.from({length:segments+1},(_,i)=>{
          const t=i/segments;
          if(i===segments) return [endX,endY];
          const bend=i===0?0:(Math.random()-.5)*80*scale;
          return [startX+(endX-startX)*t+bend,startY+(endY-startY)*t];
        });
        this.specialFx.push({id:'thunderBolt',x:endX,y:endY,points,life:.24,max:.24,scale,vx:0,vy:0});
      }
      this.specialFx=this.specialFx.slice(-150);
      return;
    }
    if (!['firework','acid','portal','bottles'].includes(id)) return; // Mob-colored debris is emitted by physics.hit.
    if (id === 'acid') { this.physics.smokeCloud(x,y,this.view.scale); return; }
    if (id === 'bottles') {
      const color = ({'bottles-projectile-amber':'#ffab3e','bottles-projectile-green':'#75dc60','bottles-projectile-purple':'#bd5cff'})[bullet?.texture] || '#53b4ff';
      const scale = this.view.scale;
      for(let i=0;i<26;i++){
        const a=Math.random()*TAU, speed=(90+Math.random()*490)*scale, life=.65+Math.random()*.7;
        this.specialFx.push({id,x,y,px:x,py:y,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed-70*scale,life,max:life,color,r:(3+Math.random()*8)*scale,rot:Math.random()*TAU,spin:(Math.random()-.5)*36});
      }
      this.specialFx=this.specialFx.slice(-150);
      return;
    }
    if (id === 'firework') {
      const scale = Math.max(.1, this.view.scale), colors = ['#ffbb31','#fa66d5','#43eefa','#7dff6f'];
      const cues = [.89,.955,1.085,1.16,1.225,1.31,1.38,1.475,1.57,1.65,1.71,1.815];
      const offset = Math.floor(Math.random()*34);
      for (let i=0;i<34;i++) {
        const a=i*TAU/34+(Math.random()-.5)*.24, speed=(100+Math.random()*180)*scale;
        this.specialFx.push({id,x,y,px:x,py:y,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed-35*scale,life:2.3,max:2.3,scale,clock:bullet,cueAge:0,crackleAt:cues[((i-offset+34)%34*13)%34],color:colors[i%4],r:(2+Math.random()*3)*scale});
      }
      this.specialFx=this.specialFx.slice(-150);
      return;
    }
    const particles =
      id === 'firework'
        ? 34
        : id === 'tesla'
          ? 9
          : id === 'thunder'
            ? 16
            : id === 'railgun'
              ? 13
              : id === 'sonic'
                ? 5
                : id === 'sawlauncher'
                  ? 10
                  : 8;
    const colors =
      ['firework','sonic'].includes(id)
        ? ['#ffbb31', '#fa66d5', '#43eefa', '#7dff6f']
        : id === 'cryo' || id === 'tesla' || id === 'railgun'
          ? ['#b8efff', '#3be9ff', '#ffffff']
          : id === 'thunder'
            ? ['#fff1a1', '#99d6ff']
            : id === 'sonic'
              ? ['#ae8dff', '#fc9dff']
              : id==='acid'?['#55bd27','#a4ed45']:id==='portal'?['#b755ff','#5824af']:['#eeeeee', '#bcbcc1'];
    for (let i = 0; i < particles; i++) {
      const angle = (Math.PI * 2 * i) / particles + (Math.random() - 0.5) * 0.5,
        speed = 40 + Math.random() * 135;
      this.specialFx.push({
        id,
        x,
        y,
        px: x,
        py: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0.25 + Math.random() * 0.5,
        max: 0.75,
        color: colors[i % colors.length],
        r: 2 + Math.random() * 3,
      });
    }
    if (this.specialFx.length > 150) this.specialFx.splice(0, this.specialFx.length - 150);
  }
  explosion(x, y, radius) {
    this.physics.visualExplosion(x, y, radius);
    this.shake = Math.min(1, this.shake + 0.12);
  }
  minerHit(hurt) {
    this.hurt = 0.74;
    this.lastHurt = hurt;
  }
  // Smash v149 Nuke.explode/update/draw, in original 900-unit arena coordinates.
  nukeExplosion(x, ground) {
    const y=ground-18, rings=[], fx=[], rand=(a,b)=>a+Math.random()*(b-a);
    for(let j=0;j<3;j++) rings.push({r:30,max:570+j*190,life:.9+j*.18,maxLife:.9+j*.18});
    const count=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent||'')?44:72;
    for(let i=0;i<count;i++){const a=rand(0,TAU),sp=rand(100,880),kind=i<count*.32?'spark':i<count*.55?'fire':'smoke';
      fx.push({x:0,y:0,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-rand(0,260),life:kind==='smoke'?rand(2.2,5.4):rand(.5,1.6),max:kind==='smoke'?5.4:1.6,r:kind==='smoke'?rand(18,58):rand(2,11),kind});}
    this.nukeFx={x,y,ground,rings,fx,flash:1,after:1};
    this.shake=1;
  }
  drawNukeFx(c,w,h) {
    const n=this.nukeFx;if(!n)return;
    const scale=(this.floor||h*.78)/n.ground;
    c.save();c.translate(n.x*w,n.y*scale);c.scale(scale,scale);
    for(const r of n.rings){const k=Math.max(0,Math.min(1,r.life/r.maxLife));c.save();c.globalCompositeOperation='screen';c.globalAlpha=.65*k;c.strokeStyle='#fff2c8';c.lineWidth=20*k+4;c.beginPath();c.arc(0,0,r.r,0,TAU);c.stroke();c.restore();}
    for(const f of n.fx){const k=Math.max(0,Math.min(1,f.life/f.max));c.save();if(f.kind==='smoke'){c.globalAlpha=.16*Math.min(1,k*4);const tex=this.nukeSmokeTex ||= makeSmokeTexture(180,false);c.drawImage(tex,f.x-f.r*1.7,f.y-f.r*1.7,f.r*3.4,f.r*3.4);}else{c.globalCompositeOperation='lighter';c.globalAlpha=k;c.fillStyle=f.kind==='fire'?'#ff6e18':'#ffe08a';c.beginPath();c.arc(f.x,f.y,f.r,0,TAU);c.fill();}c.restore();}c.restore();
    c.save();c.globalCompositeOperation='screen';if(n.after>.006){c.fillStyle='#fff8e8';c.globalAlpha=Math.min(.58,n.after*.34);c.fillRect(0,0,w,h);}if(n.flash>.003){c.fillStyle='#fff';c.globalAlpha=Math.min(1,n.flash*1.2);c.fillRect(0,0,w,h);}c.restore();
  }
  update(dt) {
    this.updateSonicFx(dt);
    const n=this.nukeFx;
    if(n){n.flash*=Math.exp(-dt*15);n.after*=Math.exp(-dt*.54);for(const r of n.rings){r.life-=dt;r.r+=(r.max-r.r)*(1-Math.exp(-dt*6));}n.rings=n.rings.filter(r=>r.life>0);for(const f of n.fx){f.life-=dt;f.x+=f.vx*dt;f.y+=f.vy*dt;if(f.kind==='smoke'){f.vy-=22*dt;f.vx*=Math.exp(-dt*.45);f.r+=16*dt;}else{f.vy+=360*dt;f.vx*=Math.exp(-dt*.8);}}n.fx=n.fx.filter(f=>f.life>0);if(!n.fx.length&&!n.rings.length&&n.after<=.006&&n.flash<=.003)this.nukeFx=null;}
    const crackleSparks = [];
    let sparkBudget = 150;
    for (const p of this.specialFx) {
      p.life -= dt;
      if (p.id === 'thunderBolt') continue;
      p.px = p.x;
      p.py = p.y;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.id === 'firework') {
        const drag=Math.exp(-2.4*dt);
        p.vx*=drag; p.vy=p.vy*drag+85*p.scale*dt;
        // Audio clock is independent of the fixed simulation step and frame catch-up.
        const clock=p.clock;
        if (p.crackleAt !== undefined) {
          if (clock?.ctx?.state === 'running' && !clock.node.ending) {
            p.cueAge=Math.max(p.cueAge,clock.ctx.currentTime-clock.start);
          } else p.cueAge+=dt;
          // Keep delayed-audio parent particles alive until their cue.
          if (p.max-p.life < 3 && (p.cueWait = (p.cueWait || 0) + dt) < 3) p.life=Math.max(p.life,.49);
        }
        if (p.crackleAt !== undefined && p.cueAge >= p.crackleAt) {
          p.crackleAt=undefined;
          p.life=0;
          const colors=['#ffbb31','#fa66d5','#43eefa','#7dff6f'];
          const angle=Math.random()*TAU;
          for(let j=0;j<7 && sparkBudget>0;j++,sparkBudget--) {
            const a=angle+j*TAU/7, speed=(35+Math.random()*65)*p.scale;
            const life=.22+Math.random()*.23;
            crackleSparks.push({id:'firework',x:p.x,y:p.y,px:p.x,py:p.y,
              vx:Math.cos(a)*speed+p.vx*.25,vy:Math.sin(a)*speed+p.vy*.25,
              life,max:life,scale:p.scale,color:colors[j%4],r:(1+Math.random()*1.5)*p.scale,crackle:true});
          }
        }
      } else p.vy += (p.id === 'bottles' ? 800*this.view.scale : 150) * dt;
      if(p.id === 'bottles') p.rot += p.spin*dt;
    }
    { const items = this.specialFx; let n = 0; for (const p of items) if (p.life > 0) items[n++] = p; items.length = n; }
    // Do not evict other effects or pending parent particles to spawn secondary sparks.
    for (const spark of crackleSparks) {
      if (this.specialFx.length >= 150) break;
      this.specialFx.push(spark);
    }
    this.hurt = Math.max(0, (this.hurt || 0) - dt);
    this.time += dt;
    this.physics.update(dt, this.width, this.height, this.floor || this.height * 0.78);
    this.shake = Math.max(0, this.shake - dt * 3.8);
    this.hurtFlash = Math.max(0, this.hurtFlash - dt * 3.2);
    for (const f of this.floating) {
      f.life -= dt;
      f.y -= dt * 80;
    }
    { const items = this.floating; let n = 0; for (const f of items) if (f.life > 0) items[n++] = f; items.length = n; }
  }
  render(state) {
    const c = this.ctx,
      w = this.width,
      h = this.height;
    c.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    c.clearRect(0, 0, w, h);
    if (this._stage !== state.stage) {
      this._stage = state.stage;
      this.hurt = 0;
      this.burstStart = null;
      this.physics.clear();
      this.floating = [];
      this.specialFx = [];
      this.sonicWaves = [];
      this.sonicFx = [];
    }
    const monster = monsterAt(state.stage),
      bg = this.assets.get(monster.background);
    if (bg) {
      // Cover the viewport without stretching; crop in source coordinates.
      const ratio = Math.max(w / bg.width, h / bg.height);
      const sw = Math.min(bg.width, w / ratio), sh = Math.min(bg.height, h / ratio);
      c.save();
      c.imageSmoothingEnabled = true;
      c.imageSmoothingQuality = 'high';
      c.drawImage(bg, (bg.width - sw) / 2, (bg.height - sh) / 2, sw, sh, 0, 0, w, h);
      c.restore();
    } else {
      const grad = c.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#99743c');
      grad.addColorStop(0.6, '#6c4c21');
      grad.addColorStop(1, '#1f160d');
      c.fillStyle = grad;
      c.fillRect(0, 0, w, h);
    }
    const tint = c.createLinearGradient(0, 0, 0, h);
    tint.addColorStop(0, 'rgba(35,17,7,.15)');
    tint.addColorStop(0.3, 'rgba(23,12,4,.08)');
    tint.addColorStop(1, 'rgba(10,7,4,.42)');
    c.fillStyle = tint;
    c.fillRect(0, 0, w, h);
    const image =
      monster.animated && Math.floor(this.time * 2.1) % 2
        ? (this.assets.get(`${monster.sprite}-alt`) ?? this.assets.get(monster.sprite))
        : this.assets.get(monster.sprite);
    const naturalRatio = image ? image.width / image.height : 0.75;
    let { hero, cx, y, ground, width, height, bob, x } = arrange(
      this.view,
      state.stage,
      naturalRatio,
      this.time,
    );
    this.minerRect = hero;
    const { portrait, scale } = this.view;
    this.baseMonsterRect={x,y,width,height};
    const rawMag=this.weaponSystem?.magnet;
    const mag=rawMag && [rawMag.elapsed,rawMag.amount,rawMag.angle].every(Number.isFinite) && (rawMag.phase==='pull' || Number.isFinite(rawMag.from)) ? rawMag : null;
    if(mag && state.equipped==='magnet') {
      const baseX=x,baseY=y;
      const o=this.muzzlePoint('magnet',this.weaponSystem.aim || {x:cx,y:y+height/2});
      const tx=portrait?Math.max(3,Math.min(this.view.right-width-4,o.x-width/2)):Math.max(3,Math.min(baseX,o.x+12));
      const ty=portrait?Math.min(this.view.hud.top-height-5,o.y-height-12):baseY;
      const wall=this.view.right-width-4;
      const ease=t=>t*t*(3-2*t);
      if(mag.phase==='pull'){const t=ease(mag.amount);x=baseX+(tx-baseX)*t;y=baseY+(ty-baseY)*t;}
      else if(mag.phase==='throw'){const t=Math.min(1,mag.elapsed/.28);x=baseX+(tx-baseX)*ease(mag.from);y=baseY+(ty-baseY)*ease(mag.from);x+=(wall-x)*t*t;y+=(baseY-y)*t;}
      else {const t=ease(Math.min(1,mag.elapsed/.45));x=wall+(baseX-wall)*t;y=baseY-magnetRecoveryBounce(mag.elapsed,height,mag.from);}
      if(![x,y].every(Number.isFinite)){x=baseX;y=baseY;}
      cx=x+width/2;
    }
    // A single sprite rig: use the strongest nearby field, not additive teleportation.
    let portalTilt=0;
    if (!mag && state.hp>0) {
      const fields=this.weaponSystem?.portalFields || [];
      const baseX=x+width/2, baseY=y+height/2;
      let best=0;
      for(const f of fields) {
        const d=Math.hypot(f.x-baseX,f.y-baseY);
        const reach=720*f.scale;
        if(d>=reach) continue;
        const t=Math.max(0,Math.min(1,(f.age-.28)/5.65));
        const back=Math.max(0,Math.min(1,(6.38-f.age)/.45));
        const strength=(t*t*(3-2*t))*back*(1-.45*d/reach);
        if(strength<=best) continue;
        best=strength;
        x=baseX-width/2+(f.x-baseX)*strength;
        y=baseY-height/2+(f.y-baseY)*strength;
        portalTilt=Math.sin(t*Math.PI*3)*.65*strength;
      }
      cx=x+width/2;
    }
    this.monsterRect = { x, y, width, height };
    this.collisionImage = image;
    this.collisionPose = null;
    this.floor = ground + 10;
    for (const shell of this.weaponSystem?.casing || []) {
      const im = this.assets.get(`${shell.id}-casing`);

      c.save();

      c.translate(shell.x, shell.y);
      c.rotate(shell.rot);
      if (im) {
        const iw = shell.size,
          ih = iw * (im.height / im.width);
        c.drawImage(im, -iw / 2, -ih / 2, iw, ih);
      } else {
        c.fillStyle = '#e9b76c';
        c.fillRect(-6, -3, 12, 6);
      }
      c.restore();
    }

    this.#drawMiner(c, state);
    hitBurst(this, c);
    c.save();
    c.fillStyle = 'rgba(0,0,0,.32)';
    c.beginPath();
    c.ellipse(cx, ground + 10, Math.max(24, width * 0.42), Math.min(18, height * 0.05), 0, 0, TAU);
    c.fill();
    c.restore();
    if (state.hp > 0) {
      c.save();
      const magnetTilt=mag && state.equipped==='magnet' ? (mag.phase==='throw'?magnetFlightAngle(mag,mag.elapsed):(mag.angle||0)*(mag.phase==='return'?Math.max(0,1-mag.elapsed/.45):1)) : 0;
      const tilt = portalTilt + magnetTilt + (this.physics.rot + this.shake * 0.03 * Math.sin(this.time * 37)) * Math.min(1, scale);
      const halfW = (Math.abs(width * Math.cos(tilt)) + height * Math.abs(Math.sin(tilt))) / 2;
      const halfH = (Math.abs(height * Math.cos(tilt)) + width * Math.abs(Math.sin(tilt))) / 2;
      const right = this.view.right - halfW - 4;
      const lower = (portrait ? ground + 12 * scale : this.view.hud.top - 5) - halfH;
      const safeX = Math.min(
        right,
        Math.max(halfW + 3, cx + (this.shake * 4 + this.physics.offsetX) * scale),
      );
      const prep = windup(this.weaponSystem);
      const safeY = mag && state.equipped==='magnet' ? magnetFloorPose(width,height,tilt,prep,Math.min(this.floor,this.view.hud.top-5),this.view.start+3,y+height/2+this.physics.offsetY*scale) : Math.max(
        this.view.start + halfH + 3,
        Math.min(lower, y + height / 2 + this.physics.offsetY * scale),
      );
      this.liveBounds = {
        left: safeX - halfW,
        top: safeY - halfH,
        right: safeX + halfW,
        bottom: safeY + halfH,
      };
      c.translate(safeX, safeY);
      c.rotate(tilt);
      this.collisionPose = {safeX,safeY,tilt,prep};
      c.translate(width * prep * 0.035, height * prep * 0.027);
      c.scale(1 - 0.024 * prep, 1 - 0.06 * prep);
      if (image) {
        c.drawImage(image, -width * 0.5, -height * 0.5, width, height);
        const frost = this.weaponSystem;
        if (frost && (frost.frost || frost.freeze)) {
          c.save();
          c.globalAlpha = 0.08 * frost.frost + (0.45 * frost.freeze) / 0.48;
          c.drawImage(this.#tintedSprite(image, true), -width / 2, -height / 2, width, height);
          c.restore();
        }
        if (this.hurtFlash > 0) {
          // Red overlay is pre-masked by the monster's alpha on an ISOLATED canvas.
          // Never source-atop on the main canvas: its already-painted background would turn red.
          const tint = this.#tintedSprite(image);
          c.save();
          c.globalAlpha = Math.min(0.67, this.hurtFlash * 2.4);
          c.drawImage(tint, -width * 0.5, -height * 0.5, width, height);
          c.restore();
        }
      } else this.#fallback(c, width, height);
      c.restore();
    }
    if (this.weaponSystem?.incoming && state.hp > 0) {
      const item = this.assets.get(monster.attack);
      if (item) renderThrow(this, c, monster, item);
    }
    this.physics.draw(c);
    // Keep April's 13-frame timing. Align the rising plume with the fallen mob.
    if (this.burstStart != null) {
      const f = BURST[Math.floor((this.time - this.burstStart) * FPS)];
      const atlas = this.assets.get('april-pop');
      if (f && atlas) {
        const size = Math.min(Math.max(height * 1.18, width * 1.05), w * (portrait ? 0.57 : 0.44), h * 0.66);
        c.save();
        c.imageSmoothingEnabled = false;
        c.drawImage(atlas, ...f, Math.round(cx - size * 0.5), Math.round(ground - size * 0.96), size, size);
        c.restore();
      }
    }
    const sys = this.weaponSystem;
    if (sys && sys.active && sys.incoming && state.hp > 0) {
      for (const {x:rx,y:ry,r,mark,unit:fitUnit} of sys.rings) {
      const danger = sys.incoming;
      c.save();
      c.translate(rx, ry);
      const unit = fitUnit ?? Math.max(0.65, Math.min(1.6, r / 27));
      if (danger) {
        const beat = (1 - Math.cos(sys.flightProgress * 8 * Math.PI)) * 0.5;
        const radius = r + unit * (1 + beat);
        for (let i = 0; i < 4; i++) {
          for (const [color, line] of [
            ['#321609', 10 + beat * 2],
            ['#fff6d8', 8 + beat * 2],
            ['#984011', 5.5 + beat * 2],
          ]) {
            c.lineWidth = line * unit;
            c.strokeStyle = color;
            c.beginPath();
            c.arc(0, 0, radius, 0.17, Math.PI / 2 - 0.17);
            c.stroke();
          }
          // One shared phase for all four markers. The inner stop never enters the hit zone.
          c.save();
          c.translate(0, -r - unit * (6 + 10 * beat));
          c.scale(unit, unit);
          c.beginPath();
          c.moveTo(-6, -9);
          c.lineTo(6, -9);
          c.lineTo(6, -5);
          c.lineTo(0, 1);
          c.lineTo(-6, -5);
          c.closePath();
          c.lineJoin = 'round';
          c.lineWidth = 4;
          c.strokeStyle = '#321609';
          c.stroke();
          c.lineWidth = 2;
          c.strokeStyle = '#fff6d8';
          c.stroke();
          c.fillStyle = '#984011';
          c.fill();
          c.restore();
          c.rotate(Math.PI / 2);
        }
        c.fillStyle = '#fff6d8';
        c.fillRect(-4 * unit, -4 * unit, 8 * unit, 8 * unit);
        c.fillStyle = '#984011';
        c.fillRect(-3 * unit, -3 * unit, 6 * unit, 6 * unit);
      }
      if(mark.total>1) {
        c.save();
        c.font=`900 ${Math.round(30*unit)}px Rubik,Arial`;
        c.textAlign='center'; c.textBaseline='middle';
        const y=r+43*unit;
        c.lineJoin='round'; c.lineWidth=6*unit; c.strokeStyle='#321609';
        c.fillStyle='#fff6d8';
        c.strokeText(String(mark.left),0,y); c.fillText(String(mark.left),0,y);
        c.restore();
      }
      c.restore();
      }
    }
    c.save();
    // Portal rendering must use a clamp in the renderer scope.
    const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
    for (const f of this.weaponSystem?.portalFields || []) {
      const k=clamp(f.age/.28,0,1)*clamp((6.15-f.age)/.85,0,1), rad=(37+250*k)*f.scale;
      if(k<=0 || !Number.isFinite(rad) || rad<=0) continue;
      c.save(); c.translate(f.x,f.y); c.globalAlpha=k; c.globalCompositeOperation='source-over';
      const glow=c.createRadialGradient(0,0,0,0,0,rad);
      glow.addColorStop(0,'rgba(3,0,10,.98)');
      glow.addColorStop(.20,'rgba(18,4,34,.92)');
      glow.addColorStop(.38,'rgba(100,30,180,.52)');
      glow.addColorStop(.55,'rgba(72,23,116,.22)');
      glow.addColorStop(1,'rgba(90,38,140,0)');
      c.fillStyle=glow; c.beginPath(); c.arc(0,0,rad,0,TAU); c.fill();
      c.globalCompositeOperation='screen';
      for(let j=0;j<2;j++) {
        c.strokeStyle=j?'rgba(224,175,255,.75)':'rgba(181,92,255,.65)';
        c.lineWidth=Math.max(1,(2.5+j)*f.scale);
        c.beginPath(); c.ellipse(0,0,rad*(j?.43:.58),rad*(j?.12:.20),f.age*(j?.55:-.32)+j,0,TAU); c.stroke();
      }
      // Deterministic particle phases avoid flicker and per-frame allocations.
      c.fillStyle='#c17bff';
      for(let j=0;j<60;j++) {
        const phase=(j*.61803398875+f.age*(.20+(j%5)*.035))%1;
        const r=rad*(.14+.82*(1-phase));
        const a=j*2.39996323+f.age*(1.1+(j%7)*.23)+phase*2;
        c.globalAlpha=k*Math.sin(Math.PI*phase)*.75;
        c.beginPath(); c.arc(Math.cos(a)*r,Math.sin(a)*r*.72,Math.max(.5,(.75+(j%4)*.35)*f.scale),0,TAU); c.fill();
      }
      c.globalAlpha=k; c.globalCompositeOperation='source-over';
      const core=c.createRadialGradient(0,0,0,0,0,rad*.23);
      core.addColorStop(0,'#030008'); core.addColorStop(.65,'#080012');
      core.addColorStop(.82,'rgba(157,65,255,.85)'); core.addColorStop(1,'rgba(157,65,255,0)');
      c.fillStyle=core; c.beginPath(); c.arc(0,0,rad*.23,0,TAU); c.fill();
      c.restore();
    }
    for (const p of this.specialFx) {
      if (p.id === 'thunderBolt') {
        c.save(); c.globalCompositeOperation='screen'; c.globalAlpha=Math.max(0,p.life/p.max);
        c.shadowBlur=0; c.lineJoin='round'; c.lineCap='round';
        c.beginPath(); p.points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));
        c.strokeStyle='rgba(70,150,255,.38)'; c.lineWidth=14*p.scale; c.stroke();
        c.strokeStyle='#ebf8ff'; c.lineWidth=3.5*p.scale; c.stroke();
        const rad=90*p.scale, glow=c.createRadialGradient(p.x,p.y,0,p.x,p.y,rad);
        glow.addColorStop(0,'rgba(255,255,255,.9)'); glow.addColorStop(.35,'rgba(85,165,255,.5)'); glow.addColorStop(1,'rgba(40,100,255,0)');
        c.fillStyle=glow; c.beginPath(); c.arc(p.x,p.y,rad,0,TAU); c.fill(); c.restore();
        continue;
      }
      c.globalAlpha = p.id === 'firework' ? Math.min(1,p.life/(p.crackle ? .22 : .48)) : Math.min(1, p.life / 0.3);
      c.fillStyle = p.color;
      c.shadowBlur = p.id === 'firework' ? 10 : 5;
      c.shadowColor = p.color;
      c.beginPath();
      if(p.id==='bottles'){c.save();c.translate(p.x,p.y);c.rotate(p.rot);c.shadowBlur=0;c.globalAlpha*=.85;c.strokeStyle='#f5fcff';c.lineWidth=1;c.moveTo(-p.r*.75,p.r*.32);c.lineTo(p.r*.82,p.r*.12);c.lineTo(p.r*.36,-p.r*.72);c.lineTo(-p.r*.15,-p.r);c.closePath();c.fill();c.stroke();c.restore();}
      else if(p.id==='sonic'){c.font=`bold ${Math.round(p.r*5)}px monospace`;c.fillText('♫',p.x,p.y);}else {c.arc(p.x, p.y, p.id==='acid'?p.r*4:p.r, 0, TAU);c.fill();}
    }
    c.restore();
    c.save();
    for (const f of this.floating) {
      c.globalAlpha = Math.max(0, f.life / 0.82);
      c.font = `400 ${Math.max(19, Math.min(33, w * 0.045))}px Rubik,Arial`;
      c.textAlign = 'center';
      c.lineWidth = 5;
      c.strokeStyle = '#392219';
      c.strokeText(f.text, f.x, f.y);
      c.fillStyle = f.killed || f.weak ? '#ffd63c' : '#fff';
      c.fillText(f.text, f.x, f.y);
    }
    c.restore();
    if (this.weaponSystem) this.drawWeapon(c, state);
    this.drawSonicFx(c);
    const bomb = this.weaponSystem?.nukeBomb;
    const bombImage = bomb && this.assets.get('nuke');
    if (bombImage) {
      const scale = (this.floor || h * .78) / bomb.ground;
      const bh = 330 * scale * (1 + Math.sin(performance.now() * .005) * .01);
      const bw = bh * bombImage.width / bombImage.height;
      c.drawImage(bombImage, bomb.x * w - bw / 2, bomb.y * scale - bh / 2, bw, bh);
    }
    this.drawNukeFx(c,w,h);
  }
  drawWeapon(c, state) {
    const sys = this.weaponSystem,
      w = this.width;
    const id = state.equipped,
      aim = sys.aim ?? this.center;
    for (const spark of sys.rebounds) {
      c.save();
      c.translate(spark.x, spark.y);
      c.rotate(Math.atan2(spark.vy, spark.vx));
      c.globalAlpha = 1;
      c.lineCap = 'round';
      c.strokeStyle = '#ff9e1b';
      c.lineWidth = 3.5;
      c.beginPath();
      c.moveTo(-26, 0);
      c.lineTo(0, 0);
      c.stroke();
      c.strokeStyle = '#fffcc5';
      c.lineWidth = 1.6;
      c.beginPath();
      c.moveTo(-20, 0);
      c.lineTo(1, 0);
      c.stroke();
      c.restore();
    }
    if (id === 'tap') {
      if (sys.kick > 0.05 && sys.aim) {
        c.save();
        c.globalAlpha = sys.kick;
        c.lineWidth = 5 * sys.kick;
        c.strokeStyle = '#b9fffa';
        c.shadowColor = '#16fbff';
        c.shadowBlur = 8;
        c.translate(aim.x, aim.y);
        c.rotate(0.7);
        c.beginPath();
        c.moveTo(-12, -44);
        c.quadraticCurveTo(14, 0, -12, 44);
        c.stroke();
        c.restore();
      }
    }
    const pose = this.weaponPose(id, aim);
    if (pose?.image) {
      c.save();
      c.translate(pose.ox, pose.oy);
      c.rotate(pose.rotation);
      c.globalAlpha = 0.98;
      if (id === 'sawlauncher' || id === 'sonic') {
        c.beginPath();
        c.rect(
          0,
          0,
          pose.width * (id === 'sawlauncher' ? 0.965 : 1),
          pose.height * (id === 'sonic' ? 0.966 : 1),
        );
        c.clip();
      }
      c.drawImage(pose.image, 0, 0, pose.width, pose.height);
      c.restore();
    }
    c.save();
    c.lineCap = 'round';
    if(id==='magnet' && sys.magnet?.phase==='pull' && sys.magnet.anchor && state.hp>0) {
      const o=this.muzzlePoint(id,aim),p=this.magnetAnchorWorld(sys.magnet.anchor);
      if(p && o && [o.x,o.y].every(Number.isFinite)) for(let j=0;j<3;j++){c.beginPath();c.strokeStyle=['#248aff','#75eaff','#ffffff'][j];c.lineWidth=4-j;c.moveTo(o.x,o.y);for(let i=1;i<=16;i++){const t=i/16;c.lineTo(o.x+(p.x-o.x)*t,o.y+(p.y-o.y)*t+(i===16?0:Math.sin(t*Math.PI)*Math.sin(i*3+this.time*25+j)*12));}c.stroke();}
    }
    if(id==='tesla' && sys.held && !sys.slot().loading && !sys.stun && !sys.locked && sys.aim && sys.aimAllowed(sys.aim)){const o=this.muzzlePoint(id,sys.aim),p=sys.aim;for(let j=0;j<3;j++){c.beginPath();c.strokeStyle=['#37bfff','#b9faff','#ffffff'][j];c.lineWidth=5-j*1.6;c.moveTo(o.x,o.y);for(let i=1;i<=16;i++){let t=i/16;c.lineTo(o.x+(p.x-o.x)*t,o.y+(p.y-o.y)*t+(i===16?0:Math.sin(i*9+this.time*80+j)*12));}c.stroke();}}
    if(id==='railgun' && sys.held && !sys.locked && !sys.stun && !sys.slot().loading && sys.infernoBeam) {
      const {o,p}=sys.infernoBeam, scale=this.view.scale;
      for(const [color,width] of [['rgba(48,205,255,.24)',24],['#54eaff',12],['#e1fcff',5]]) {
        c.beginPath(); c.strokeStyle=color; c.lineWidth=Math.max(2,width*scale);
        c.moveTo(o.x,o.y); c.lineTo(p.x,p.y); c.stroke();
      }
    }
    for (const b of sys.bullets) {
      if (b.id === 'sonic') continue; // Original Smash VFX is rendered independently.
      if (b.kind === 'bullet') {
        if (b.id === 'flamethrower') {
          const angle = Math.atan2(b.y - b.oy, b.x - b.ox),
            length = Math.hypot(b.x - b.ox, b.y - b.oy);
          c.save();
          c.translate(b.ox, b.oy);
          c.rotate(angle);
          c.globalCompositeOperation = 'lighter';
          for (let i = 0; i < 18; i++) {
            const u = i / 18,
              v = 3 + Math.min(24, this.width * 0.021) * u;
            c.globalAlpha = 0.6 - 0.25 * u;
            c.fillStyle = i < 3 ? '#ffeaa0' : i < 10 ? '#ff8b16' : '#de3810';
            c.beginPath();
            c.arc(
              u * length,
              Math.sin(i * 4 + this.time * 41) * v * 0.5,
              v * (0.8 + 0.28 * Math.sin(i + this.time * 20)),
              0,
              TAU,
            );
            c.fill();
          }
          c.restore();
        }
        if (['rifle', 'pistol', 'shotgun', 'awp', 'minigun'].includes(b.id)) {
          const dx = b.x - b.ox,
            dy = b.y - b.oy;
          c.save();
          c.lineWidth = 2;
          c.strokeStyle = '#ffde89';
          c.globalAlpha = 0.77;
          c.beginPath();
          // Keep the first visible trajectory segment connected to the captured frame.
          if (b.age <= 0.05) c.moveTo(b.ox, b.oy);
          else c.moveTo(b.x - dx * 0.18, b.y - dy * 0.18);
          c.lineTo(b.x, b.y);
          c.stroke();
          c.restore();
        }
        if (b.id === 'tesla' || b.id === 'railgun') {
          c.save();
          c.strokeStyle = b.color;
          c.globalAlpha = 0.73;
          c.lineWidth = 3;
          c.beginPath();
          c.moveTo(b.ox, b.oy);
          for (let i = 1; i <= 9; i++)
            c.lineTo(
              b.ox + ((b.x - b.ox) * i) / 9,
              b.oy + ((b.y - b.oy) * i) / 9 + (b.id === 'tesla' ? (i % 2 ? -6 : 6) : 0),
            );
          c.stroke();
          c.restore();
        }
        const im = this.assets.get(
          b.id === 'minigun'
            ? 'minigun-projectile'
            : b.id === 'sawlauncher'
              ? 'sawlauncher-projectile'
              : b.id === 'tesla'
                ? 'tesla-projectile'
                : `${b.id}-projectile`,
        );
        c.save();
        c.translate(b.x, b.y);
        c.rotate(Math.atan2(b.vy, b.vx));
        if (b.id === 'flamethrower') {
          const r = 8 + Math.random() * 8;
          c.globalAlpha = 0.6 + Math.random() * 0.35;
          c.fillStyle = ['#ffdd6b', '#ff8c23', '#ff4720'][Math.floor(Math.random() * 3)];
          c.shadowColor = '#ff6a15';
          c.shadowBlur = 15;
          c.beginPath();
          c.arc(0, 0, r, 0, TAU);
          c.fill();
        } else if (b.id === 'cryo') {
          c.fillStyle = '#1bbbdc';
          c.strokeStyle = '#ceffff';
          c.lineWidth = 2;
          c.beginPath();
          c.moveTo(13, 0);
          c.lineTo(-2, 7);
          c.lineTo(-13, 0);
          c.lineTo(-2, -7);
          c.closePath();
          c.fill();
          c.stroke();
          c.fillStyle = '#edffff';
          c.fillRect(-8, -1.5, 17, 3);
          c.fillRect(-22, -2, 6, 4);
        } else if (b.id === 'thunder' && this.assets.get('thunder')) {
          const hammer = this.assets.get('thunder'),
            size = 52;
          c.rotate(b.age * 10);
          c.shadowColor = '#e6f4ff';
          c.shadowBlur = 18;
          c.drawImage(hammer, -size * 0.42, -size * 0.5, size * 0.84, size);
        } else if (b.id === 'railgun' || b.id === 'tesla' || b.id === 'sonic' || b.id === 'thunder') {
          const color = b.color;
          c.strokeStyle = color;
          c.shadowColor = color;
          c.shadowBlur = 14;
          c.lineWidth = b.id === 'railgun' ? 6 : b.id === 'sonic' ? 4 : 3;
          c.beginPath();
          c.moveTo(-20, 0);
          if (b.id === 'tesla') {
            c.lineTo(-7, -6 + Math.sin(this.time * 61) * 4);
            c.lineTo(1, 4);
            c.lineTo(9, 0);
          } else c.lineTo(9, 0);
          c.stroke();
          if (b.id === 'sonic') {
            c.beginPath();
            for(let j=0;j<3;j++){c.beginPath();c.strokeStyle=['#ff56ab','#66eaff','#ffdf46'][j];c.arc(-j*12,0,18+j*9,-.85,.85);c.stroke();}
          }
        } else if (im) {
          const iw = b.id === 'acid' ? 52 * this.view.scale : b.id === 'sawlauncher' ? 63 : b.id === 'awp' ? 24 : b.id === 'shotgun' ? 14 : 16,
            ih = (iw * im.height) / im.width;
          c.rotate(b.id === 'sawlauncher' ? b.age * 18 : 0);
          c.drawImage(im, -iw * 0.5, -ih * 0.5, iw, ih);
        } else {
          c.strokeStyle = b.color;
          c.lineWidth = Math.min(5, Math.max(1.5, w * 0.004));
          c.beginPath();
          c.moveTo(b.prevX - b.x, b.prevY - b.y);
          c.lineTo(0, 0);
          c.stroke();
        }
        c.restore();
      } else {
        const key = b.texture || (['bottles','portal','rpg','firework','airstrike'].includes(b.id) ? b.id+'-projectile' : b.kind === 'grenade' ? 'grenade' : 'tank-shell'),
          im = this.assets.get(key);
        const sz = b.id === 'airstrike' ? 82 * this.view.scale : b.id === 'rpg' ? 82 * this.view.scale : b.id === 'firework' ? 64 * this.view.scale : b.id === 'bottles' ? 37 * this.view.scale : b.kind === 'grenade' ? 58 * this.view.scale : 27;
        c.save();
        c.translate(b.x, b.y);
        c.rotate(b.id === 'airstrike' ? Math.PI / 5 : b.kind === 'grenade' ? b.age * 9 : Math.atan2(b.vy, b.vx));
        if (im) {
          const ih = (sz * im.height) / im.width;
          c.drawImage(im, -sz / 2, -ih / 2, sz, ih);
        } else {
          c.fillStyle = b.color;
          c.fillRect(-sz / 2, -sz / 4, sz, sz / 2);
        }
        c.restore();
      }
    }
    for (const f of sys.flares) {
      const fx = f;
      const im = this.assets.get(`${f.id}-muzzle-0`),
        alpha = Math.max(0, f.life / f.max);
      c.globalAlpha = alpha;
      const radius = 32 * this.view.scale;
      if (im) c.drawImage(im, fx.x - radius, fx.y - radius, 2 * radius, 2 * radius);
      else {
        c.save(); c.translate(fx.x,fx.y); c.rotate(f.angle || 0);
        const size = radius * (0.65 + 0.35 * alpha);
        c.globalCompositeOperation = 'lighter';
        c.scale(1.7,0.65);
        const g=c.createRadialGradient(size*.22,0,0,size*.22,0,size);
        g.addColorStop(0,'#fffef0'); g.addColorStop(.22,'#fff0a0');
        g.addColorStop(.55,'rgba(255,135,20,.75)'); g.addColorStop(1,'rgba(255,80,0,0)');
        c.fillStyle=g; c.fillRect(-size,-size,size*2.3,size*2);
        c.fillStyle='#fff9ce'; c.beginPath();
        c.moveTo(-size*.2,0); c.lineTo(size*.25,-size*.24); c.lineTo(size*.95,0);
        c.lineTo(size*.25,size*.24); c.closePath(); c.fill(); c.restore();
      }
    }
    c.globalAlpha = 1;
    // Weak-point markers take visual priority over the ordinary aiming reticle.
    if (id !== 'tap' && sys.aim && sys.held && sys.aimAllowed(aim) &&
        !sys.rings.some(q=>Math.hypot(aim.x-q.x,aim.y-q.y)<=q.r+14)) {
      c.strokeStyle = '#FF8800';
      c.lineWidth = 1.75;
      c.globalAlpha = 0.88;
      c.beginPath();
      c.arc(aim.x, aim.y, 8, 0, TAU);
      c.moveTo(aim.x - 14, aim.y);
      c.lineTo(aim.x - 5, aim.y);
      c.moveTo(aim.x + 5, aim.y);
      c.lineTo(aim.x + 14, aim.y);
      c.moveTo(aim.x, aim.y - 14);
      c.lineTo(aim.x, aim.y - 5);
      c.moveTo(aim.x, aim.y + 5);
      c.lineTo(aim.x, aim.y + 14);
      c.stroke();
    }
    c.restore();
  }
  weaponPose(id, aim = this.center) {
    return poseFor(this, id, aim);
  }
  muzzlePoint(id, aim = this.center) {
    return this.weaponPose(id, aim)?.muzzle ?? this.weaponHandPoint();
  }
  weaponHandPoint() {
    const miner = minerAtStage(this._stage < 0 ? 0 : this._stage);
    const r = this.minerRect;
    return { x: r.x + r.width * (miner.handX ?? 0.8), y: r.y + r.height * (miner.handY ?? 0.51) };
  }
  #tintedSprite(image, ice = false) {
    const cache = ice ? (this.iceCache ??= new WeakMap()) : this.hurtTintCache;
    const old = cache.get(image);
    if (old) return old;
    const canvas = document.createElement('canvas');
    canvas.width = image.naturalWidth || image.width;
    canvas.height = image.naturalHeight || image.height;
    const cc = canvas.getContext('2d');
    cc.clearRect(0, 0, canvas.width, canvas.height);
    cc.drawImage(image, 0, 0);
    cc.globalCompositeOperation = 'source-in';
    cc.fillStyle = ice ? '#4edfff' : '#ff3030';
    cc.fillRect(0, 0, canvas.width, canvas.height);
    cc.globalCompositeOperation = 'source-over';
    cache.set(image, canvas);
    return canvas;
  }
  #drawMiner(c, state) {
    const miner = minerAtStage(state.stage),
      img = this.assets.get(miner.sprite);
    const { x, y, width, height } = this.minerRect,
      cx = x + width / 2,
      ground = y + height - 10;
    c.save();
    c.fillStyle = 'rgba(0,0,0,.28)';
    c.beginPath();
    c.ellipse(cx, ground + 10, Math.max(22, width * 0.34), Math.min(14, height * 0.04), 0, 0, TAU);
    c.fill();
    c.restore();
    if (img) {
      c.save();
      const push = this.hurt ? Math.sin(Math.PI * Math.min(1, (0.74 - this.hurt) / 0.29)) : 0;
      c.translate(cx, y + height);
      c.scale(1 - 0.058 * push, 1 - 0.092 * push);
      c.translate(-cx, -y - height);
      c.translate(2 * cx, 0);
      c.scale(-1, 1);
      c.drawImage(img, ...miner.frame, x, y, width, height);
      if (this.hurt) {
        c.globalAlpha = Math.min(0.76, this.hurt * 1.37);
        c.drawImage(this.#tintedSprite(img), ...miner.frame, x, y, width, height);
      }
      c.restore();
    } else this.#fallbackMiner(c, x, y, width, height);
  }
  #fallback(c, w, h) {
    c.fillStyle = '#41b596';
    c.fillRect(-w * 0.27, -h * 0.5, w * 0.54, h * 0.4);
    c.fillStyle = '#2b744b';
    c.fillRect(-w * 0.32, -h * 0.1, w * 0.64, h * 0.6);
    c.fillStyle = '#1d261d';
    c.fillRect(-w * 0.18, -h * 0.38, w * 0.1, h * 0.07);
    c.fillRect(w * 0.08, -h * 0.38, w * 0.1, h * 0.07);
  }
  #fallbackMiner(c, x, y, w, h) {
    c.fillStyle = '#d1a27f';
    c.fillRect(x + w * 0.2, y, w * 0.34, h * 0.22);
    c.fillStyle = '#4aa2ba';
    c.fillRect(x + w * 0.14, y + h * 0.2, w * 0.44, h * 0.38);
    c.fillStyle = '#4053a6';
    c.fillRect(x + w * 0.18, y + h * 0.58, w * 0.14, h * 0.38);
    c.fillRect(x + w * 0.4, y + h * 0.58, w * 0.14, h * 0.38);
  }
}
function formatShort(n) {
  if (n < 1000) return String(n);
  if (n < 1e6) return `${trim(n / 1e3)}K`;
  if (n < 1e9) return `${trim(n / 1e6)}M`;
  return `${trim(n / 1e9)}B`;
}
function trim(n) {
  return Number.isInteger(n) ? String(n) : n.toFixed(n < 10 ? 2 : 1).replace(/\.?0+$/, '');
}

return {SceneRenderer,formatShort};})();
const m18=(()=>{
const { asset }=m3;
const { WEAPONS, weaponById, NUKE }=m5;
const { monsterAt, MONSTERS }=m4;
const { minerAtStage }=m10;
const { today, day, progress, mastered }=m8;
const { cap, price, MAX_POWER, damage, score, prize, stageOf, maxHP, lap }=m9;
const { formatShort:short }=m14;
const { MANIFEST }=m2;
const $ = (id) => document.getElementById(id);
const put = (key, v) => {
  const a = $(key);
  if (a.textContent !== String(v)) a.textContent = v;
};
const thumb = (id) =>
  asset('assets/' + (['railgun', 'cryo', 'magnet'].includes(id) ? 'special' : 'thumb') + '/' + id + '.webp');
const pic = (id) => '<img loading="lazy" alt="" src="' + thumb(id) + '">';

 i18n.register("ru", {"ui.en17.0": "Оружие", "ui.en17.1": "Бонусы", "ui.en17.2": "Прогресс", "ui.en17.3": "Донат", "ui.en17.4": "Рейтинг", "ui.en17.5": "Секретный босс • Выйти", "ui.en17.6": "Тренировка • Выйти", "ui.en17.7": "Круг ", "ui.en17.8": "Босс ", "ui.en17.9": "Уровень ", "ui.en17.10": "Ур. ", "ui.en17.11": " с", "ui.en17.12": "Меч", "ui.en17.13": "Ядерка", "ui.en17.14": " урона", "ui.en17.15": "Выйти", "ui.en17.16": "Сила ", "ui.en17.17": "ПРОКАЧКА", "ui.en17.18": "В кампанию", "ui.en17.19": "Максимум", "ui.en17.20": "После победы", "ui.en17.21": "Вернуться в кампанию", "ui.en17.22": "Урон всего арсенала +10%", "ui.en17.23": "Сначала выйди из тренировки", "ui.en17.24": "Пауза", "ui.en17.25": "Магазин", "ui.en17.26": "Уровень: ", "ui.en17.27": "+10% урона · больше боезапас · быстрее перезарядка", "ui.en17.28": "Салютный танк", "ui.en17.29": "ВЫБРАНО", "ui.en17.30": "Выбрать", "ui.en17.31": "Победы", "ui.en17.32": "Пройдено ", "ui.en17.33": "ЯДЕРКА ОТКРЫТА!", "ui.en17.34": "За 100% — ядерка", "ui.en17.35": "Пройди 25 уровней, открой всё оружие и забери каждый из четырёх бонусов хотя бы раз.", "ui.en17.36": "Пройденные бои", "ui.en17.37": "Нажми на побеждённого моба для тренировки без наград.", "ui.en17.38": "Херобрин", "ui.en17.39": "Супернабор", "ui.en17.40": "СЕКРЕТНЫЙ", "ui.en17.41": " БОСС", "ui.en17.42": "Херобрин • Супернабор", "ui.en17.43": "Бонусы дня", "ui.en17.44": "Обновление в 00:00 МСК", "ui.en17.45": "Получено", "ui.en17.46": "Твои очки", "ui.en17.47": "Победа приносит 100 очков, босс даёт ещё 250. За полный круг — 4 000 очков.", "ui.en17.48": "За всё время", "ui.en17.49": "За неделю", "ui.en17.50": "Очки за неделю", "ui.en17.51": "Общий рейтинг", "ui.en17.52": "Загружаем рейтинг…", "ui.en17.53": "Пока нет результатов.", "ui.en17.54": "Рейтинг временно недоступен.", "ui.en17.55": "Общий рейтинг доступен в Яндекс Играх.", "ui.en17.56": "Ваше место: ", "ui.en17.57": "Игрок", "ui.en17.58": "1 500 монет", "ui.en17.59": "5 000 монет", "ui.en17.60": "10 000 монет", "ui.en17.61": "Без рекламы навсегда", "ui.en17.62": "Всё оружие", "ui.en17.63": "Магнитная пушка", "ui.en17.64": "Без перезарядки", "ui.en17.65": "Куплено", "ui.en17.66": "Недоступно", "ui.en17.67": "Бонус за видео", "ui.en17.68": "Смотреть • ", "ui.en17.69": "Как играть", "ui.en17.70": "Нажми на моба или удерживай для серии ударов. Попади в кольцо, когда появятся четыре пульсирующие метки, чтобы прервать атаку. При потере всех ОЗ герой отдыхает 1,6 секунды.", "ui.en17.71": "Выбери оружие на панели. Нажми на патроны для перезарядки. Каждое улучшение даёт +10% урона всему арсеналу, увеличивает скорострельность до +50%, запас патронов и сокращает перезарядку до установленных пределов. За каждый бой доступны два новых улучшения до предела силы. Новое оружие открывается бесплатно.", "ui.en17.72": "На клавиатуре — 1–9, R и Esc.", "ui.en17.73": "Игра сохраняется на устройстве.", "ui.en17.74": "Локальное сохранение недоступно.", "ui.en17.75": "Продолжить", "ui.en17.76": "Не удалось загрузить. Выбери ещё раз", "ui.en17.77": "Вы проиграли", "ui.en17.78": "Продолжить за рекламу", "ui.en17.79": "Начать с первого уровня", "ui.en17.80": "Ваши покупки, монеты и улучшения сохранятся", "ui.en17.81": "Загрузка рекламы…", "ui.en17.82": "Награда не получена. Попробуйте ещё раз.", "ui.en17.83": "Не удалось загрузить первый уровень. Попробуйте ещё раз.", "ui.en17.84": "Открыта ядерка!", "ui.en17.85": " мон.", "ui.en17.86": "Видео не завершено", "ui.en17.87": "Покупка получена", "ui.en17.88": "Покупка не подтверждена", "ui.en17.89": "Подключаем сервисы…", "ui.en17.90": "Загружаем сохранение…", "ui.en17.91": "Загружаем сцену…", "ui.en17.92": "Прогресс перенесён", "ui.en17.93": "Облако недоступно. Играем локально", "ui.en17.94": "Ошибка запуска: ", "ui.en17.95": "монет", "ui.en17.96": "Ян"});
 i18n.register("en", {"ui.en17.0": "Weapons", "ui.en17.1": "Bonuses", "ui.en17.2": "Progress", "ui.en17.3": "Purchases", "ui.en17.4": "Leaderboard", "ui.en17.5": "Secret boss • Exit", "ui.en17.6": "Practice • Exit", "ui.en17.7": "Round ", "ui.en17.8": "Boss ", "ui.en17.9": "Level ", "ui.en17.10": "Lv. ", "ui.en17.11": " s", "ui.en17.12": "Sword", "ui.en17.13": "Nuke", "ui.en17.14": " damage", "ui.en17.15": "Exit", "ui.en17.16": "Power ", "ui.en17.17": "UPGRADE", "ui.en17.18": "Campaign", "ui.en17.19": "Max level", "ui.en17.20": "After victory", "ui.en17.21": "Return to campaign", "ui.en17.22": "All weapons: +10% damage", "ui.en17.23": "Exit practice first", "ui.en17.24": "Paused", "ui.en17.25": "Shop", "ui.en17.26": "Level: ", "ui.en17.27": "+10% damage · more ammo · faster reload", "ui.en17.28": "Firework Tank", "ui.en17.29": "EQUIPPED", "ui.en17.30": "Equip", "ui.en17.31": "Wins", "ui.en17.32": "Completed ", "ui.en17.33": "NUKE UNLOCKED!", "ui.en17.34": "100% reward: Nuke", "ui.en17.35": "Beat 25 levels, unlock all weapons and claim each of the four bonuses at least once.", "ui.en17.36": "Completed battles", "ui.en17.37": "Select a defeated mob to practice without rewards.", "ui.en17.38": "Herobrine", "ui.en17.39": "Super Pack", "ui.en17.40": "SECRET", "ui.en17.41": " BOSS", "ui.en17.42": "Herobrine • Super Pack", "ui.en17.43": "Daily bonuses", "ui.en17.44": "Resets at 00:00 Moscow time", "ui.en17.45": "Claimed", "ui.en17.46": "Your score", "ui.en17.47": "A win earns 100 points, a boss grants 250 extra. A full round earns 4,000 points.", "ui.en17.48": "All time", "ui.en17.49": "This week", "ui.en17.50": "Weekly score", "ui.en17.51": "Overall leaderboard", "ui.en17.52": "Loading leaderboard…", "ui.en17.53": "No results yet.", "ui.en17.54": "Leaderboard temporarily unavailable.", "ui.en17.55": "Overall leaderboard is available on Yandex Games.", "ui.en17.56": "Your rank: ", "ui.en17.57": "Player", "ui.en17.58": "1,500 coins", "ui.en17.59": "5,000 coins", "ui.en17.60": "10,000 coins", "ui.en17.61": "No Ads Forever", "ui.en17.62": "All weapons", "ui.en17.63": "Magnet Gun", "ui.en17.64": "No reload", "ui.en17.65": "Purchased", "ui.en17.66": "Unavailable", "ui.en17.67": "Video reward", "ui.en17.68": "Watch • ", "ui.en17.69": "How to play", "ui.en17.70": "Tap the mob or hold to attack repeatedly. Hit the ring when four pulsing markers appear to interrupt the attack. When HP runs out, your hero rests for 1.6 seconds.", "ui.en17.71": "Choose a weapon from the bar. Tap the ammo counter to reload. Each upgrade adds 10% damage to all weapons, increases fire rate up to 50% and ammo capacity, and reduces reload time within set limits. Each battle unlocks two more upgrades up to the power cap. New weapons unlock for free.", "ui.en17.72": "Keyboard: 1–9, R and Esc.", "ui.en17.73": "Game saved on this device.", "ui.en17.74": "Local saving is unavailable.", "ui.en17.75": "Continue", "ui.en17.76": "Loading failed. Select again.", "ui.en17.77": "You Lost", "ui.en17.78": "Watch ad to continue", "ui.en17.79": "Restart from level one", "ui.en17.80": "Your purchases, coins and upgrades will be kept", "ui.en17.81": "Loading ad…", "ui.en17.82": "Reward not received. Try again.", "ui.en17.83": "Could not load level one. Try again.", "ui.en17.84": "Nuke unlocked!", "ui.en17.85": " coins", "ui.en17.86": "Video not completed", "ui.en17.87": "Purchase received", "ui.en17.88": "Purchase not confirmed", "ui.en17.89": "Connecting services…", "ui.en17.90": "Loading save…", "ui.en17.91": "Loading scene…", "ui.en17.92": "Progress transferred", "ui.en17.93": "Cloud unavailable. Playing locally.", "ui.en17.94": "Startup error: ", "ui.en17.95": "coins", "ui.en17.96": "Yan"});
i18n.register("tr", {"ui.en17.0": "Silahlar", "ui.en17.1": "Bonuslar", "ui.en17.2": "İlerleme", "ui.en17.3": "Satın Alımlar", "ui.en17.4": "Sıralama", "ui.en17.5": "Gizli boss • Çık", "ui.en17.6": "Antrenman • Çık", "ui.en17.7": "Tur ", "ui.en17.8": "Boss ", "ui.en17.9": "Seviye ", "ui.en17.10": "Sv. ", "ui.en17.11": " sn", "ui.en17.12": "Kılıç", "ui.en17.13": "Nükleer bomba", "ui.en17.14": " hasar", "ui.en17.15": "Çık", "ui.en17.16": "Güç ", "ui.en17.17": "GELİŞTİR", "ui.en17.18": "Senaryo", "ui.en17.19": "En yüksek seviye", "ui.en17.20": "Zaferden sonra", "ui.en17.21": "Senaryoya dön", "ui.en17.22": "Tüm silahlara +%10 hasar", "ui.en17.23": "Önce antrenmandan çık", "ui.en17.24": "Duraklatıldı", "ui.en17.25": "Mağaza", "ui.en17.26": "Seviye: ", "ui.en17.27": "+%10 hasar · daha fazla cephane · daha hızlı doldurma", "ui.en17.28": "Havai Fişek Tankı", "ui.en17.29": "SEÇİLİ", "ui.en17.30": "Seç", "ui.en17.31": "Zaferler", "ui.en17.32": "Tamamlandı: ", "ui.en17.33": "NÜKLEER BOMBA AÇILDI!", "ui.en17.34": "%100 ödülü: Nükleer bomba", "ui.en17.35": "25 seviyeyi tamamla, tüm silahları aç ve dört bonusun her birini en az bir kez al.", "ui.en17.36": "Tamamlanan savaşlar", "ui.en17.37": "Ödülsüz antrenman için yendiğin bir canavarı seç.", "ui.en17.38": "Herobrine", "ui.en17.39": "Süper Paket", "ui.en17.40": "GİZLİ", "ui.en17.41": " BOSS", "ui.en17.42": "Herobrine • Süper Paket", "ui.en17.43": "Günlük bonuslar", "ui.en17.44": "Moskova saatiyle 00.00'da yenilenir", "ui.en17.45": "Alındı", "ui.en17.46": "Puanın", "ui.en17.47": "Zafer 100 puan, boss 250 ek puan kazandırır. Tam tur 4.000 puan kazandırır.", "ui.en17.48": "Tüm zamanlar", "ui.en17.49": "Bu hafta", "ui.en17.50": "Haftalık puan", "ui.en17.51": "Genel sıralama", "ui.en17.52": "Sıralama yükleniyor…", "ui.en17.53": "Henüz sonuç yok.", "ui.en17.54": "Sıralama geçici olarak kullanılamıyor.", "ui.en17.55": "Genel sıralama Yandex Games'te kullanılabilir.", "ui.en17.56": "Sıran: ", "ui.en17.57": "Oyuncu", "ui.en17.58": "1.500 jeton", "ui.en17.59": "5.000 jeton", "ui.en17.60": "10.000 jeton", "ui.en17.61": "Sonsuza dek reklamsız", "ui.en17.62": "Tüm silahlar", "ui.en17.63": "Mıknatıs Silahı", "ui.en17.64": "Doldurma gerekmez", "ui.en17.65": "Satın alındı", "ui.en17.66": "Kullanılamıyor", "ui.en17.67": "Video ödülü", "ui.en17.68": "İzle • ", "ui.en17.69": "Nasıl oynanır?", "ui.en17.70": "Canavara dokun veya art arda saldırmak için basılı tut. Dört yanıp sönen işaret belirdiğinde saldırıyı kesmek için halkaya vur. Can puanı bittiğinde kahramanın 1,6 saniye dinlenir.", "ui.en17.71": "Panelden bir silah seç. Yeniden doldurmak için cephane sayacına dokun. Her geliştirme tüm silahlara %10 hasar ekler, atış hızını %50'ye kadar ve cephane kapasitesini artırır, doldurma süresini belirlenen sınırlar içinde azaltır. Her savaş güç sınırına kadar iki yeni geliştirme açar. Yeni silahlar ücretsiz açılır.", "ui.en17.72": "Klavye: 1–9, R ve Esc.", "ui.en17.73": "Oyun bu cihaza kaydedilir.", "ui.en17.74": "Yerel kayıt kullanılamıyor.", "ui.en17.75": "Devam Et", "ui.en17.76": "Yükleme başarısız. Tekrar seç.", "ui.en17.77": "Kaybettin", "ui.en17.78": "Reklam izle ve devam et", "ui.en17.79": "İlk seviyeden başla", "ui.en17.80": "Satın alımların, jetonların ve geliştirmelerin korunacak", "ui.en17.81": "Reklam yükleniyor…", "ui.en17.82": "Ödül alınamadı. Tekrar dene.", "ui.en17.83": "İlk seviye yüklenemedi. Tekrar dene.", "ui.en17.84": "Nükleer bomba açıldı!", "ui.en17.85": " jeton", "ui.en17.86": "Video tamamlanmadı", "ui.en17.87": "Satın alım alındı", "ui.en17.88": "Satın alım onaylanmadı", "ui.en17.89": "Hizmetlere bağlanılıyor…", "ui.en17.90": "Kayıt yükleniyor…", "ui.en17.91": "Sahne yükleniyor…", "ui.en17.92": "İlerleme aktarıldı", "ui.en17.93": "Bulut kaydı kullanılamıyor. Yerel oyun sürüyor.", "ui.en17.94": "Başlatma hatası: ", "ui.en17.95": "jeton", "ui.en17.96": "Yan", "static.Coins": "Jetonlar", "static.Tasks": "Görevler", "static.Close": "Kapat", "static.Loading mine…": "Maden yükleniyor…", "static.Miners vs. Monsters": "Madenciler ve Canavarlar"});
const uiTextKeys = new Map(Object.entries({"Оружие": "ui.en17.0", "Бонусы": "ui.en17.1", "Прогресс": "ui.en17.2", "Донат": "ui.en17.3", "Рейтинг": "ui.en17.4", "Секретный босс • Выйти": "ui.en17.5", "Тренировка • Выйти": "ui.en17.6", "Круг ": "ui.en17.7", "Босс ": "ui.en17.8", "Уровень ": "ui.en17.9", "Ур. ": "ui.en17.10", " с": "ui.en17.11", "Меч": "ui.en17.12", "Ядерка": "ui.en17.13", " урона": "ui.en17.14", "Выйти": "ui.en17.15", "Сила ": "ui.en17.16", "ПРОКАЧКА": "ui.en17.17", "В кампанию": "ui.en17.18", "Максимум": "ui.en17.19", "После победы": "ui.en17.20", "Вернуться в кампанию": "ui.en17.21", "Урон всего арсенала +10%": "ui.en17.22", "Сначала выйди из тренировки": "ui.en17.23", "Пауза": "ui.en17.24", "Магазин": "ui.en17.25", "Уровень: ": "ui.en17.26", "+10% урона · больше боезапас · быстрее перезарядка": "ui.en17.27", "Салютный танк": "ui.en17.28", "ВЫБРАНО": "ui.en17.29", "Выбрать": "ui.en17.30", "Победы": "ui.en17.31", "Пройдено ": "ui.en17.32", "ЯДЕРКА ОТКРЫТА!": "ui.en17.33", "За 100% — ядерка": "ui.en17.34", "Пройди 25 уровней, открой всё оружие и забери каждый из четырёх бонусов хотя бы раз.": "ui.en17.35", "Пройденные бои": "ui.en17.36", "Нажми на побеждённого моба для тренировки без наград.": "ui.en17.37", "Херобрин": "ui.en17.38", "Супернабор": "ui.en17.39", "СЕКРЕТНЫЙ": "ui.en17.40", " БОСС": "ui.en17.41", "Херобрин • Супернабор": "ui.en17.42", "Бонусы дня": "ui.en17.43", "Обновление в 00:00 МСК": "ui.en17.44", "Получено": "ui.en17.45", "Твои очки": "ui.en17.46", "Победа приносит 100 очков, босс даёт ещё 250. За полный круг — 4 000 очков.": "ui.en17.47", "За всё время": "ui.en17.48", "За неделю": "ui.en17.49", "Очки за неделю": "ui.en17.50", "Общий рейтинг": "ui.en17.51", "Загружаем рейтинг…": "ui.en17.52", "Пока нет результатов.": "ui.en17.53", "Рейтинг временно недоступен.": "ui.en17.54", "Общий рейтинг доступен в Яндекс Играх.": "ui.en17.55", "Ваше место: ": "ui.en17.56", "Игрок": "ui.en17.57", "1 500 монет": "ui.en17.58", "5 000 монет": "ui.en17.59", "10 000 монет": "ui.en17.60", "Без рекламы навсегда": "ui.en17.61", "Всё оружие": "ui.en17.62", "Магнитная пушка": "ui.en17.63", "Без перезарядки": "ui.en17.64", "Куплено": "ui.en17.65", "Недоступно": "ui.en17.66", "Бонус за видео": "ui.en17.67", "Смотреть • ": "ui.en17.68", "Как играть": "ui.en17.69", "Нажми на моба или удерживай для серии ударов. Попади в кольцо, когда появятся четыре пульсирующие метки, чтобы прервать атаку. При потере всех ОЗ герой отдыхает 1,6 секунды.": "ui.en17.70", "Выбери оружие на панели. Нажми на патроны для перезарядки. Каждое улучшение даёт +10% урона всему арсеналу, увеличивает скорострельность до +50%, запас патронов и сокращает перезарядку до установленных пределов. За каждый бой доступны два новых улучшения до предела силы. Новое оружие открывается бесплатно.": "ui.en17.71", "На клавиатуре — 1–9, R и Esc.": "ui.en17.72", "Игра сохраняется на устройстве.": "ui.en17.73", "Локальное сохранение недоступно.": "ui.en17.74", "Продолжить": "ui.en17.75", "Не удалось загрузить. Выбери ещё раз": "ui.en17.76", "Вы проиграли": "ui.en17.77", "Продолжить за рекламу": "ui.en17.78", "Начать с первого уровня": "ui.en17.79", "Ваши покупки, монеты и улучшения сохранятся": "ui.en17.80", "Загрузка рекламы…": "ui.en17.81", "Награда не получена. Попробуйте ещё раз.": "ui.en17.82", "Не удалось загрузить первый уровень. Попробуйте ещё раз.": "ui.en17.83", "Открыта ядерка!": "ui.en17.84", " мон.": "ui.en17.85", "Видео не завершено": "ui.en17.86", "Покупка получена": "ui.en17.87", "Покупка не подтверждена": "ui.en17.88", "Подключаем сервисы…": "ui.en17.89", "Загружаем сохранение…": "ui.en17.90", "Загружаем сцену…": "ui.en17.91", "Прогресс перенесён": "ui.en17.92", "Облако недоступно. Играем локально": "ui.en17.93", "Ошибка запуска: ": "ui.en17.94", "монет": "ui.en17.95", "Ян": "ui.en17.96"}));

// Stage 19: display-only content translations.
i18n.register("ru", {"mob.zonbe": "Зомби", "zone.zonbe": "Лес", "mob.slender": "Эндермен", "zone.slender": "Ночь", "mob.skelet": "Скелет", "zone.skelet": "Пустоши", "mob.krip": "Крипер", "zone.krip": "Шахта", "mob.svin": "Свинозомби", "zone.svin": "Нижний мир", "mob.spidor": "Паук", "zone.spidor": "Пещеры", "mob.gast": "Гаст", "zone.gast": "Лава", "mob.strazh": "Страж", "zone.strazh": "Храм", "mob.razboinik": "Разбойник", "zone.razboinik": "Лагерь", "mob.piglins": "Голем", "zone.piglins": "Бастион", "mob.isush": "Визер", "zone.isush": "Тьма", "mob.warden": "Варден", "zone.warden": "Древний город", "mob.drag": "Эндер-дракон", "zone.drag": "Драконий пик", "mob.huggy": "Хагги-Вагги", "zone.huggy": "Фабрика игрушек", "mob.m15": "Фредди", "zone.m15": "Старая сцена", "mob.blue": "Синий", "zone.blue": "Парк развлечений", "mob.m17": "Бабка Грэнни", "zone.m17": "Крепость", "mob.toy-chica": "Той Чика", "zone.toy-chica": "Пиццерия", "mob.charles": "Чу-Чу Чарльз", "zone.charles": "Заброшенная башня", "mob.catnap": "Кэтнэп", "zone.catnap": "Тёмная фабрика", "mob.seek": "Сик", "zone.seek": "Тёмный коридор", "mob.verity": "Верити", "zone.verity": "Искажённый мир", "mob.sahur": "Тунг Тунг Сахур", "zone.sahur": "Рудник", "mob.prototype": "Прототип 1006", "zone.prototype": "Логово Прототипа", "mob.m25": "Спрингтрап", "zone.m25": "Финал", "mob.herobrine": "Херобрин", "zone.herobrine": "Заброшенная башня", "weapon.tap": "Меч", "weapon.pistol": "Пистолет", "weapon.rifle": "Автомат", "weapon.shotgun": "Дробовик", "weapon.grenade": "Граната", "weapon.awp": "Снайперка", "weapon.flamethrower": "Огнемёт", "weapon.firework": "Фейерверки", "weapon.sawlauncher": "Дискомёт", "weapon.tesla": "Тесла", "weapon.minigun": "Миниган", "weapon.tank": "Танк", "weapon.sonic": "Ритм-пушка", "weapon.railgun": "Рельсотрон", "weapon.bottles": "Бутылки", "weapon.rpg": "РПГ", "weapon.acid": "Кислотная пушка", "weapon.portal": "Портальная граната", "weapon.airstrike": "Авианалёт", "weapon.thunder": "Молот грома", "weapon.nuke": "Ядерка", "weapon.magnet": "Магнитная пушка", "miner.0": "ФИКСАЙ", "miner.1": "ТУМКА", "miner.2": "ТУТМАУС", "miner.3": "МИСТЕРБИСТ", "miner.4": "ВЛАДУС", "miner.5": "ЛОЛОЛОШКА", "miner.6": "ЭДИСОН", "miner.7": "ЮНИ", "miner.8": "ФИКСПЛЕЙ", "miner.9": "НУБИК", "miner.10": "КОМПОТ", "miner.11": "ВЛАД А4", "miner.12": "ДООМЕР"});
i18n.register("en", {"mob.zonbe": "Zombie", "zone.zonbe": "Forest", "mob.slender": "Enderman", "zone.slender": "Night", "mob.skelet": "Skeleton", "zone.skelet": "Wasteland", "mob.krip": "Creeper", "zone.krip": "Mine", "mob.svin": "Zombie Pigman", "zone.svin": "Nether", "mob.spidor": "Spider", "zone.spidor": "Caves", "mob.gast": "Ghast", "zone.gast": "Lava", "mob.strazh": "Guardian", "zone.strazh": "Temple", "mob.razboinik": "Pillager", "zone.razboinik": "Camp", "mob.piglins": "Golem", "zone.piglins": "Bastion", "mob.isush": "Wither", "zone.isush": "Darkness", "mob.warden": "Warden", "zone.warden": "Ancient City", "mob.drag": "Ender Dragon", "zone.drag": "Dragon Peak", "mob.huggy": "Huggy Wuggy", "zone.huggy": "Toy Factory", "mob.m15": "Freddy", "zone.m15": "Old Stage", "mob.blue": "Blue", "zone.blue": "Amusement Park", "mob.m17": "Granny", "zone.m17": "Fortress", "mob.toy-chica": "Toy Chica", "zone.toy-chica": "Pizzeria", "mob.charles": "Choo-Choo Charles", "zone.charles": "Abandoned Tower", "mob.catnap": "CatNap", "zone.catnap": "Dark Factory", "mob.seek": "Seek", "zone.seek": "Dark Corridor", "mob.verity": "Verity", "zone.verity": "Distorted World", "mob.sahur": "Tung Tung Sahur", "zone.sahur": "Ore Mine", "mob.prototype": "Prototype 1006", "zone.prototype": "Prototype Lair", "mob.m25": "Springtrap", "zone.m25": "Finale", "mob.herobrine": "Herobrine", "zone.herobrine": "Abandoned Tower", "weapon.tap": "Sword", "weapon.pistol": "Pistol", "weapon.rifle": "Assault Rifle", "weapon.shotgun": "Shotgun", "weapon.grenade": "Grenade", "weapon.awp": "Sniper Rifle", "weapon.flamethrower": "Flamethrower", "weapon.firework": "Fireworks", "weapon.sawlauncher": "Disc Launcher", "weapon.tesla": "Tesla", "weapon.minigun": "Minigun", "weapon.tank": "Tank", "weapon.sonic": "Rhythm Gun", "weapon.railgun": "Railgun", "weapon.bottles": "Bottles", "weapon.rpg": "RPG", "weapon.acid": "Acid Gun", "weapon.portal": "Portal Grenade", "weapon.airstrike": "Airstrike", "weapon.thunder": "Thunder Hammer", "weapon.nuke": "Nuke", "weapon.magnet": "Magnet Gun", "miner.0": "FixEye", "miner.1": "Tumka", "miner.2": "Tutmouse", "miner.3": "MrBeast", "miner.4": "Vladus", "miner.5": "Lololoshka", "miner.6": "Edison", "miner.7": "Yuni", "miner.8": "FixPlay", "miner.9": "Nubik", "miner.10": "Kompot", "miner.11": "Vlad A4", "miner.12": "Doomer"});
i18n.register("tr", {"mob.zonbe": "Zombi", "zone.zonbe": "Orman", "mob.slender": "Enderman", "zone.slender": "Gece", "mob.skelet": "İskelet", "zone.skelet": "Çorak Topraklar", "mob.krip": "Creeper", "zone.krip": "Maden", "mob.svin": "Zombi Domuz Adam", "zone.svin": "Nether", "mob.spidor": "Örümcek", "zone.spidor": "Mağaralar", "mob.gast": "Ghast", "zone.gast": "Lav", "mob.strazh": "Gardiyan", "zone.strazh": "Tapınak", "mob.razboinik": "Yağmacı", "zone.razboinik": "Kamp", "mob.piglins": "Golem", "zone.piglins": "Hisar", "mob.isush": "Wither", "zone.isush": "Karanlık", "mob.warden": "Warden", "zone.warden": "Antik Şehir", "mob.drag": "Ender Ejderhası", "zone.drag": "Ejderha Zirvesi", "mob.huggy": "Huggy Wuggy", "zone.huggy": "Oyuncak Fabrikası", "mob.m15": "Freddy", "zone.m15": "Eski Sahne", "mob.blue": "Blue", "zone.blue": "Lunapark", "mob.m17": "Granny", "zone.m17": "Kale", "mob.toy-chica": "Toy Chica", "zone.toy-chica": "Pizzacı", "mob.charles": "Choo-Choo Charles", "zone.charles": "Terk Edilmiş Kule", "mob.catnap": "CatNap", "zone.catnap": "Karanlık Fabrika", "mob.seek": "Seek", "zone.seek": "Karanlık Koridor", "mob.verity": "Verity", "zone.verity": "Çarpık Dünya", "mob.sahur": "Tung Tung Sahur", "zone.sahur": "Cevher Madeni", "mob.prototype": "Prototip 1006", "zone.prototype": "Prototip Yuvası", "mob.m25": "Springtrap", "zone.m25": "Final", "mob.herobrine": "Herobrine", "zone.herobrine": "Terk Edilmiş Kule", "weapon.tap": "Kılıç", "weapon.pistol": "Tabanca", "weapon.rifle": "Taarruz Tüfeği", "weapon.shotgun": "Pompalı Tüfek", "weapon.grenade": "El Bombası", "weapon.awp": "Keskin Nişancı Tüfeği", "weapon.flamethrower": "Alev Silahı", "weapon.firework": "Havai Fişekler", "weapon.sawlauncher": "Disk Fırlatıcı", "weapon.tesla": "Tesla", "weapon.minigun": "Minigun", "weapon.tank": "Tank", "weapon.sonic": "Ritim Silahı", "weapon.railgun": "Raylı Top", "weapon.bottles": "Şişeler", "weapon.rpg": "RPG", "weapon.acid": "Asit Silahı", "weapon.portal": "Portal Bombası", "weapon.airstrike": "Hava Saldırısı", "weapon.thunder": "Gök Gürültüsü Çekici", "weapon.nuke": "Nükleer Bomba", "weapon.magnet": "Mıknatıs Silahı", "miner.0": "FixEye", "miner.1": "Tumka", "miner.2": "Tutmouse", "miner.3": "MrBeast", "miner.4": "Vladus", "miner.5": "Lololoshka", "miner.6": "Edison", "miner.7": "Yuni", "miner.8": "FixPlay", "miner.9": "Nubik", "miner.10": "Kompot", "miner.11": "Vlad A4", "miner.12": "Doomer"});
const weaponLabel = w => i18n.t("weapon." + w.id);
const monsterLabel = m => i18n.t("mob." + m.texture);
const minerLabel = m => i18n.t("miner." + m10.MINERS.indexOf(m));

// Stage 20: dynamic display strings.
i18n.register("ru", {"quest.0": "Подарок дня", "quest.1": "Победи трёх мобов", "quest.2": "Сорви 20 атак", "quest.3": "Используй три оружия", "quest.4": "Победи 5 мобов", "quest.5": "Победи 15 мобов", "quest.6": "Победи 20 мобов", "quest.7": "Сорви 30 атак", "quest.8": "Сорви 50 атак", "quest.9": "Используй 5 оружий", "quest.10": "Используй 10 оружий", "quest.11": "Заходи 7 дней подряд", "quest.12": "Попади в топ-10 рейтинга", "quest.13": "Победи 1 моба", "quest.14": "Победи 10 мобов", "quest.15": "Победи 25 мобов", "quest.16": "Сорви 5 атак", "quest.17": "Сорви 10 атак", "quest.18": "Сорви 75 атак", "quest.19": "Используй 2 оружия", "dynamic.progress": "Пройдено {percent}%", "dynamic.coin": "монет", "dynamic.versus": "{hero} vs {mob}"});
i18n.register("en", {"quest.0": "Daily gift", "quest.1": "Defeat 3 mobs", "quest.2": "Interrupt 20 attacks", "quest.3": "Use 3 weapons", "quest.4": "Defeat 5 mobs", "quest.5": "Defeat 15 mobs", "quest.6": "Defeat 20 mobs", "quest.7": "Interrupt 30 attacks", "quest.8": "Interrupt 50 attacks", "quest.9": "Use 5 weapons", "quest.10": "Use 10 weapons", "quest.11": "Log in 7 days in a row", "quest.12": "Reach the leaderboard top 10", "quest.13": "Defeat 1 mob", "quest.14": "Defeat 10 mobs", "quest.15": "Defeat 25 mobs", "quest.16": "Interrupt 5 attacks", "quest.17": "Interrupt 10 attacks", "quest.18": "Interrupt 75 attacks", "quest.19": "Use 2 weapons", "dynamic.progress": "Completed {percent}%", "dynamic.coin": "coins", "dynamic.versus": "{hero} vs {mob}"});
i18n.register("tr", {"quest.0": "Günün hediyesi", "quest.1": "3 yaratık yen", "quest.2": "20 saldırıyı kes", "quest.3": "3 silah kullan", "quest.4": "5 yaratık yen", "quest.5": "15 yaratık yen", "quest.6": "20 yaratık yen", "quest.7": "30 saldırıyı kes", "quest.8": "50 saldırıyı kes", "quest.9": "5 silah kullan", "quest.10": "10 silah kullan", "quest.11": "7 gün üst üste giriş yap", "quest.12": "Sıralamada ilk 10’a gir", "quest.13": "1 yaratık yen", "quest.14": "10 yaratık yen", "quest.15": "25 yaratık yen", "quest.16": "5 saldırıyı kes", "quest.17": "10 saldırıyı kes", "quest.18": "75 saldırıyı kes", "quest.19": "2 silah kullan", "dynamic.progress": "%{percent} tamamlandı", "dynamic.coin": "jeton", "dynamic.versus": "{hero} vs {mob}"});

// Stage 21: existing weapon descriptions and dynamic text.
i18n.register("ru", {"ability.tap": "Каждый третий взмах наносит двойной урон.", "ability.pistol": "Лёгкий и точный. Срывай атаки противника.", "ability.rifle": "Непрерывная очередь, пока держишь палец.", "ability.shotgun": "Семь дробинок. Направь их в центр цели.", "ability.grenade": "Летит по дуге. Взрыв задевает цель даже рядом.", "ability.awp": "При срыве атаки урон утраивается.", "ability.flamethrower": "Поджигает цель. Огонь действует ещё 2 секунды.", "ability.firework": "Разноцветные ракеты.", "ability.sawlauncher": "Диск возвращается и задевает цель второй раз.", "ability.tesla": "Непрерывная электрическая дуга.", "ability.minigun": "Разгоняется за секунду непрерывного огня.", "ability.tank": "Прочный корпус вдвое снижает входящий урон.", "ability.sonic": "Каждый четвёртый импульс втрое сильнее.", "ability.railgun": "Непрерывный луч усиливается при контакте с целью.", "ability.bottles": "Стекло разлетается при ударе.", "ability.rpg": "Взрыв ракеты.", "ability.acid": "Облако наносит дополнительный урон.", "ability.portal": "Портал схлопывается и наносит урон в области.", "ability.airstrike": "Бомбы падают сверху.", "ability.thunder": "Сотрясение задерживает ответный удар."});
i18n.register("en", {"ability.tap": "Every third swing deals double damage.", "ability.pistol": "Light and accurate. Interrupt enemy attacks.", "ability.rifle": "Fires continuously while held.", "ability.shotgun": "Seven pellets. Aim at the center of the target.", "ability.grenade": "Flies in an arc. Nearby targets take blast damage.", "ability.awp": "Interrupting an attack triples damage.", "ability.flamethrower": "Ignites the target for another 2 seconds.", "ability.firework": "Multicolored rockets.", "ability.sawlauncher": "The disc returns and hits the target again.", "ability.tesla": "Continuous electric arc.", "ability.minigun": "Reaches full speed after one second of continuous fire.", "ability.tank": "Sturdy armor halves incoming damage.", "ability.sonic": "Every fourth pulse is three times stronger.", "ability.railgun": "Continuous beam grows stronger on contact.", "ability.bottles": "Glass shatters on impact.", "ability.rpg": "Rocket explosion.", "ability.acid": "The cloud deals extra damage.", "ability.portal": "The portal collapses and deals area damage.", "ability.airstrike": "Bombs fall from above.", "ability.thunder": "The shock delays the counterattack."});
i18n.register("tr", {"ability.tap": "Her üçüncü savuruş iki kat hasar verir.", "ability.pistol": "Hafif ve isabetli. Düşman saldırılarını kes.", "ability.rifle": "Basılı tuttuğun sürece ateş eder.", "ability.shotgun": "Yedi saçma. Hedefin merkezine nişan al.", "ability.grenade": "Yay çizerek uçar. Patlama yakındaki hedefe de hasar verir.", "ability.awp": "Saldırıyı kesmek hasarı üç katına çıkarır.", "ability.flamethrower": "Hedefi tutuşturur. Ateş 2 saniye daha sürer.", "ability.firework": "Renkli roketler.", "ability.sawlauncher": "Disk geri döner ve hedefe tekrar vurur.", "ability.tesla": "Kesintisiz elektrik arkı.", "ability.minigun": "Kesintisiz ateşin bir saniyesinde hızlanır.", "ability.tank": "Sağlam zırh alınan hasarı yarıya indirir.", "ability.sonic": "Her dördüncü darbe üç kat güçlüdür.", "ability.railgun": "Kesintisiz ışın hedefe temas edince güçlenir.", "ability.bottles": "Cam çarpınca parçalanır.", "ability.rpg": "Roket patlaması.", "ability.acid": "Bulut ek hasar verir.", "ability.portal": "Portal kapanır ve alan hasarı verir.", "ability.airstrike": "Bombalar yukarıdan düşer.", "ability.thunder": "Sarsıntı karşı saldırıyı geciktirir."});
function localizeUiTree(root) {
  if (!root || i18n.language === "ru") return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (node.parentElement?.closest('script,style')) continue;
    const raw = node.nodeValue;
    const key = uiTextKeys.get(raw) || uiTextKeys.get(raw.trim()) || uiTextKeys.get(raw.trim() + " ");
    if (key) node.nodeValue = raw.replace(raw.trim(), i18n.t(key).trim());
    else if (/^Пройдено \d+%$/.test(raw.trim())) node.nodeValue = i18n.t('dynamic.progress', {percent: raw.match(/\d+/)[0]});
  }
  for (const el of root.querySelectorAll('[alt],[aria-label],[title]')) {
    for (const attr of ['alt','aria-label','title']) {
      const key = uiTextKeys.get(el.getAttribute(attr));
      if (key) el.setAttribute(attr, i18n.t(key));
    }
  }
}
uiTextKeys.set("Монеты", "static.Coins"); i18n.register("ru", {"static.Coins":"Монеты"}); i18n.register("en", {"static.Coins":"Coins"});
uiTextKeys.set("Задания", "static.Tasks"); i18n.register("ru", {"static.Tasks":"Задания"}); i18n.register("en", {"static.Tasks":"Tasks"});
uiTextKeys.set("Закрыть", "static.Close"); i18n.register("ru", {"static.Close":"Закрыть"}); i18n.register("en", {"static.Close":"Close"});
uiTextKeys.set("Загружаем шахту…", "static.Loading mine\u2026"); i18n.register("ru", {"static.Loading mine\u2026":"Загружаем шахту…"}); i18n.register("en", {"static.Loading mine\u2026":"Loading mine\u2026"});
uiTextKeys.set("Майнеры против монстров", "static.Miners vs. Monsters"); i18n.register("ru", {"static.Miners vs. Monsters":"Майнеры против монстров"}); i18n.register("en", {"static.Miners vs. Monsters":"Miners vs. Monsters"});
i18n.register("tr", {"static.Coins":"Jetonlar","static.Tasks":"Görevler","static.Close":"Kapat","static.Loading mine…":"Maden yükleniyor…","static.Miners vs. Monsters":"Madenciler ve Canavarlar"});
const cash = (n) => '<img src="' + asset('assets/ui/coin.webp') + '" alt="' + i18n.t('dynamic.coin') + '">' + fmt(n);
const fmt = (n) => i18n.number(n);
const tabs = { shop: 'Оружие', quests: 'Бонусы', book: 'Прогресс', store: 'Донат', rating: 'Рейтинг' };
class UI {
  constructor(game) {
    this.g = game;
    this.tab = '';
    this.signature = '';
    this.noticeTimer = null;
  }
  toast(msg) {
    // Temporary: suppress old notification banners until their redesign.
    $('toast').hidden = true;
  }
  draw() {
    const { s, sys, stage, net, main } = this.g;
    const w = weaponById(s.equipped, s.power),
      a = sys.slot(),
      m = monsterAt(stage),
      hero = minerLabel(minerAtStage(stage));
    const sig = [s.practice, stage, s.equipped, s.owned.join(), lap(s.kills)].join('/');
    if (sig !== this.signature) {
      this.signature = sig;
      put(
        'level',
        s.practice
          ? (s.secretBoss ? i18n.t('ui.en17.5') : i18n.t('ui.en17.6'))
          : (lap(s.kills) ? i18n.t('ui.en17.7') + (1 + lap(s.kills)) + '  •  ' : '') +
              (m.boss ? i18n.t('ui.en17.8') : i18n.t('ui.en17.9')) +
              (stage + 1) +
              ' / 25',
      );
      put('versus', i18n.t('dynamic.versus', {hero, mob:monsterLabel(m)}));
      put('hero', hero);
      put('mob', monsterLabel(m));
      $('held').src = thumb(w.id);
      $('held').classList.toggle('rail', w.id === 'railgun');
      $('ammo').querySelector('svg').style.visibility = w.magazine ? 'visible' : 'hidden';
      const d = $('dock'),
        x = d.scrollLeft,
        y = d.scrollTop;
      d.innerHTML = [...WEAPONS, ...(s.owned.includes('nuke')?[NUKE]:[]), ...(s.owned.includes('magnet')?[weaponById('magnet')]:[])].map((g) => {
        const yes = s.owned.includes(g.id),
          locked = !yes;
        return (
          '<button data-equip="' +
          g.id +
          '" title="' +
          weaponLabel(g) +
          '" class="' +
          (w.id === g.id ? 'selected' : locked ? 'locked' : '') +
          '">' +
          pic(g.id) +
          (locked ? '<svg><use href="#lock"/></svg>' + i18n.t('ui.en17.10') + g.level : weaponLabel(g)) +
          '</button>'
        );
      }).join('');
      d.scrollLeft = x;
      d.scrollTop = y;
      d.querySelector('.selected').scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
    put('cash', main.coins <= 9999999 ? fmt(main.coins) : short(main.coins));
    put('wallet', main.coins > 9999999 ? short(main.coins) : fmt(main.coins));
    $('quests').classList.toggle(
      'ready',
      today(main, day(net.now())).some((t) => t.ready && !t.got),
    );
    const hp = sys.locked ? 0 : s.hp,
      mx = s.secretBoss ? s.secretMaxHP : maxHP(sys.locked ? s.kills - 1 : s.kills);
    $('hp1').style.width = s.hero + '%';
    $('hp2').style.width = (hp / mx) * 100 + '%';
    put('h1', sys.stun ? '' : s.hero + ' / 100');
    if (sys.stun) $('hp1').style.width = (1 - sys.stun / 1.6) * 100 + '%';
    const hpText = fmt(hp) + ' / ' + fmt(mx);
    put('h2', hpText);
    $('h2').classList.toggle('long', hpText.length > 15);
    $('ammo').classList.toggle('nuke-hud', w.id === 'nuke');
    $('ammo').disabled = s.noReload || !w.magazine || a.ammo === w.magazine || !!a.loading;
    put('load', s.noReload && w.magazine ? '∞' : a.loading ? i18n.number(a.loading, {minimumFractionDigits:1, maximumFractionDigits:1}) + i18n.t('ui.en17.11') : w.id === 'railgun' ? Math.ceil(a.ammo) + '%' : w.magazine ? a.ammo + ' / ' + w.magazine : w.id==='nuke'?'':i18n.t('ui.en17.12'));
    const n = damage(s, w.id),
      display = n < 10 ? String(Math.round(n * 10) / 10).replace('.', ',') : fmt(Math.round(n));
    put('stat', w.id==='nuke'?i18n.t('ui.en17.13'):(w.pellets > 1 ? w.pellets + ' × ' : '') + display + i18n.t('ui.en17.14'));
    $('stat').classList.toggle('long', $('stat').textContent.length > 11);
    $('stat').classList.toggle('dense', $('stat').textContent.length > 13);
    $('load').classList.toggle('long', $('load').textContent.length >= 8);
    const frac = a.loading
      ? 1 - a.loading / (a.reloadTotal || w.reload)
      : w.magazine
        ? a.ammo / w.magazine
        : ((a.count % 3) + 1) / 3;
    $('ammo').style.setProperty('--value', 100 * frac + '%');
    const full = s.power >= cap(s),
      cost = price(s);
    put('buff', s.practice ? i18n.t('ui.en17.15') : full ? i18n.t('ui.en17.16') + s.power : i18n.t('ui.en17.17'));
    $('priceLine').classList.toggle('info', full || !!s.practice);
    put(
      'cost',
      s.practice ? i18n.t('ui.en17.18') : full ? (s.power === MAX_POWER ? i18n.t('ui.en17.19') : i18n.t('ui.en17.20')) : fmt(cost),
    );
    $('cost').classList.toggle('long', !full && cost >= 10000);
    $('power').title = s.practice ? i18n.t('ui.en17.21') : i18n.t('ui.en17.22');
    $('power').disabled = !s.practice && (full || cost > s.coins || sys.locked);
  }
  open(tab, focus) {
    const g = this.g,
      { main: s, net } = g;
    if (g.s.practice && tab !== 'menu') {
      if (tab === 'book') g.exit();
      else this.toast(i18n.t('ui.en17.23'));
      return;
    }
    if (g.busy || g.sys.locked) return;
    const pos = this.tab === tab ? $('content').scrollTop : 0;
    const openingArmory = tab === 'shop' && this.tab !== 'shop';
    this.tab = tab;
    $('shade').hidden = false;
    g.pause();
    if (openingArmory) g.audio.play('weaponPickup', .44);
    this.draw();
    put(
      'heading',
      tab === 'menu' ? i18n.t('ui.en17.24') : tab === 'shop' ? i18n.t('ui.en17.25') : i18n.t(uiTextKeys.get(tabs[tab])),
    );
    $('tabs').hidden = tab === 'menu';
    $('tabs').innerHTML = Object.entries(tabs)

      .map(
        ([k, v]) =>
          '<button class="' + (k === tab ? 'selected' : '') + '" data-tab="' + k + '">' + i18n.t(uiTextKeys.get(v)) + '</button>',
      )
      .join('');
    const wasMaster = mastered(s);
    $('panel').dataset.page = tab;
    let html = '';
    if (tab === 'shop') {
      const full = s.power >= cap(s);
      html = `<div class="boost"><b>Уровень: <strong class="power-level">${s.power}</strong></b><span>+10% урона · больше боезапас · быстрее перезарядка</span>
      <button data-action="up" class="gold" ${full || s.coins < price(s) ? 'disabled' : ''}>
      ${full ? (s.power === MAX_POWER ? i18n.t('ui.en17.19') : i18n.t('ui.en17.20')) : $('power').querySelector('svg').outerHTML + cash(price(s))}</button></div><div class="armory">`;
      for (const w of [...WEAPONS, ...(s.owned.includes('nuke')?[NUKE]:[]), ...(s.owned.includes('magnet')?[weaponById('magnet')]:[])]) {
        const owned = s.owned.includes(w.id),
          active = w.id === s.equipped,
          master = w.id === 'tank' && wasMaster;
        html += `<article id="card-${w.id}" class="tile ${master ? 'master' : ''} ${active ? 'using' : owned ? '' : 'later'}">
          <b${w.desc ? ' title="' + i18n.t('ability.' + w.id) + '"' : ''}>${master ? i18n.t('ui.en17.28') : weaponLabel(w)}</b>
          <div class="art">${pic(w.id)}</div>
          <small>${w.id==='nuke'?i18n.t('ui.en17.13'):(w.pellets > 1 ? '7 × ' : '')+fmt(Math.round(damage(s,w.id)*10)/10)+i18n.t('ui.en17.14')}</small>
          <button data-equip="${w.id}" class="${active ? 'chosen' : owned ? 'gold' : 'closed'}" ${active || !owned ? 'disabled' : ''}>${active ? i18n.t('ui.en17.29') : owned ? i18n.t('ui.en17.30') : '<svg><use href="#lock"/></svg>' + i18n.t('ui.en17.10') + w.level}</button></article>`;
      }
      html += '</div>';
    } else if (tab === 'book') {
      const p = progress(s);
      const stats = [
        [i18n.t('ui.en17.31'), p.wins, 25],
        [i18n.t('ui.en17.0'), p.items, WEAPONS.length],
        [i18n.t('ui.en17.1'), p.goals, 4],
      ];
      html = `<div class="summary"><div><b>${i18n.t('dynamic.progress', {percent:p.percent})}</b><div class="bar"><i style="width:${p.percent}%"></i></div></div>
        <div class="steps">${stats.map(([label, n, max]) => `<span>${label}<b>${n} / ${max}</b></span>`).join('')}</div></div>
        <div class="reward ${wasMaster ? 'won' : ''}">${pic('nuke')}<div><b>${wasMaster ? i18n.t('ui.en17.33') : i18n.t('ui.en17.34')}</b>
        ${wasMaster ? '' : '<p>Пройди 25 уровней, открой всё оружие и забери каждый из четырёх бонусов хотя бы раз.</p>'}</div>
        ${wasMaster ? '<button class="gold" data-equip="nuke">Выбрать</button>' : ''}</div>
        <h2>Пройденные бои</h2><p>Нажми на побеждённого моба для тренировки без наград.</p><div class="book">`;
      for (const m of MONSTERS) {
        if (m.stage === 25) {
          html += `<button class="premium-monster" data-practice="25" ${s.hasHerobrine ? '' : 'data-tab="store"'}><span>Херобрин</span>
            <img loading="lazy" src="${asset(MANIFEST[m.sprite].url)}" alt=""><span>Супернабор</span></button>`;
          continue;
        }
        const open = m.stage < s.kills || (magnetQA && m.stage === 0);
        html += `<button data-practice="${m.stage}" ${open ? '' : 'disabled'}><span>${m.stage === 25 ? i18n.t('ui.en17.40') : m.stage + 1}${m.boss ? i18n.t('ui.en17.41') : ''}</span>
          <img loading="lazy" src="${asset(MANIFEST[m.sprite].url)}" alt="">${m.stage === 25 ? (open ? monsterLabel(m) : i18n.t('ui.en17.42')) : m.stage > s.kills ? '???' : monsterLabel(m)}</button>`;
      }
      html += '</div>';
    } else if (tab === 'quests') {
      const goals = today(s, day(net.now()));
      const icons = [
        '<svg><use href="#gift"/></svg>',
        '<img src="' + asset(MANIFEST['mob-0'].url) + '" alt="">',
        '<svg viewBox="-48 -48 96 96" aria-hidden="true"><g transform="rotate(0)"><path d="M27.6 4.7 A28 28 0 0 1 4.7 27.6" fill="none" stroke="#321609" stroke-width="10"/><path d="M27.6 4.7 A28 28 0 0 1 4.7 27.6" fill="none" stroke="#fff6d8" stroke-width="8"/><path d="M27.6 4.7 A28 28 0 0 1 4.7 27.6" fill="none" stroke="#984011" stroke-width="5.5"/><path d="M-6 -43H6V-39L0 -33L-6 -39Z" fill="#984011" stroke="#fff6d8" stroke-width="2"/></g><g transform="rotate(90)"><path d="M27.6 4.7 A28 28 0 0 1 4.7 27.6" fill="none" stroke="#321609" stroke-width="10"/><path d="M27.6 4.7 A28 28 0 0 1 4.7 27.6" fill="none" stroke="#fff6d8" stroke-width="8"/><path d="M27.6 4.7 A28 28 0 0 1 4.7 27.6" fill="none" stroke="#984011" stroke-width="5.5"/><path d="M-6 -43H6V-39L0 -33L-6 -39Z" fill="#984011" stroke="#fff6d8" stroke-width="2"/></g><g transform="rotate(180)"><path d="M27.6 4.7 A28 28 0 0 1 4.7 27.6" fill="none" stroke="#321609" stroke-width="10"/><path d="M27.6 4.7 A28 28 0 0 1 4.7 27.6" fill="none" stroke="#fff6d8" stroke-width="8"/><path d="M27.6 4.7 A28 28 0 0 1 4.7 27.6" fill="none" stroke="#984011" stroke-width="5.5"/><path d="M-6 -43H6V-39L0 -33L-6 -39Z" fill="#984011" stroke="#fff6d8" stroke-width="2"/></g><g transform="rotate(270)"><path d="M27.6 4.7 A28 28 0 0 1 4.7 27.6" fill="none" stroke="#321609" stroke-width="10"/><path d="M27.6 4.7 A28 28 0 0 1 4.7 27.6" fill="none" stroke="#fff6d8" stroke-width="8"/><path d="M27.6 4.7 A28 28 0 0 1 4.7 27.6" fill="none" stroke="#984011" stroke-width="5.5"/><path d="M-6 -43H6V-39L0 -33L-6 -39Z" fill="#984011" stroke="#fff6d8" stroke-width="2"/></g><rect x="-4" y="-4" width="8" height="8" fill="#fff6d8"/><rect x="-3" y="-3" width="6" height="6" fill="#984011"/></svg>',
        pic('tap'),
      ];
      html =
        '<div class="row"><b>Бонусы дня</b><span>Обновление в 00:00 МСК</span></div><div class="tasks">' +
        [0,13,19,1,3,16,4,9,17,14,2,10,5,7,6,8,15,18,11,12]
          .map(
            i => { const q = goals[i]; return `<article class="tile ${q.ready && !q.got ? 'ready' : ''}"><b>${i18n.t('quest.' + i)}</b><div class="art">${icons[[0,1,2,3,1,1,1,2,2,3,3,0,0,1,1,1,2,2,2,3][i]]}</div>
        <small>${q.value} / ${q.goal}</small>
        <button class="${q.got ? 'chosen' : q.ready ? 'gold' : 'closed'}" data-claim="${i}" ${q.got || !q.ready ? 'disabled' : ''}>${q.got ? i18n.t('ui.en17.45') : cash(q.amount)}</button></article>`; },
          )
          .join('') +
        '</div>';
    } else if (tab === 'rating') {
      html = `<div class="row"><b>Твои очки</b><b>${fmt(score(s))}</b></div>
        <p>Победа приносит 100 очков, босс даёт ещё 250. За полный круг — 4 000 очков.</p>
        <div class="rating-switch"><button data-rating="all" class="${!this.weekly ? 'gold' : ''}">За всё время</button><button data-rating="week" class="${this.weekly ? 'gold' : ''}">За неделю</button></div><div class="row"><b>${this.weekly ? i18n.t('ui.en17.50') : i18n.t('ui.en17.51')}</b><b>${fmt(this.weekly ? Math.max(0,score(s)-s.extra.weekBase) : score(s))}</b></div><div id="leaders">Загружаем рейтинг…</div>`;
      const request = (this.ratingRead = (this.ratingRead || 0) + 1);
      net.top(this.weekly).then((data) => {
        const list = $('leaders');
        if (!list || request !== this.ratingRead) return;
        if (net.auth && data?.userRank > 0 && data.userRank <= 10 && !s.extra.ranked) { s.extra.ranked = true; g.save.write(s); this.draw(); }
        list.textContent = data?.entries?.length
          ? ''
          : data
            ? i18n.t('ui.en17.53')
            : net.sdk
              ? i18n.t('ui.en17.54')
              : i18n.t('ui.en17.55');
        if (net.auth && data?.userRank > 0) {
          const rank = document.createElement('p');
          rank.textContent = i18n.t('ui.en17.56') + fmt(data.userRank);
          list.append(rank);
        }
        for (const entry of data?.entries || []) {
          const row = document.createElement('div');
          row.className = 'row' + (entry.rank <= 3 ? ' podium' : '');
          const place = document.createElement('b'),
            name = document.createElement('span'),
            val = document.createElement('b');
          place.textContent = entry.rank;
          name.textContent = entry.player?.publicName || i18n.t('ui.en17.57');
          val.textContent = fmt(entry.score);
          row.append(place, name, val);
          list.append(row);
        }
      });
    } else if (tab === 'store') {
      const offers = [
        ['coins1500',i18n.t('ui.en17.58'),'coins-small',9],
        ['coins5000',i18n.t('ui.en17.59'),'coins-medium',29],
        ['coins10000',i18n.t('ui.en17.60'),'coins-large',69],
        ['noads',i18n.t('ui.en17.61'),'no-ads',49],
        [s.noAds && !s.superPack ? 'superupgrade' : 'superpack',i18n.t('ui.en17.39'),'',s.noAds && !s.superPack ? 50 : 99],
        ['noreload',i18n.t('ui.en17.62'),'infinity',19]
      ];
      const img = (path) => `<img src="${asset(path)}" alt="">`;
      const storeImg = (name) => img('assets/store/'+name+'.webp');
      html = '<div class="donation-grid">'+offers.map(([id,name,icon,price],i)=>{
        const product = net.catalog.find(p=>p.id===id);
        const owned = i===3 ? s.noAds : i===4 ? s.superPack : i===5 ? s.noReload : false;
        const art = i===4 ? '<div class="bundle-items"><div>'+img('assets/monsters/herobrine.webp')+'<small>Херобрин</small></div><strong>+</strong><div>'+storeImg('magnet')+'<small>Магнитная пушка</small></div><strong>+</strong><div>'+storeImg('no-ads')+'<small>Без рекламы навсегда</small></div></div>' : '<div class="art donation-art">'+(i===5?img('assets/special/minigun.webp'):'')+storeImg(icon)+'</div>';
        return `<article class="tile donation-card ${i===4?'donation-bundle':''} ${i===5?'donation-reload':''}"><b>${name}${i===5?'<br>Без перезарядки':''}</b>${art}<button class="gold" ${product&&!owned?'data-pay="'+id+'"':'disabled'}>${owned?i18n.t('ui.en17.65'):product?String(product.price).replace(/[&<>]/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[ch])):i18n.t('ui.en17.66')}</button></article>`;
      }).join('')+'</div>';
      if (net.sdk?.adv?.showRewardedVideo)
        html +=
          '<div class="row"><b>Бонус за видео</b><button data-action="ad" class="gold">Смотреть • ' +
          cash(prize(s)) +
          '</button></div>';
    } else {
      html =
        '<div class="center"><h2>Как играть</h2><p>Нажми на моба или удерживай для серии ударов. Попади в кольцо, когда появятся четыре пульсирующие метки, чтобы прервать атаку. При потере всех ОЗ герой отдыхает 1,6 секунды.</p><p>Выбери оружие на панели. Нажми на патроны для перезарядки. Каждое улучшение даёт +10% урона всему арсеналу, увеличивает скорострельность до +50%, запас патронов и сокращает перезарядку до установленных пределов. За каждый бой доступны два новых улучшения до предела силы. Новое оружие открывается бесплатно.</p><p>На клавиатуре — 1–9, R и Esc.</p><p>' +
        (g.save.local ? i18n.t('ui.en17.73') : i18n.t('ui.en17.74')) +
        '</p><button class="gold play" data-action="resume">Продолжить</button></div>';
    }
    $('content').innerHTML = html;
    localizeUiTree($('content'));
    $('content').scrollTop = pos;
    document.querySelectorAll('.yan').forEach((el, i) => {
      if (net.catalog[i]?.icon) el.src = net.catalog[i].icon;
      else el.replaceWith(document.createTextNode(i18n.t('ui.en17.96')));
    });
    if (focus) {
      const card = $('card-' + focus);
      if (card) {
        card.scrollIntoView({ block: 'nearest' });
        card.classList.add('focus');
      }
    } else if (tab === 'shop' && !pos) $('content').scrollTop = 0;
  }
  close() {
    if (this.g.busy) return;
    this.tab = '';
    $('shade').hidden = true;
    this.g.pause();
  }
}

return {UI,$,localizeUiTree};})();
const m20=(()=>{
const board = 'mvm_points_v3';
const cloudKey = 'mvm3_progress';
const products = { coins1500: 1500, coins5000: 5000, coins10000: 10000, noads: 0, superpack: 0, superupgrade: 0, noreload: 0, mvm3_coins_250: 250, mvm3_coins_1500: 1500, mvm3_coins_5000: 5000, mvm3_coins_10000: 10000, mvm3_no_ads: 0, mvm3_superpack: 0, mvm3_no_reload: 0 };

return {board,cloudKey,products};})();
const m19=(()=>{
const { board, cloudKey, products }=m20;
const {score}=m9;
const limit = (promise, ms = 4500) =>
  Promise.race([promise, new Promise((_, fail) => setTimeout(() => fail(new Error('timeout')), ms))]);
class YandexServices {
  constructor() {
    this.uid = 'local';
    this.lang = 'ru';
    this.catalog = [];
    this.cloud = false;
    this.paused = false;
    this.pending = 0;
    this.posted = 0;
  }
  now() {
    return Math.floor(this.sdk?.serverTime?.() || Date.now());
  }
  async init(pause) {
    this.lang = applyGameLanguage();
    try {
      if (!window.YaGames) {
        if (location.hostname.endsWith('.github.io') || globalThis.__pack || ['localhost', '127.0.0.1', ''].includes(location.hostname)) return;
        await limit(
          new Promise((ok, fail) => {
            const t = document.createElement('script');
            t.src = '/sdk.js';
            t.onload = ok;
            t.onerror = fail;
            document.head.append(t);
          }),
        );
      }
      const sdk = (this.sdk = await limit(window.YaGames.init()));
      this.lang = applyGameLanguage(sdk.environment?.i18n?.lang);
      for (const name of ['game_api_pause', 'game_api_resume'])
        sdk.on?.(name, () => {
          this.paused = name === 'game_api_pause';
          pause();
        });
      this.player = await limit(sdk.getPlayer());
      const id = this.player.getUniqueID();
      if (!id) return;
      this.uid = 'ya-' + id;
      this.auth = this.player.isAuthorized();
      const data = await limit(this.player.getData([cloudKey, 'mvm2_sdk9_progress']));
      this.remote = data[cloudKey];
      this.old = data.mvm2_sdk9_progress;
      this.cloud = true;
    } catch {}
  }
  ready() {
    if (this.readySent || !this.sdk?.features?.LoadingAPI?.ready) return;
    try {
      this.sdk.features.LoadingAPI.ready();
      this.readySent = true;
    } catch {}
  }
  gameplay(on) {
    if (this.playing === on) return;
    if (!this.sdk) return;
    try {
      this.sdk.features?.GameplayAPI?.[on ? 'start' : 'stop']();
      this.playing = on;
    } catch {}
  }
  push(data) {
    return this.player.setData({ [cloudKey]: data }, true);
  }
  async submitWeekly(s) {
    if (!this.auth || !this.sdk?.leaderboards || !s.extra) return;
    const value = Math.max(0, score(s) - s.extra.weekBase), key = s.extra.week + ':' + value;
    if (this.weekPosted === key || this.weekSending) return;
    this.weekSending = true;
    try { if (await this.sdk.isAvailableMethod('leaderboards.setScore')) { await limit(this.sdk.leaderboards.setScore('mvm_weekly', value)); this.weekPosted = key; if(this.readCache) delete this.readCache.weekly; } } catch {} finally { this.weekSending = false; }
  }
  submit(points) {
    if (!this.auth || !this.sdk?.leaderboards || points <= this.posted) return;
    this.pending = Math.max(this.pending, points);
    if (this.sending) return;
    this.sending = true;
    setTimeout(
      async () => {
        const value = this.pending;
        try {
          if (await this.sdk.isAvailableMethod('leaderboards.setScore')) {
            await this.sdk.leaderboards.setScore(board, value);
            this.posted = value;
            this.readCache = {};
          }
        } catch {}
        this.sending = false;
        if (this.pending > value) this.submit(this.pending);
      },
      Math.max(0, 1100 - (Date.now() - (this.sent || 0))),
    );
    this.sent = Math.max(Date.now(), (this.sent || 0) + 1100);
  }
  async top(weekly = false) {
    if (!this.sdk?.leaderboards) return null;
    const key = weekly ? "weekly" : "all";
    this.readCache ??= {};
    if (Date.now() - (this.readCache[key]?.time || 0) < 16000) return this.readCache[key].data;
    try {
      const data = await limit(
        this.sdk.leaderboards.getEntries(weekly ? "mvm_weekly" : board, {
          includeUser: !!this.auth,
          quantityAround: 2,
          quantityTop: 10,
        }),
      );
      this.readCache[key] = {time:Date.now(),data}; return data;
    } catch {
      return null;
    }
  }
  async store(s, save) {
    if (!this.cloud || !this.auth || !this.sdk?.getPayments) return;
    try {
      this.pay = await limit(this.sdk.getPayments({ signed: false }));
      // Recovery failures must not prevent the catalog from loading.
      if (!this.busy) {
        this.busy = true;
        try {
          const pending = await limit(this.pay.getPurchases());
          const seen = new Set();
          for (const p of Array.isArray(pending) ? pending : []) {
            if (!p || !Object.hasOwn(products, p.productID) ||
                typeof p.purchaseToken !== 'string' || !p.purchaseToken || seen.has(p.purchaseToken)) continue;
            seen.add(p.purchaseToken);
            try { await this.grant(s, save, p); } catch (error) {
              console.warn('Purchase recovery failed; will retry on next store initialization');
            }
          }
        } catch (error) {
          console.warn('Purchase list unavailable; will retry on next store initialization');
        } finally { this.busy = false; }
      }
      const list = await limit(this.pay.getCatalog());
      this.catalog = list
        .filter((p) => Object.hasOwn(products, p.id) && typeof p.price === 'string' && p.price.trim())
        .map((p) => ({
          id: p.id,
          amount: products[p.id],
          price: p.price,
          icon: p.getPriceCurrencyImage?.('small'),
        }));
    } catch {}
  }
  async grant(s, save, p) {
    const token = p.purchaseToken;
    if (typeof token !== 'string' || !token || !Object.hasOwn(products, p.productID) || !this.cloud)
      return false;
    if (!s.tokens.includes(token)) {
      s.tokens.push(token);
      s.coins += products[p.productID];
      if ((p.productID === "mvm3_no_ads" || p.productID === "noads")) s.noAds = true;
      if ((p.productID === "mvm3_no_reload" || p.productID === "noreload")) s.noReload = true;
      if ((p.productID === "mvm3_superpack" || p.productID === "superpack" || p.productID === "superupgrade")) {
        s.superPack = s.noAds = s.hasHerobrine = true;
        if (!s.owned.includes("magnet")) s.owned.push("magnet");
      }
    }
    // Never consume an unconfirmed purchase, including after a timeout.
    if (!this.cloud || !(await limit(save.write(s, true), 10000))) return false;
    await limit(this.pay.consumePurchase(token), 10000);
    return true;
  }
  async buy(id, s, save) {
    if (!this.cloud || !this.auth || !this.pay || !this.catalog.some((p) => p.id === id) || this.busy || ((id==='mvm3_no_ads' || id==='noads') && s.noAds) || ((id==='mvm3_no_reload' || id==='noreload') && s.noReload) || ((id==='mvm3_superpack' || id==='superpack' || id==='superupgrade') && s.superPack) || (id==='superupgrade' && !s.noAds) || (id==='superpack' && s.noAds)) return false;
    this.busy = true;
    try {
      const purchase = await this.pay.purchase({ id });
      if (!purchase || purchase.productID !== id || !purchase.purchaseToken) return false;
      return await this.grant(s, save, purchase);
    } catch {
      return false;
    } finally {
      this.busy = false;
    }
  }
  commercial(close) {
    let done=false;
    const finish=()=>{if(!done){done=true;close();}};
    try {
      if(!this.sdk?.adv?.showFullscreenAdv) return finish();
      this.sdk.adv.showFullscreenAdv({callbacks:{onClose:finish,onError:finish,onOffline:finish}});
    } catch { finish(); }
  }
  reward(award, close) {
    let done = false,
      got = false;
    const finish = () => {
      if (!done) {
        done = true;
        close(got);
      }
    };
    try {
      this.sdk.adv.showRewardedVideo({
        callbacks: {
          onRewarded: () => {
            if (!done && !got) {
              got = true;
              award();
            }
          },
          onClose: finish,
          onError: finish,
          onOffline: finish,
        },
      });
    } catch {
      finish();
    }
  }
}

return {YandexServices};})();
const m0=(()=>{
const { BURST, FPS }=m1;
const { AssetLoader }=m2;
const { AudioBus }=m6;
const { SaveManager }=m7;
const { day, today, claim, upgrade, equip, mastered }=m8;
const { stageOf, maxHP, score, prize }=m9;
const { monsterAt }=m4;
const { minerAtStage }=m10;
const { WeaponSystem }=m11;
const { WEAPONS, weaponById, NUKE }=m5;
const { SceneRenderer }=m14;
const { UI, $, localizeUiTree }=m18;
const { YandexServices }=m19;

const net = new YandexServices(),
  assets = new AssetLoader(),
  audio = new AudioBus(),
  canvas = $('scene');
const render = new SceneRenderer(canvas, assets),
  save = new SaveManager(net);
const pointers = new Map();
let
  last = 0,
  acc = 0,
  transition = 0,
  hud = 0,
  autosave = 0,
  blurred = false;
const g = { net, assets, audio, save, busy: true, paused: true, pause, exit: () => switchMode(-1) };
const ui = new UI(g),
  sys = (g.sys = render.weaponSystem = new WeaponSystem(render, audio, killed));
function pause() {
  const paused = !!(!g.started || g.busy || g.defeated || g.s?.hero <= 0 || net.paused || blurred || document.hidden || ui.tab);
  if (paused) {
    pointers.clear();
    sys.release();
    audio.stop(!!ui.tab && !g.busy && !net.paused && !blurred && !document.hidden);
    if (g.main) save.write(g.main);
  }
  g.paused = paused;
  audio.setMusicAllowed(!paused);
  net.gameplay(!paused);
  last = 0;
  acc = 0;
}
function persist(cloud = true) {
  if (g.main) save.write(g.main, cloud);
}
function killed() {
  transition = Math.max(2, BURST.length / FPS + 0.045, render.nukeFx ? 2.2 : 0);
  audio.defeat();
  if (!g.s.practice) {
    persist();
    net.submit(score(g.s));
    net.submitWeekly(g.s);
  }
}
function preload(i) {
  return Promise.all([
    assets.loadScene(monsterAt(i)),
    assets.load(minerAtStage(i).sprite),
    assets.load('april-pop'),
  ]);
}
async function loadStage() {
  const s = g.s,
    i = s.secretBoss ? 25 : stageOf(s.kills);
  const [scene, miner] = await preload(i);
  if (scene.failed.length || !miner) await preload(i);
  const weapon = await assets.loadWeapon(s.equipped);
  if (!weapon || (Array.isArray(weapon) && !weapon[0])) {
    s.equipped = 'tap';
    await assets.loadWeapon('tap');
  }
  g.stage = i;
  sys.s = s;
  sys.start();
  render._stage = -1;
  render.nukeFx = null;

  audio.scene(i);
  audio.warm(s.equipped);
  assets.releaseDistantScenes(i);
  if (g.started) assets.prefetch(monsterAt((i + 1) % 25));
  assets.load(minerAtStage((i + 1) % 25).sprite);
  ui.draw();
  render.resize();
  render.render({ ...s, stage: i });
  if (sys.held) sys.aim = render.center;
  transition = 0;
}
async function advance() {
  transition = -1;
  const practice = g.s.practice;
  if (practice) g.s = g.main;
  await loadStage();
  last = 0;
  if (!practice && g.s.kills < 25) {
    const newly = WEAPONS.find((w) => w.level === g.stage + 1);
    if (newly) {

      document
        .querySelector('#dock [data-equip="' + newly.id + '"]')
        ?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      audio.warm(newly.id);
      assets.loadWeapon(newly.id);
    }
  }
  if (practice) ui.open('book');
  else if (g.stage && !g.main.noAds && net.sdk?.adv?.showFullscreenAdv && g.s.kills % 5 === 0 && Date.now()-(g.lastAd || g.startedAt || Date.now())>=180000) {
    g.busy=true; pause(); g.lastAd=Date.now();
    net.commercial(()=>{g.busy=false; pause();});
  }
}
async function switchMode(i) {
  if (g.busy || sys.locked || (i === 25 ? !g.main.hasHerobrine : i >= Math.min(g.main.kills, 25) && !(magnetQA && i === 0))) return;
  g.busy = true;
  pause();
  g.s = g.main;
  if (i >= 0)
    g.s = {
      ...JSON.parse(JSON.stringify(g.main)),
      kills: i === 25 ? g.main.kills : i,
      secretBoss: i === 25,
      secretMaxHP: i === 25 ? Math.max(maxHP(24)*2, maxHP(g.main.kills)*2) : 0,
      hp: i === 25 ? Math.max(maxHP(24)*2, maxHP(g.main.kills)*2) : maxHP(i),
      hero: 100,
      practice: true,
      masterPractice: mastered(g.main),
    };
  if (magnetQA && g.s.practice && !g.s.owned.includes('magnet')) g.s.owned.push('magnet');
  await loadStage();
  g.busy = false;
  ui.close();
}
let switchToken = 0;
async function choose(id) {
  if (g.busy || sys.locked) return;
  const s = g.s;
  if (!s.owned.includes(id) && ui.tab !== 'shop') {
    ui.open('shop', id);
    return;
  }
  const token = ++switchToken;
  audio.warm(id);
  const loaded = await assets.loadWeapon(id);
  if (token !== switchToken || g.s !== s || g.busy || sys.locked) return;
  if (!loaded || (Array.isArray(loaded) && !loaded[0])) {
    ui.toast(i18n.t('ui.en17.76'));
    return;
  }
  if (!equip(s, id)) return;
  sys.release();
  pointers.clear();
  sys.kick = 0;

  ui.close();
  audio.play('weaponPickup', .44);
  ui.draw();
  persist(false);
}
function power() {
  if (g.s.practice) {
    g.exit();
    return;
  }
  const oldPower = g.s.power;
  if (sys.locked || !upgrade(g.s)) return;
  for (const [id, slot] of Object.entries(sys.slots)) {
    const before = weaponById(id, oldPower), after = weaponById(id, g.s.power);
    if (!slot.loading) slot.ammo += after.magazine - before.magazine;
    else { slot.loading *= after.reload / before.reload; slot.reloadTotal = after.reload; }
  }
  audio.play('buy');
  persist(false);
  ui.draw();
  if (ui.tab) ui.open(ui.tab);
}
function showDefeat() {
  if (g.defeated || !g.s || g.s.practice) return;
  g.defeated = true;
  pause();
  ui.draw();
  const dialog = document.createElement('dialog');
  dialog.id = 'defeat-dialog';
  dialog.setAttribute('aria-labelledby', 'defeat-title');
  dialog.innerHTML = `<h2 id="defeat-title">Вы проиграли</h2>
    <button id="defeat-revive" disabled>Продолжить за рекламу</button>
    <button id="defeat-restart">Начать с первого уровня</button>
    <p class="defeat-preserved">Ваши покупки, монеты и улучшения сохранятся</p>`;
  localizeUiTree(dialog);
  const revive = dialog.querySelector('#defeat-revive');
  const restart = dialog.querySelector('#defeat-restart');
  const status = document.createElement('p');
  status.setAttribute('role', 'status');
  dialog.append(status);
  const available = typeof net.sdk?.adv?.showRewardedVideo === 'function';
  revive.disabled = !available;
  let pending = false;
  revive.addEventListener('click', () => {
    if (pending || !g.defeated || !available) return;
    pending = true;
    revive.disabled = true;
    restart.disabled = true;
    status.textContent = i18n.t('ui.en17.81');
    const state = g.s;
    const finish = rewarded => {
      if (!pending) return;
      pending = false;
      if (!g.defeated || g.s !== state || !dialog.isConnected) return;
      if (!rewarded) {
        revive.disabled = false;
        restart.disabled = false;
        status.textContent = i18n.t('ui.en17.82');
        return;
      }
      state.hero = 100;
      g.defeated = false;
      dialog.close();
      dialog.remove();
      persist();
      ui.draw();
      pause();
    };
    try { net.reward(() => {}, finish); }
    catch { finish(false); }
  });
  restart.addEventListener('click', async () => {
    if (pending || !g.defeated || g.busy || g.s !== g.main) return;
    pending = true;
    restart.disabled = revive.disabled = true;
    const state = g.main;
    const previous = { kills: state.kills, hp: state.hp, hero: state.hero, remainder: state.remainder, runEpoch: state.runEpoch || 0 };
    g.busy = true;
    ++switchToken;
    try {
      state.bestKills = Math.max(state.bestKills || 0, state.kills);
      Object.assign(state, { kills: 0, hp: maxHP(0), hero: 100, remainder: 0, runEpoch: Math.max((state.runEpoch || 0) + 1, state.stamp + 1, net.now()) });
      await loadStage();
      g.defeated = false;
      dialog.close();
      dialog.remove();
      persist();
    } catch (error) {
      Object.assign(state, previous);
      status.textContent = i18n.t('ui.en17.83');
      console.warn('Restart failed', error);
      restart.disabled = false;
      revive.disabled = !available;
    } finally {
      pending = false;
      g.busy = false;
      pause();
    }
  });
  dialog.addEventListener('cancel', e => e.preventDefault());
  document.body.append(dialog);
  dialog.showModal();
}
const diagnostics = (() => {
  if (!['localhost', '127.0.0.1', ''].includes(location.hostname) || new URLSearchParams(location.search).get('debug') !== '1') return null;
  let frames = 0, since = performance.now(), fps = 0, errors = 0;
  const panel = document.createElement('pre');
  panel.setAttribute('aria-hidden', 'true');
  panel.style.cssText = 'position:fixed;top:4px;left:4px;z-index:9999;pointer-events:none;background:#111d;color:#fff;padding:6px;margin:0;font:11px monospace;white-space:pre-wrap;max-width:95vw';
  document.body.append(panel);
  window.addEventListener('error', () => errors++);
  window.addEventListener('unhandledrejection', () => errors++);
  return t => {
    frames++;
    if (t - since < 1000) return;
    fps = Math.round(frames * 1000 / (t - since)); frames = 0; since = t;
    panel.textContent = `DEBUG | FPS ${fps} | errors ${errors}\n` +
      `paused ${g.paused} | busy ${g.busy} | defeated ${!!g.defeated}\n` +
      `particles ${render.particles.length} | effects ${render.specialFx.length} | bullets ${sys.bullets.length}\n` +
      `audio nodes ${audio.nodes.size} | SDK ${!!net.sdk} | cloud ${!!net.cloud}\n` +
      `save blocked ${!!save.recoveryBlocked} | canvas ${canvas.width}x${canvas.height}`;
  };
})();
function tick(t) {
  requestAnimationFrame(tick);
  if (diagnostics) diagnostics(t);
  if (g.started && !g.busy && !net.paused && !blurred && !document.hidden && g.s && !g.s.practice && g.s.hero <= 0) { showDefeat(); return; }
  if (g.paused || transition < 0) {
    last = 0;
    return;
  }
  const dt = last ? Math.min(0.25, (t - last) / 1000) : 0;
  last = t;
  acc += dt;
  hud += dt;
  autosave += dt;
  if (autosave >= 0.6) {
    today(g.main, day(net.now()));
    persist(false);
    autosave = 0;
  }
  const step = 1 / 120;
  while (acc >= step) {
    acc -= step;
    if (sys.locked) {
      sys.updateDebris(step);
      transition -= step;
      if (transition <= 0) {
        advance();
        acc = 0;
        return;
      }
    } else sys.update(step);
    if (!g.s.practice && g.s.hero <= 0) { showDefeat(); return; }
    render.update(step);
  }
  audio.warning(sys.alertTime);
  render.render({ hp: sys.locked ? 0 : g.s.hp, stage: g.stage, equipped: g.s.equipped });
  if (hud > 0.05) {
    ui.draw();
    hud = 0;
  }
}
function point(e) {
  return { x: e.clientX, y: e.clientY };
}
function wire() {
  document.addEventListener('contextmenu', (e) => e.preventDefault());
  document.addEventListener(
    'pointerdown',
    () => {
      if (g.started && !g.busy && !g.defeated && !net.paused && !blurred && !document.hidden) audio.unlock();
    },
    { capture: true },
  );
  canvas.onpointerdown = (e) => {
    if (e.button !== 0 || g.paused || sys.locked || pointers.has(e.pointerId)) return;
    e.preventDefault();
    const p = point(e);
    if (!sys.aimAllowed(p)) return;
    pointers.set(e.pointerId, p);
    canvas.setPointerCapture(e.pointerId);
    sys.press(p);
  };
  canvas.onpointermove = (e) => {
    if (g.paused) return;
    if (pointers.has(e.pointerId)) { pointers.set(e.pointerId, point(e)); sys.aim = point(e); }
    else if (!pointers.size && e.pointerType === 'mouse') sys.aim = point(e);
  };
  function endPointer(e, cancel) {
    if (!pointers.delete(e.pointerId)) return;
    if (!pointers.size) { if(cancel) sys.release(); else sys.lift(); }
    else sys.aim = Array.from(pointers.values()).at(-1);
  }
  canvas.onpointerup = e => endPointer(e, false);
  canvas.onpointercancel = canvas.onlostpointercapture = e => endPointer(e, true);
  window.onkeydown = (e) => {
    if (e.repeat || !g.started || g.busy || g.defeated || net.paused || blurred || document.hidden) return;
    audio.unlock();
    if (e.key === 'Escape') {
      ui.tab ? ui.close() : ui.open('menu');
      return;
    }
    if (g.paused) return;
    if (e.code === 'KeyR') sys.reload();
    if (/^[1-9]$/.test(e.key)) choose(WEAPONS[Number(e.key) - 1].id);
  };
  document.onclick = async (e) => {
    if (!g.started || g.busy || g.defeated || net.paused || blurred || document.hidden) return;
    const b = e.target.closest('button');
    if (e.target === $('shade')) return ui.close();
    if (!b || b.disabled || (ui.tab && !$('shade').contains(b))) return;
    const { tab, equip: id, claim: index, action, practice, pay } = b.dataset;
    audio.unlock();
    if (index === undefined && tab !== 'shop' && !id && b.id !== 'power' && action !== 'up' && b.id !== 'ammo') audio.play('menuClick', .45);
    if (b.dataset.rating) { ui.weekly = b.dataset.rating === "week"; return ui.open("rating"); }
    if (tab) return ui.open(b.matches('.top .money') && net.catalog.length ? 'store' : tab);
    if (id) return choose(id);
    if (b.id === 'close' || action === 'resume') {
      switchToken++;
      return ui.close();
    }
    if (b.id === 'power' || action === 'up') return power();
    if (b.id === 'ammo') {
      if (!sys.locked) sys.reload();
      return;
    }
    if (index !== undefined) {
      const wasMaster = mastered(g.main);
      const amount = claim(g.main, +index, day(net.now()));
      if (amount) {
        audio.play('buy');
        persist();
        ui.open('quests');
        ui.toast(!wasMaster && mastered(g.main) ? i18n.t('ui.en17.84') : '+' + amount + i18n.t('ui.en17.85'));
      }
      return;
    }
    if (practice !== undefined) return switchMode(+practice);
    if (action === 'ad') {
      g.busy = true;
      pause();
      const value = prize(g.main);
      net.reward(
        () => {
          g.main.coins += value;
          persist();
        },
        (ok) => {
          g.busy = false;
          ui.open('store');
          ui.toast(ok ? '+' + value + i18n.t('ui.en17.85') : i18n.t('ui.en17.86'));
        },
      );
    }
    if (pay) {
      g.busy = true;
      pause();
      const ok = await net.buy(pay, g.main, save);
      g.busy = false;
      ui.open('store');
      if (ok && g.s.practice) {
        g.s.noAds = g.main.noAds; g.s.noReload = g.main.noReload; g.s.superPack = g.main.superPack; g.s.hasHerobrine = g.main.hasHerobrine;
        if (g.main.owned.includes('magnet') && !g.s.owned.includes('magnet')) g.s.owned.push('magnet');
      }
      ui.toast(ok ? i18n.t('ui.en17.87') : i18n.t('ui.en17.88'));
    }
  };
  window.onresize = () => {
    render.resize();
    if (!g.s || !Number.isInteger(g.stage)) return;
    $('dock').querySelector('.selected')?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    render.render({ hp: sys.locked ? 0 : g.s.hp, stage: g.stage, equipped: g.s.equipped });
    if (sys.held) sys.aim = render.center;
  };
  window.onblur = () => {
    blurred = true;
    pause();
  };
  window.onfocus = () => {
    blurred = false;
    pause();
  };
  document.onvisibilitychange = () => {
    if (!document.hidden) blurred = false;
    pause();
    if (document.hidden) persist();
  };
  window.onpagehide = () => {
    blurred = true;
    pause();
    persist();
  };
  window.onpageshow = () => {
    blurred = false;
    pause();
  };
}
function splashProgress(value) {
  $('splash-percent').textContent = value + '%';
  $('splash-progress').value = value;
}
async function boot() {
  const fontsReady = Promise.race([document.fonts?.ready || Promise.resolve(), new Promise(r => setTimeout(r, 2000))]);
  preload(0);
  assets.loadWeapon('tap');
  splashProgress(10);
  await net.init(pause);
  localizeUiTree(document.body);
  splashProgress(35);
  g.s = g.main = m8.unlock(await save.load());
  audio.setEnabled(g.main.sound);
  splashProgress(55);

  today(g.main, day(net.now()));
  await Promise.all([loadStage(), fontsReady]);
  splashProgress(85);
  render.resize();
  persist(false);
  wire();
  splashProgress(100);
  $('splash').hidden = true;
  g.started = true;
  g.startedAt = Date.now();
  setTimeout(() => {
    assets.prefetch(monsterAt((g.stage + 1) % 25));
    audio.prepare();
    audio.warm(g.s.equipped);
  }, 80);
  g.busy = false;
  requestAnimationFrame(tick);
  net.ready();
  pause();
  if (save.migrated) ui.toast(i18n.t('ui.en17.92'));
  else if (net.sdk && !net.cloud) ui.toast(i18n.t('ui.en17.93'));
  net.submit(score(g.main));
  net.submitWeekly(g.main);
  net.store(g.main, save).then(() => {
    if (ui.tab && !g.busy) ui.open(ui.tab);
  });
  setInterval(() => persist(), 20000);
}
boot().catch((err) => {
  console.error(err);
  const status = $('splash').querySelector('span');
  status.hidden = false;
  status.textContent = i18n.t('ui.en17.94') + (err?.message || String(err));
});

return {};})();
})();
