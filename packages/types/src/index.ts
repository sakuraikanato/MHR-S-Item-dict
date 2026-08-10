export type GameVersion = "rise" | "sunbreak";

export type MediaType = "hitzone" | "weakness" | "drop";

export interface ItemCategory {
  id: number;
  name: string;
  slug: string;
  parentId: number | null;
  displayOrder: number;
  isVisible: boolean;
}

export interface ItemAcquisition {
  id: number;
  itemId: number;
  gameVersion: GameVersion;
  sourceType: string;
  sourceName: string;
  rank: string;
  method: string;
  condition: string;
  quantity: string;
  probability: string;
  notes: string;
}

export interface Item {
  id: number;
  slug: string;
  name: string;
  reading: string;
  description: string;
  categoryId: number;
  rarity: number;
  iconUrl: string;
  gameVersion: GameVersion;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export interface MonsterCategory {
  id: number;
  name: string;
  slug: string;
  parentId: number | null;
  displayOrder: number;
  isVisible: boolean;
}

export interface MonsterMedia {
  id: number;
  monsterId: number;
  gameVersion: GameVersion;
  mediaType: MediaType;
  imageUrl: string;
  altText: string;
  caption: string;
  displayOrder: number;
}

export interface Monster {
  id: number;
  slug: string;
  name: string;
  reading: string;
  description: string;
  categoryId: number;
  gameVersion: GameVersion;
  createdAt: string;
  updatedAt: string;
}

const makeSvgDataUrl = (label: string, accent: string, background: string) => {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" role="img" aria-label="${label}">
      <rect width="256" height="256" rx="28" fill="${background}" />
      <rect x="20" y="20" width="216" height="216" rx="20" fill="none" stroke="${accent}" stroke-width="8" stroke-dasharray="14 10" />
      <text x="128" y="132" fill="${accent}" font-size="24" font-family="Arial, Helvetica, sans-serif" text-anchor="middle">${label}</text>
    </svg>
  `.trim();

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
};

export const itemCategories: ItemCategory[] = [
  { id: 1, name: "モンスター素材", slug: "monster-material", parentId: null, displayOrder: 1, isVisible: true },
  { id: 2, name: "飛竜種素材", slug: "flying-wyvern", parentId: 1, displayOrder: 1, isVisible: true },
  { id: 3, name: "海竜種素材", slug: "marine-wyvern", parentId: 1, displayOrder: 2, isVisible: true },
  { id: 4, name: "古龍素材", slug: "elder-dragon", parentId: 1, displayOrder: 3, isVisible: true },
  { id: 5, name: "鉱石", slug: "ore", parentId: null, displayOrder: 2, isVisible: true },
  { id: 6, name: "骨", slug: "bone", parentId: null, displayOrder: 3, isVisible: true },
  { id: 7, name: "虫", slug: "bug", parentId: null, displayOrder: 4, isVisible: true },
  { id: 8, name: "植物", slug: "plant", parentId: null, displayOrder: 5, isVisible: true },
  { id: 9, name: "魚", slug: "fish", parentId: null, displayOrder: 6, isVisible: true },
  { id: 10, name: "その他", slug: "other", parentId: null, displayOrder: 7, isVisible: true },
];

export const items: Item[] = [
  {
    id: 1,
    slug: "fire-scale",
    name: "火竜の鱗",
    reading: "かりゅうのうろこ",
    description: "リオレウスなど火竜種から得られる硬質の鱗。武具の強化素材として扱われる。",
    categoryId: 2,
    rarity: 4,
    iconUrl: makeSvgDataUrl("火竜", "#f97316", "#1f1308"),
    gameVersion: "sunbreak",
    notes: "飛竜種素材の代表例。",
    createdAt: "2026-01-01T09:00:00.000Z",
    updatedAt: "2026-01-20T12:00:00.000Z",
  },
  {
    id: 2,
    slug: "ruby-shell",
    name: "火竜の甲殻",
    reading: "かりゅうのこうかく",
    description: "厚く硬い甲殻。加工のしやすさと防御性能の両立に使われる。",
    categoryId: 2,
    rarity: 5,
    iconUrl: makeSvgDataUrl("甲殻", "#fb7185", "#24090f"),
    gameVersion: "sunbreak",
    notes: "上位素材。",
    createdAt: "2026-01-02T09:00:00.000Z",
    updatedAt: "2026-01-21T12:00:00.000Z",
  },
  {
    id: 3,
    slug: "water-fang",
    name: "水獣の爪",
    reading: "すいじゅうのつめ",
    description: "水辺を泳ぐ大型種から切り出される鋭い爪。",
    categoryId: 3,
    rarity: 4,
    iconUrl: makeSvgDataUrl("水獣", "#38bdf8", "#061723"),
    gameVersion: "rise",
    notes: "素材集約のサンプル。",
    createdAt: "2026-01-03T09:00:00.000Z",
    updatedAt: "2026-01-22T12:00:00.000Z",
  },
  {
    id: 4,
    slug: "earth-crystal",
    name: "大地の結晶",
    reading: "だいちのけっしょう",
    description: "地下深くで生成される結晶。鉱石系の定番素材。",
    categoryId: 5,
    rarity: 3,
    iconUrl: makeSvgDataUrl("結晶", "#fde68a", "#201a08"),
    gameVersion: "rise",
    notes: "素材名検索の例。",
    createdAt: "2026-01-04T09:00:00.000Z",
    updatedAt: "2026-01-23T12:00:00.000Z",
  },
  {
    id: 5,
    slug: "iron-ore",
    name: "鉄鉱石",
    reading: "てっこうせき",
    description: "加工の起点になる鉱石。序盤の装備に多く使われる。",
    categoryId: 5,
    rarity: 1,
    iconUrl: makeSvgDataUrl("鉄鉱", "#d4d4d8", "#111111"),
    gameVersion: "rise",
    notes: "最も検索頻度の高い素材の一つ。",
    createdAt: "2026-01-05T09:00:00.000Z",
    updatedAt: "2026-01-24T12:00:00.000Z",
  },
  {
    id: 6,
    slug: "monster-bone-s",
    name: "モンスターの骨",
    reading: "もんすたーのほね",
    description: "多様な骨素材の基盤。大型小型を問わず採集対象になる。",
    categoryId: 6,
    rarity: 2,
    iconUrl: makeSvgDataUrl("骨", "#f5d0a9", "#1f120d"),
    gameVersion: "sunbreak",
    notes: "説明と入手方法を分離できるサンプル。",
    createdAt: "2026-01-06T09:00:00.000Z",
    updatedAt: "2026-01-25T12:00:00.000Z",
  },
  {
    id: 7,
    slug: "parashroom",
    name: "毒テングダケ",
    reading: "どくてんぐだけ",
    description: "毒性のあるキノコ。調合素材としても危険物としても扱われる。",
    categoryId: 8,
    rarity: 2,
    iconUrl: makeSvgDataUrl("毒茸", "#a78bfa", "#120b1f"),
    gameVersion: "rise",
    notes: "植物カテゴリのサンプル。",
    createdAt: "2026-01-07T09:00:00.000Z",
    updatedAt: "2026-01-26T12:00:00.000Z",
  },
  {
    id: 8,
    slug: "sunfish",
    name: "カジキマグロ",
    reading: "かじきまぐろ",
    description: "調理や交易で使われる大型魚。",
    categoryId: 9,
    rarity: 2,
    iconUrl: makeSvgDataUrl("魚", "#22d3ee", "#06131a"),
    gameVersion: "sunbreak",
    notes: "魚カテゴリのサンプル。",
    createdAt: "2026-01-08T09:00:00.000Z",
    updatedAt: "2026-01-27T12:00:00.000Z",
  },
  {
    id: 9,
    slug: "queen-beetle",
    name: "女王エビネ",
    reading: "じょおうえびね",
    description: "昆虫由来の特殊素材。希少性が高い。",
    categoryId: 7,
    rarity: 5,
    iconUrl: makeSvgDataUrl("虫", "#86efac", "#08130e"),
    gameVersion: "sunbreak",
    notes: "虫素材の例。",
    createdAt: "2026-01-09T09:00:00.000Z",
    updatedAt: "2026-01-28T12:00:00.000Z",
  },
  {
    id: 10,
    slug: "mystery-pellet",
    name: "謎の塊",
    reading: "なぞのかたまり",
    description: "用途が不定の特殊素材。開発者の編集対象としても使える。",
    categoryId: 10,
    rarity: 6,
    iconUrl: makeSvgDataUrl("謎", "#facc15", "#201a00"),
    gameVersion: "sunbreak",
    notes: "管理機能の確認用。",
    createdAt: "2026-01-10T09:00:00.000Z",
    updatedAt: "2026-01-29T12:00:00.000Z",
  },
];

export const itemAcquisitions: ItemAcquisition[] = [
  {
    id: 1,
    itemId: 1,
    gameVersion: "sunbreak",
    sourceType: "monster",
    sourceName: "リオレウス",
    rank: "上位",
    method: "剥ぎ取り",
    condition: "本体",
    quantity: "1-2",
    probability: "22%",
    notes: "角度によっては複数回判定される素材。",
  },
  {
    id: 2,
    itemId: 1,
    gameVersion: "sunbreak",
    sourceType: "quest",
    sourceName: "火山地帯の討伐依頼",
    rank: "MR",
    method: "報酬",
    condition: "基本報酬",
    quantity: "1",
    probability: "12%",
    notes: "クエスト報酬の例。",
  },
  {
    id: 3,
    itemId: 5,
    gameVersion: "rise",
    sourceType: "gathering",
    sourceName: "寒冷群島",
    rank: "下位",
    method: "採掘",
    condition: "鉱脈",
    quantity: "1-2",
    probability: "100%",
    notes: "鉱石の定番入手先。",
  },
  {
    id: 4,
    itemId: 7,
    gameVersion: "rise",
    sourceType: "gathering",
    sourceName: "大社跡",
    rank: "下位",
    method: "採取",
    condition: "キノコ群生地",
    quantity: "1",
    probability: "100%",
    notes: "植物系素材の代表例。",
  },
];

export const monsterCategories: MonsterCategory[] = [
  { id: 1, name: "大型モンスター", slug: "large-monster", parentId: null, displayOrder: 1, isVisible: true },
  { id: 2, name: "小型モンスター", slug: "small-monster", parentId: null, displayOrder: 2, isVisible: true },
  { id: 3, name: "古龍", slug: "elder-dragon", parentId: null, displayOrder: 3, isVisible: true },
  { id: 4, name: "テスト", slug: "test", parentId: null, displayOrder: 4, isVisible: true },
  { id: 5, name: "テストあ", slug: "atest", parentId: 4, displayOrder: 4, isVisible: true }
];

export const monsters: Monster[] = [
  {
    id: 1,
    slug: "rathalos",
    name: "リオレウス",
    reading: "りおれうす",
    description: "空の王者。怒り移行後は攻撃テンポが変化する。",
    categoryId: 1,
    gameVersion: "sunbreak",
    createdAt: "2026-02-01T09:00:00.000Z",
    updatedAt: "2026-02-10T12:00:00.000Z",
  },
  {
    id: 2,
    slug: "rathian",
    name: "リオレイア",
    reading: "りおれいあ",
    description: "地上戦が主体の雌火竜。尻尾攻撃の間合い把握が重要。",
    categoryId: 1,
    gameVersion: "sunbreak",
    createdAt: "2026-02-02T09:00:00.000Z",
    updatedAt: "2026-02-11T12:00:00.000Z",
  },
  {
    id: 3,
    slug: "garangolm",
    name: "ガランゴルム",
    reading: "がらんごるむ",
    description: "高い体力と部位破壊段階を持つ大型獣。",
    categoryId: 1,
    gameVersion: "sunbreak",
    createdAt: "2026-02-03T09:00:00.000Z",
    updatedAt: "2026-02-12T12:00:00.000Z",
  },
  {
    id: 4,
    slug: "bullfango",
    name: "ブルファンゴ",
    reading: "ぶるふぁんご",
    description: "小型の突進型モンスター。周回時の妨害対象として有名。",
    categoryId: 2,
    gameVersion: "rise",
    createdAt: "2026-02-04T09:00:00.000Z",
    updatedAt: "2026-02-13T12:00:00.000Z",
  },
  {
    id: 5,
    slug: "kushala-daora",
    name: "クシャルダオラ",
    reading: "くしゃるだおら",
    description: "風を操る古龍。肉質と有効属性の画像登録対象。",
    categoryId: 3,
    gameVersion: "sunbreak",
    createdAt: "2026-02-05T09:00:00.000Z",
    updatedAt: "2026-02-14T12:00:00.000Z",
  },
  {
    id: 6,
    slug: "chameleos",
    name: "オオナズチ",
    reading: "おおなずち",
    description: "姿を消す古龍。説明欄に特殊挙動を記録しておく。",
    categoryId: 3,
    gameVersion: "sunbreak",
    createdAt: "2026-02-06T09:00:00.000Z",
    updatedAt: "2026-02-15T12:00:00.000Z",
  },
];

export const monsterMedia: MonsterMedia[] = [
  {
    id: 1,
    monsterId: 1,
    gameVersion: "sunbreak",
    mediaType: "hitzone",
    imageUrl: makeSvgDataUrl("肉質", "#f97316", "#191109"),
    altText: "リオレウスの肉質画像",
    caption: "頭部と翼を意識する構成。",
    displayOrder: 1,
  },
  {
    id: 2,
    monsterId: 1,
    gameVersion: "sunbreak",
    mediaType: "weakness",
    imageUrl: makeSvgDataUrl("属性", "#38bdf8", "#07131b"),
    altText: "リオレウスの有効属性画像",
    caption: "火以外を優先している例。",
    displayOrder: 2,
  },
  {
    id: 3,
    monsterId: 1,
    gameVersion: "sunbreak",
    mediaType: "drop",
    imageUrl: makeSvgDataUrl("報酬", "#facc15", "#1d1905"),
    altText: "リオレウスのドロップ一覧画像",
    caption: "公式画像をそのまま扱う想定のダミー。",
    displayOrder: 3,
  },
  {
    id: 4,
    monsterId: 5,
    gameVersion: "sunbreak",
    mediaType: "hitzone",
    imageUrl: makeSvgDataUrl("肉質", "#34d399", "#07140e"),
    altText: "クシャルダオラの肉質画像",
    caption: "風纏い時の補足を説明欄で補う。",
    displayOrder: 1,
  },
  {
    id: 5,
    monsterId: 5,
    gameVersion: "sunbreak",
    mediaType: "weakness",
    imageUrl: makeSvgDataUrl("属性", "#8b5cf6", "#120d1c"),
    altText: "クシャルダオラの有効属性画像",
    caption: "属性画像の並び順を保持する。",
    displayOrder: 2,
  },
  {
    id: 6,
    monsterId: 5,
    gameVersion: "sunbreak",
    mediaType: "drop",
    imageUrl: makeSvgDataUrl("報酬", "#fb7185", "#21070c"),
    altText: "クシャルダオラのドロップ一覧画像",
    caption: "複数画像登録の例。",
    displayOrder: 3,
  },
];

export const itemCategoriesById = new Map(itemCategories.map((category) => [category.id, category]));
export const itemCategoriesBySlug = new Map(itemCategories.map((category) => [category.slug, category]));
export const monsterCategoriesById = new Map(monsterCategories.map((category) => [category.id, category]));
export const monsterCategoriesBySlug = new Map(monsterCategories.map((category) => [category.slug, category]));
export const itemsBySlug = new Map(items.map((item) => [item.slug, item]));
export const monstersBySlug = new Map(monsters.map((monster) => [monster.slug, monster]));

export const itemAcquisitionsByItemId = itemAcquisitions.reduce<Map<number, ItemAcquisition[]>>((accumulator, acquisition) => {
  const next = accumulator.get(acquisition.itemId) ?? [];
  next.push(acquisition);
  accumulator.set(acquisition.itemId, next);
  return accumulator;
}, new Map());

export const monsterMediaByMonsterId = monsterMedia.reduce<Map<number, MonsterMedia[]>>((accumulator, media) => {
  const next = accumulator.get(media.monsterId) ?? [];
  next.push(media);
  accumulator.set(media.monsterId, next);
  return accumulator;
}, new Map());

export const getRootItemCategories = () =>
  itemCategories
    .filter((category) => category.parentId === null && category.isVisible)
    .sort((left, right) => left.displayOrder - right.displayOrder);

export const getItemCategoryChildren = (parentId: number) =>
  itemCategories
    .filter((category) => category.parentId === parentId && category.isVisible)
    .sort((left, right) => left.displayOrder - right.displayOrder);

export const getRootMonsterCategories = () =>
  monsterCategories
    .filter((category) => category.parentId === null && category.isVisible)
    .sort((left, right) => left.displayOrder - right.displayOrder);

export const getMonsterCategoryChildren = (parentId: number) =>
  monsterCategories
    .filter((category) => category.parentId === parentId && category.isVisible)
    .sort((left, right) => left.displayOrder - right.displayOrder);

export const getItemBySlug = (slug: string) => itemsBySlug.get(slug);

export const getMonsterBySlug = (slug: string) => monstersBySlug.get(slug);

export const getItemCategoryBySlug = (slug: string) => itemCategoriesBySlug.get(slug);

export const getMonsterCategoryBySlug = (slug: string) => monsterCategoriesBySlug.get(slug);

export const getItemCategoryChain = (categoryId: number) => {
  const chain: ItemCategory[] = [];
  let current: ItemCategory | undefined = itemCategoriesById.get(categoryId);

  while (current) {
    chain.unshift(current);
    current = current.parentId === null ? undefined : itemCategoriesById.get(current.parentId);
  }

  return chain;
};

export const getMonsterCategoryChain = (categoryId: number) => {
  const chain: MonsterCategory[] = [];
  let current: MonsterCategory | undefined = monsterCategoriesById.get(categoryId);

  while (current) {
    chain.unshift(current);
    current = current.parentId === null ? undefined : monsterCategoriesById.get(current.parentId);
  }

  return chain;
};