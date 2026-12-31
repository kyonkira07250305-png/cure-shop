'use strict';

/** 価格は税込。数字を書き換えると、表示と合計がそのまま変わります。 */
const PRODUCTS = [
  {
    id: 'mask',
    name: 'メルティングマスク',
    cat: 'ホームケア',
    concern: 'マスク',
    volume: '220g',
    price: 10780,
    ship: true,
    tone: 'cream',
    image: 'assets/mask.png',
    blurb: '220g。税込10,780円。',
    detail: '内容量は220gです。店頭受け取りと配送が選べます。表示価格は税込10,780円です。',
  },
  {
    id: 'serum',
    name: '幹細胞セラム',
    cat: 'ホームケア',
    concern: 'セラム',
    volume: '15g',
    price: 10780,
    ship: true,
    tone: 'mist',
    image: 'assets/serum.png',
    blurb: '15g。税込10,780円。',
    detail: '内容量は15gです。店頭受け取りと配送が選べます。表示価格は税込10,780円です。',
  },
  {
    id: 'lotion',
    name: '高濃度幹細胞化粧水',
    cat: 'ホームケア',
    concern: '化粧水',
    volume: '120ml',
    price: 8250,
    ship: true,
    tone: 'mist',
    image: 'assets/lotion.png',
    blurb: '120ml。税込8,250円。',
    detail: '内容量は120mlです。店頭受け取りと配送が選べます。表示価格は税込8,250円です。',
  },
  {
    id: 'uv',
    name: 'エクソソーム入り日焼け止めUVクリーム 30g',
    cat: 'ホームケア',
    concern: 'UV',
    volume: '30g',
    price: 3300,
    ship: true,
    tone: 'sun',
    image: 'assets/uv.png',
    blurb: '日焼け止めUVクリーム。税込3,300円。',
    detail: 'エクソソーム入りの日焼け止めUVクリームです。内容量は30gです。店頭受け取りと配送が選べます。表示価格は税込3,300円です。',
  },
  {
    id: 'cleanse',
    name: 'プレミアムクレンジング',
    cat: 'ホームケア',
    concern: 'クレンジング',
    volume: '100g',
    price: 3300,
    ship: true,
    tone: 'foam',
    image: 'assets/cleanse.png',
    blurb: '100g。税込3,300円。',
    detail: '内容量は100gです。店頭受け取りと配送が選べます。表示価格は税込3,300円です。',
  },
  {
    id: 'wash',
    name: 'プレミアム洗顔フォーム',
    cat: 'ホームケア',
    concern: '洗顔',
    volume: '100g',
    price: 3300,
    ship: true,
    tone: 'wash',
    image: 'assets/wash.png',
    blurb: '100g。税込3,300円。',
    detail: '内容量は100gです。店頭受け取りと配送が選べます。表示価格は税込3,300円です。',
  },
  {
    id: 'milky-lotion',
    name: '高濃度幹細胞乳液 プレミアムミルキーローション',
    cat: 'ホームケア',
    concern: '乳液',
    volume: '80mL',
    price: 8250,
    ship: true,
    tone: 'mist',
    image: 'assets/milky-lotion.jpg',
    blurb: '80mL・税込8,250円',
    detail: '内容量 80mL',
  },
  {
    id: 'premium-cream',
    name: '高濃度幹細胞プレミアムクリーム',
    cat: 'ホームケア',
    concern: 'クリーム',
    volume: '30g',
    price: 8250,
    ship: true,
    tone: 'cream',
    image: 'assets/premium-cream.jpg',
    blurb: '30g・税込8,250円',
    detail: '内容量 30g',
  },
  {
    id: 'rcode-control-wash',
    name: 'MC R.CODE コントロールウォッシュb',
    cat: 'ホームケア',
    concern: '洗顔',
    volume: '140g',
    price: 8415,
    consultationOnly: true,
    ship: true,
    tone: 'mist',
    image: 'assets/control-wash.jpg',
    blurb: '炭酸を含む濃密泡で皮脂や汚れを洗い流す洗顔料。',
    detail: '内容量140g。濃密泡で肌をやさしく洗い上げます。店頭でお肌の状態や使い方をご相談のうえご購入いただけます。商品画像はイメージです。',
  },
  {
    id: 'mesoceutical-3piece-set',
    name: 'メソシューティカル シミの集中ケア3点セット',
    cat: 'ホームケア',
    concern: 'セラム',
    volume: '3点セット',
    price: 51590,
    consultationOnly: true,
    ship: true,
    tone: 'mist',
    image: 'assets/mesoceutical-3piece-set.jpg',
    blurb: 'ステムサイクル エッセンスローション・ナノホワイトセラム・VCセラム31の3点セット。',
    detail: 'メソシューティカルの化粧水と美容液2種を組み合わせたホームケアセットです。店頭でお肌の状態や使い方をご相談のうえご購入いただけます。商品画像はイメージです。',
  },
  {
    id: 'bo-vc31-serum-set',
    name: 'メソシューティカル BOセラム＆VCセラム31セット',
    cat: 'ホームケア',
    concern: 'セラム',
    volume: '10mL + 15mL',
    price: 37366,
    consultationOnly: true,
    ship: true,
    tone: 'mist',
    image: 'assets/bo-vc31-set.jpg',
    blurb: 'バクチオール配合のBOセラムと、ピュアビタミンC配合のVCセラム31の2本セット。',
    detail: 'BOセラム10mL・VCセラム31 15mL。ハリ・ツヤのある健やかな肌を目指すホームケアセットです。店頭でお肌の状態や使い方をご相談のうえご購入いただけます。商品画像はイメージです。',
  },
  {
    id: 'vc-serum-31',
    name: 'メソシューティカル VCセラム31',
    cat: 'ホームケア',
    concern: 'セラム',
    volume: '15mL',
    price: 20185,
    consultationOnly: true,
    ship: true,
    tone: 'mist',
    image: 'assets/vc-serum-31.svg',
    blurb: 'ピュアビタミンC配合の美容液',
    detail: '内容量15mL。店頭でお肌の状態や使い方をご相談いただけます。',
  },
  {
    id: 'nano-white-serum',
    name: 'メソシューティカル ナノホワイトセラム',
    cat: 'ホームケア',
    concern: 'セラム',
    price: 15675,
    consultationOnly: true,
    ship: true,
    tone: 'mist',
    image: 'assets/nano-white-serum.webp',
    blurb: '安定型ハイドロキノンと独自の技術で誕生したナノホワイトソームによって潤いと輝きに満ちた肌を実現！',
    detail: '安定型ハイドロキノンと独自の技術で誕生したナノホワイトソームによって潤いと輝きに満ちた肌を実現！ ハイドロキノンは整肌・保湿成分です。美容成分の浸透は角質層まで。店頭でお肌の状態や使い方をご相談いただけます。',
  },
  {
    id: 'stemcycle-essence-lotion',
    name: 'R.CODE ステムサイクル エッセンスローション',
    cat: 'ホームケア',
    concern: '化粧水',
    price: 15730,
    consultationOnly: true,
    ship: true,
    tone: 'mist',
    image: 'assets/stemcycle-essence-lotion.webp',
    blurb: 'メソシューティカル R.CODEの化粧水',
    detail: '店頭でお肌の状態や使い方をご相談いただけます。',
  },
  {
    id: 'shiratama-bright',
    name: 'メソシューティカル インサイド シラタマブライト',
    cat: 'インナーケア',
    concern: 'サプリメント',
    volume: '90粒入',
    price: 15336,
    consultationOnly: true,
    ship: true,
    tone: 'mist',
    image: 'assets/shiratama-bright.jpg',
    blurb: '毎日の美容を内側からサポートするサプリメント。',
    detail: '内容量90粒。酵母エキス末、ビタミンC、パイナップル果実抽出物を配合。1日3粒を目安に、水などと一緒に噛まずにお召し上がりください。食物アレルギーのある方、治療中の方、妊娠・授乳中の方は医師にご相談ください。店頭カウンセリングを受けた方がご購入いただけます。商品画像はイメージです。',
  },
  {
    id: 'b3-serum',
    name: 'メソシューティカル MC B3セラム',
    cat: 'ホームケア',
    concern: 'セラム',
    volume: '10mL',
    price: 18700,
    consultationOnly: true,
    ship: true,
    tone: 'mist',
    image: 'assets/b3-serum.jpg',
    blurb: 'ビタミンB3（ナイアシンアミド）を配合した美容液。',
    detail: '内容量10mL。紫外線による乾燥などが気になる肌のお手入れに。ナイアシンアミド配合の美容液です。店頭でお肌の状態や使い方をご相談のうえご購入ください。商品画像はイメージです。',
  },
  {
    id: 'fa-serum-advanced',
    name: 'メソシューティカル MC FAセラム アドバンスド',
    cat: 'ホームケア',
    concern: 'セラム',
    volume: '10mL',
    price: 17567,
    consultationOnly: true,
    ship: true,
    tone: 'mist',
    image: 'assets/fa-serum-advanced.jpg',
    blurb: 'フェルラ酸配合。紫外線が気になる方のスキンケアに。',
    detail: '内容量10mL。フェルラ酸配合の美容液です。日中は日焼け止めを併用してください。店頭でお肌の状態や使い方をご相談のうえご購入いただけます。商品画像はイメージです。',
  },
];

const FILTERS = ['すべて', 'マスク', 'セラム', '化粧水', '乳液', 'クリーム', 'UV', 'クレンジング', '洗顔', 'サプリメント'];
const CART_KEY = 'cure-ec-cart';
const ORDER_EMAIL = 'kyon.kira.0725.0305@gmail.com';
const ORDER_KEY = 'cure-ec-orders';

const $ = (id) => document.getElementById(id);
let filter = 'すべて';
let view = 'shop';
let activeId = '';

function yen(n) {
  return '¥' + Number(n || 0).toLocaleString('ja-JP');
}

function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function readCart() {
  try {
    const raw = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
    if (!Array.isArray(raw)) return [];
    return raw
      .map((row) => ({ id: String(row.id || ''), qty: Math.min(9, Math.max(1, Number(row.qty) || 1)) }))
      .filter((row) => PRODUCTS.some((p) => p.id === row.id));
  } catch {
    return [];
  }
}

function writeCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function readOrders() {
  try {
    const raw = JSON.parse(localStorage.getItem(ORDER_KEY) || '[]');
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

function product(id) {
  return PRODUCTS.find((item) => item.id === id);
}

function cartLines() {
  return readCart().map((row) => ({ ...product(row.id), qty: row.qty }));
}

function cartCount() {
  return readCart().reduce((sum, row) => sum + row.qty, 0);
}

const FREE_SHIPPING_AT = 20000;
const SHIPPING_FEE = 1000;

function cartTotal(lines = cartLines()) {
  return lines.reduce((sum, line) => sum + line.price * line.qty, 0);
}

function shippingFee(subtotal, receive) {
  if (receive !== 'delivery') return 0;
  return subtotal >= FREE_SHIPPING_AT ? 0 : SHIPPING_FEE;
}

function quote(lines, receive) {
  const subtotal = cartTotal(lines);
  const shipping = shippingFee(subtotal, receive);
  return { subtotal, shipping, total: subtotal + shipping };
}

function needsPickup(lines = cartLines()) {
  return lines.some((line) => !line.ship);
}

function setQty(id, qty) {
  const cart = readCart().filter((row) => row.id !== id);
  if (qty > 0) cart.push({ id, qty: Math.min(9, qty) });
  writeCart(cart);
  paint();
}

function addToCart(id) {
  if (!product(id)) return;
  const cart = readCart();
  const row = cart.find((item) => item.id === id);
  if (row) row.qty = Math.min(9, row.qty + 1);
  else cart.push({ id, qty: 1 });
  writeCart(cart);
  activeId = '';
  openDrawer(true);
  paint();
  announce(`${product(id)?.name || ''}をカートに入れました`);
}

function announce(text) {
  const el = $('live');
  el.textContent = '';
  el.textContent = text;
}

function openDrawer(open) {
  $('drawer').classList.toggle('open', open);
  $('scrim').classList.toggle('open', open);
  document.body.classList.toggle('lock', open);
  if (open) $('drawer').querySelector('button')?.focus();
}

function show(next) {
  view = next;
  if (next !== 'shop') openDrawer(false);
  paint();
  window.scrollTo(0, 0);
}

function paintFilters() {
  $('filters').innerHTML = FILTERS.map((name) => {
    const on = name === filter ? ' on' : '';
    return `<button type="button" class="chip${on}" data-filter="${esc(name)}">${esc(name)}</button>`;
  }).join('');
}

const BANK_PAYMENT_GUIDE = 'お支払いは銀行振込のみです。注文メールを確認後、お店から振込先をご案内します。ご入金確認後に発送いたします。';
const DELIVERY_GUIDE = '発送から到着まで1週間前後は見ていただきますようお願いいたします。';

// Display the original product pixels on a shared Cure showcase.
// The masks only hide the former background; product images and catalog stay unchanged.
const SHOWCASE_CUTOUTS = {
  'mask': [1, ["31.2,9.1 31.7,8.9 68.4,8.9 68.8,9.4 68.8,90.9 68.5,91.3 31.4,91.3 31.1,90.9"]],
  'serum': [1, ["45.3,13.0 46.6,11.2 49.3,10.5 51.6,10.5 54.1,11.4 55,13.4 55,28.8 58.6,28.8 58.8,39.9 60.1,41.4 60.3,44.7 60.3,84.9 59.2,86.3 55.7,86.9 44.5,86.9 40.7,86.1 39.6,84.8 39.6,44.8 40.9,41.8 41.7,40.1 41.7,28.8 45.3,28.8"]],
  'lotion': [1, ["42,7.1 44,6.4 56.8,6.4 58.2,7.2 58.3,27.8 57.4,29.7 60.1,30.6 60.4,86.5 59.1,87.6 54,88.2 45.8,88.2 40.2,87.5 39.7,86.6 39.7,30.8 42.2,29.7 41.9,27.9"]],
  'uv': [1, ["28.2,13.5 44.4,13.5 44.4,87.8 28.2,87.8","51.1,15.6 73,15.6 72,19.8 70.6,25.8 69.2,34.2 68.2,45.8 68.5,68.5 68.6,86.7 67.2,87.9 54,87.9 53,86.8 53,69.7 54,67.6 54.1,49 53,35.4 51.7,24.3 50,17.9"]],
  'cleanse': [1, ["34.4,9.6 65.8,9.6 66.8,10.7 65.5,17 64.2,22.6 62.7,32.3 61.3,47.3 60.5,62 60.4,74.6 60.8,76 60.8,85.7 59.3,87.4 56.5,87.7 43.4,87.7 40.4,87 39.3,85.6 39.3,74.6 39.7,73.7 39.6,60.2 38.6,45.0 37.3,32.2 36,23.3 34.1,15.1 33.9,10.7"]],
  'wash': [1, ["34.2,11.5 64.7,11.5 65.5,12.2 65.0,16.8 63.7,22.7 62.3,32.8 60.7,47.0 59.9,64.2 60,74.0 60.9,75.5 60.9,84.8 59.7,86.0 56.5,86.8 44.2,86.8 40.8,86.0 39.2,84.8 39.2,75.5 40,74.0 40.1,64.2 39.3,47 37.8,32.8 36.5,22.7 34.9,16.8"]],
  'milky-lotion': [1, ["39.5,7.0 41.2,6.3 58.6,6.3 60.3,7.0 60.4,32.0 59.3,35.1 62.4,36.4 62.9,84.9 61.8,86.5 56.9,87.0 43.1,87.0 38.0,86.5 37.1,85.0 37.1,36.4 40.1,35.1 39.5,32.0"]],
  'premium-cream': [1, ["34.4,17.8 40,15.4 49.8,14.8 60,15.6 66.5,17.9 70.2,22 73.7,28.5 76.5,36.6 78.1,43.7 78.2,49.5 77,55.7 75.3,62.4 71.7,70.7 68.2,76.6 66.1,79 60.5,82.1 50,83.6 40,82.1 33.3,79.5 30,75.7 26.2,68.8 23.1,61.2 21.3,53.3 21.1,46.4 22.8,38.7 25.2,30.4 29.1,23.1"]],
  'rcode-control-wash': [1.5, ["43.5,5.7 45.6,4.9 54.6,4.9 56.1,5.7 56.2,83.0 55,84.6 49.9,85.2 44.7,84.7 43.5,83.3"]],
  'mesoceutical-3piece-set': [1.5, ["22.2,6.2 23.7,5.3 31.9,5.3 33.2,6.2 33.2,26.1 32.5,27.2 32.7,29.2 33.4,30.1 33.4,79.1 32.7,80 23.1,80 22.2,79.1","36.6,22.7 47.7,22.7 47.5,27.5 46.8,34.5 46.3,48.8 46.1,63.0 46.7,64.0 46.6,78.4 45.5,80.1 40.0,80.1 39,78.9 39,64.1 39.8,62.8 39.8,48.2 38.6,34.5 37.5,27.4","47.9,17.5 59.4,17.5 62.7,18.8 62.7,78.1 59.4,80.1 49.2,80.1 47.9,79.3","70.1,28.4 71,27.4 73.6,27.4 74.6,28.6 74.7,39.8 76.3,40.5 76.5,49.4 75.8,50.8 77.4,53.4 78.5,56.9 78.5,78.8 77.5,80.1 66.6,80.1 65.5,79 65.6,57 66.2,53.9 68.1,50.8 67.4,49.4 67.5,40.5 70.1,39.6"]],
  'bo-vc31-serum-set': [1.5, ["36.7,17.8 37.9,17.0 39.6,17.0 41.0,18.9 41.1,33.7 44.4,34.0 44.4,46.1 43.2,47.5 44.0,50.6 45.9,53.2 46.1,86 44.8,87.5 32.7,87.5 31.2,85.3 31.2,54 33.1,50.8 34.1,47.5 32.3,46.2 32.3,34.1 35.6,33.7 35.7,19.6","56.1,9.2 57.4,8.2 59.6,8.2 61.2,9.7 62.5,13.0 62.7,25.4 65.8,25.8 65.8,37.8 64.4,39.3 65.8,43.6 67.9,46.5 68.2,85.8 67.1,87.6 52.1,87.6 50.8,85.7 50.8,46.9 52.6,43.3 53.8,39.1 52.5,37.8 52.5,25.7 55.6,25.4 55.6,12.6"]],
  'vc-serum-31': [1, ["45.1,12.3 46.7,10.7 49,10.2 51.5,10.2 53.9,11.4 55.2,13.9 55.2,28.0 58.8,28.3 58.8,40.0 57.3,41.6 58.1,44.6 61.0,47.8 62.4,51.7 62.5,79.7 61.9,81.4 59.1,82.2 41.5,82.2 38.3,81.3 37.1,79.7 37.1,51.7 38.3,47.8 41.2,44.6 42,41.6 40.2,40 40.2,28.3 44.7,28.0"]],
  'nano-white-serum': [1, ["30.7,20.4 47.7,20.4 46.5,26.6 45.5,34.4 44.3,47.8 43.9,65.3 44.5,68.4 44.2,80.1 43,81 34.4,81 33.6,80 33.5,68.2 34.4,66.1 34.4,48 33.7,34.5 32.4,26.5","47.7,14.1 67.2,13.7 72.5,15.4 72.5,78.5 67.3,81.3 48,81.3"]],
  'stemcycle-essence-lotion': [1, ["42.1,6.8 44.5,6.3 55.6,6.3 57.8,7.1 57.8,26.4 57.0,27.4 57.1,29.1 58.2,30.3 58.2,80.2 57.1,81.9 42.5,81.9 41.4,80.4 41.4,30.3 42.5,29.1 42.5,27.4 42.0,26.4"]],
  'shiratama-bright': [1, ["35.1,19.8 64.7,19.8 65.1,29.3 64.2,30.4 61.5,31.1 61.5,34.3 64.3,37.0 66.5,43.2 66.6,76.7 65.4,80.7 62,82 56,83 44,83 37.5,82.0 34.1,80.5 33.1,76.7 33.2,43.2 35.5,37.0 38.2,34.1 38.2,31.2 35.1,30.2"]],
  'b3-serum': [1, ["46.0,20.5 47.5,19.4 50.2,19.4 52.6,20.4 54.1,22.7 54.1,37.4 58.3,38 58.3,48.8 56.6,50.7 58,52.8 59.4,55.1 59.4,84.5 58.3,86.2 42.7,86.7 41.3,85.1 41.3,55.1 42.6,52.8 43.9,50.7 41.9,48.8 41.9,38 45.4,37.4 45.4,23"]],
  'fa-serum-advanced': [1, ["45.3,20.8 47.2,19.5 50.2,19.2 52.8,20.4 54.6,22.8 54.6,36.6 59.4,37.3 59.4,49.2 57.5,50.2 58.7,54.4 60.5,57.9 61,63.2 61,83.9 59.9,86.2 56.6,87 43.4,87 40.2,86.2 39.0,84.4 39.0,63 39.5,57.9 41.4,54.4 42.5,50.2 40.6,49.2 40.6,37.3 45.0,36.6 45.0,22.8"]]
};

function showcaseImage(item, alt = '') {
  const spec = SHOWCASE_CUTOUTS[item.id];
  if (!spec) return `<img class="product-photo" src="${esc(item.image)}" alt="${esc(alt)}">`;
  const [ratio, paths] = spec;
  const coords = paths.flatMap(path => path.split(' ').map(p => p.split(',').map(Number)));
  const minX = Math.min(...coords.map(p => p[0])), maxX = Math.max(...coords.map(p => p[0]));
  const minY = Math.min(...coords.map(p => p[1])), maxY = Math.max(...coords.map(p => p[1]));
  const fullHeight = Math.min(52 / ((maxY - minY) / 100), 47 / ((maxX - minX) / 100 * ratio));
  const fullWidth = fullHeight * ratio;
  const targetX = (maxX - minX) * ratio / (maxY - minY) > 0.75 ? 66 : 63;
  const left = targetX - fullWidth * (minX + maxX) / 200;
  const top = 75.5 - fullHeight * maxY / 100;
  const position = `left:${left.toFixed(3)}%;top:${top.toFixed(3)}%;width:${fullWidth.toFixed(3)}%;height:${fullHeight.toFixed(3)}%`;
  const images = paths.map((path, i) => {
    const mask = path.split(' ').map(p => p.split(',').map(v => v + '%').join(' ')).join(',');
    return `<img class="showcase-cutout" src="${esc(item.image)}" alt="${i === 0 ? esc(alt) : ''}" style="${position};clip-path:polygon(${mask})" decoding="async">`;
  }).join('');
  return `<span class="showcase-stage"><span class="showcase-product">${images}</span></span>`;
}

function paintGrid() {
  const list = PRODUCTS.filter((item) => filter === 'すべて' || item.concern === filter);
  $('grid').innerHTML = list.length ? list.map((item) => `
    <article class="card">
      <button type="button" class="swatch ${item.image ? 'has-photo' : esc(item.tone)}" data-open="${esc(item.id)}" aria-label="${esc(item.name)}の詳細">
        ${item.image ? showcaseImage(item) : `<span class="mark">${esc(item.name)}</span>`}
        ${item.volume ? `<span class="vol">${esc(item.volume)}</span>` : ''}
      </button>
      <div class="card-body">
        <p class="eyebrow">${esc(item.cat)} ・ ${esc(item.concern)}</p>
        <h3>${esc(item.name)}</h3>
        <p class="blurb">${esc(item.blurb.replace(/。(?=税込)/, ' ・ ').replace(/(円)。$/, '$1'))}</p>
        <div class="buy">
          <p class="price">${yen(item.price)}<small>税込</small></p>
          ${item.consultationOnly ? `<button type="button" data-open="${esc(item.id)}">詳細を見る</button>` : `<button type="button" data-add="${esc(item.id)}">カートに入れる</button>`}
        </div>
      </div>
    </article>
  `).join('') : '<p class="empty">この絞り込みに合う商品はありません。</p>';
}

function paintDrawer() {
  const lines = cartLines();
  $('cartCount').textContent = String(cartCount());
  $('bagCount').textContent = String(cartCount());
  if (!lines.length) {
    $('drawerBody').innerHTML = '<p class="empty">カートは空です。気になるホームケアを入れてみてください。</p>';
    $('drawerFoot').classList.add('hidden');
    return;
  }
  $('drawerFoot').classList.remove('hidden');
  const subtotal = cartTotal(lines);
  $('drawerTotal').textContent = yen(subtotal);
  const remain = FREE_SHIPPING_AT - subtotal;
  $('shipNote').textContent = remain <= 0
    ? '配送は送料無料です。店頭受け取りも送料はありません。'
    : `配送は送料${yen(SHIPPING_FEE)}です。あと${yen(remain)}で送料無料。店頭受け取りは送料なし。`;
  $('drawerBody').innerHTML = `<p class="fine">${BANK_PAYMENT_GUIDE}</p>` + lines.map((line) => `
    <article class="line">
      <div class="mini ${line.image ? 'has-photo' : esc(line.tone)}" aria-hidden="true">${line.image ? showcaseImage(line) : ''}</div>
      <div>
        <h3>${esc(line.name)}</h3>
        <p>${yen(line.price)}<span>${line.ship ? '配送可' : '店頭のみ'}</span></p>
        <div class="qty">
          <button type="button" data-dec="${esc(line.id)}" aria-label="${esc(line.name)}を1つ減らす">−</button>
          <span>${line.qty}</span>
          <button type="button" data-inc="${esc(line.id)}" aria-label="${esc(line.name)}を1つ増やす">＋</button>
        </div>
      </div>
      <button type="button" class="text" data-remove="${esc(line.id)}">削除</button>
    </article>
  `).join('');
  $('pickupNote').hidden = !needsPickup(lines);
}

function paintDetail() {
  const box = $('detail');
  const item = product(activeId);
  if (!item || view !== 'shop') {
    box.classList.add('hidden');
    box.innerHTML = '';
    return;
  }
  box.classList.remove('hidden');
  box.innerHTML = `
    <div class="detail-card" role="dialog" aria-modal="true" aria-labelledby="detailTitle">
      <button type="button" class="text close-detail" data-close-detail>閉じる</button>
      <div class="swatch lg ${item.image ? 'has-photo' : esc(item.tone)}">${item.image ? showcaseImage(item, item.name) : `<span class="mark">${esc(item.name)}</span>`}${item.volume ? `<span class="vol">${esc(item.volume)}</span>` : ''}</div>
      <p class="eyebrow">${esc(item.cat)}</p>
      <h2 id="detailTitle">${esc(item.name)}</h2>
      <p class="price">${yen(item.price)}<small>税込</small></p>
      <p>${esc(item.detail)}</p>
      ${item.id === 'serum' || item.id === 'mask' || item.id === 'lotion' ? '<p class="fine">当店は、HITOYURAI製品およびダーマベル製品の正規代理店です。代理店規約により、楽天、アマゾン、Yahooなどの外部サイトへの転売は禁止されています。外部サイトでお見かけの際は、粗悪品の恐れがございますので、お気をつけくださいませ。</p>' : ''}
      <p class="fine">${BANK_PAYMENT_GUIDE}</p>
      <p class="fine">${DELIVERY_GUIDE}</p>
      ${item.consultationOnly ? `<div class="payment"><p class="fine">店頭カウンセリングがお済みのお客様専用のご注文です。</p><button type="button" data-add="${esc(item.id)}">カウンセリング済みの方・カートに入れる</button></div>` : ''}
      ${item.consultationOnly ? `<p><a href="mailto:${esc(ORDER_EMAIL)}?subject=${encodeURIComponent(item.name + 'の購入相談')}">購入について相談する</a></p>` : `
      <p class="fine">${item.ship ? '店頭受け取りと配送が選べます。' : 'この商品は店頭でのご利用です。配送はできません。'}</p>
      <button type="button" data-add="${esc(item.id)}">カートに入れる</button>`}
    </div>
  `;
}

function paintCheckout() {
  const lines = cartLines();
  const mount = $('checkoutLines');
  if (!lines.length) {
    mount.innerHTML = '<p class="empty">カートが空なので、注文に進めません。</p>';
    $('checkoutForm').classList.add('hidden');
    return;
  }
  $('checkoutForm').classList.remove('hidden');
  const consultation = lines.some(line => line.consultationOnly);
  $('consultationFields').hidden = !consultation;
  $('consultationConfirmed').disabled = !consultation;
  $('consultationConfirmed').required = consultation;
  if (!consultation) $('consultationConfirmed').checked = false;
  const delivery = $('receive').querySelector('option[value="delivery"]');
  const onlyShop = needsPickup(lines);
  delivery.disabled = onlyShop;
  if (onlyShop && $('receive').value === 'delivery') $('receive').value = 'shop';
  const isDelivery = $('receive').value === 'delivery';
  $('deliveryFields').hidden = !isDelivery;
  for (const field of $('deliveryFields').querySelectorAll('input, textarea')) {
    field.disabled = !isDelivery;
    field.required = isDelivery;
  }
  const bill = quote(lines, $('receive').value);
  const shipLabel = isDelivery ? (bill.shipping === 0 ? '無料' : yen(bill.shipping)) : 'なし（店頭受け取り）';
  mount.innerHTML = lines.map((line) => `
    <div class="sum-line"><span>${esc(line.name)} × ${line.qty}</span><strong>${yen(line.price * line.qty)}</strong></div>
  `).join('') + `<div class="sum-line"><span>商品合計</span><strong>${yen(bill.subtotal)}</strong></div><div class="sum-line"><span>送料</span><strong>${shipLabel}</strong></div><div class="sum-line total"><span>合計</span><strong>${yen(bill.total)}</strong></div>`;
  mount.innerHTML += '<p class="fine">' + BANK_PAYMENT_GUIDE + '</p>' + (isDelivery ? '<p class="fine">' + DELIVERY_GUIDE + '</p>' : '');
  $('receiveHint').textContent = onlyShop
    ? '施術チケットが入っているので、受け取りは店頭のみです。'
    : bill.shipping === 0 && isDelivery
      ? `商品合計が${yen(FREE_SHIPPING_AT)}以上なので、送料無料です。`
      : isDelivery
        ? `商品合計が${yen(FREE_SHIPPING_AT)}未満なので、送料は${yen(SHIPPING_FEE)}です。`
        : `店頭受け取りは送料なし。配送は商品合計${yen(FREE_SHIPPING_AT)}以上で送料無料、未満は一律${yen(SHIPPING_FEE)}です。`;
}

function paintThanks(order) {
  const items = (order.items || []).map((line) => `<li>${esc(line.name)} × ${line.qty}　${yen(line.price * line.qty)}</li>`).join('');
  $('thanksBody').innerHTML = `
    <p class="order-no">注文番号 <strong>${esc(order.id)}</strong></p>
    <ul>${items}</ul>
    <p>商品合計 ${yen(order.subtotal ?? order.total)} / 送料 ${order.shipping ? yen(order.shipping) : order.address ? '無料' : 'なし（店頭受け取り）'} / 合計 ${yen(order.total)}</p>
    <p>${esc(order.receiveLabel)} / ${esc(order.payLabel)}</p>
    ${order.consultationConfirmed ? '<p>メソシューティカル：店頭カウンセリング済み</p>' : ''}
    <p>${esc(order.name)} 様${order.phone ? ' ・ ' + esc(order.phone) : ''}</p>
    ${order.address ? `<p>配送先　〒${esc(order.postalCode)} <span style="white-space:pre-line">${esc(order.address)}</span></p>` : ''}
    ${order.note ? `<p>ご要望：${esc(order.note)}</p>` : ''}
    <p class="fine">メールアプリが開いたら、内容をご確認のうえ送信してください。お店から振込先をメールでご案内します。</p>
    ${order.address ? `<p class="fine">${DELIVERY_GUIDE}</p>` : ''}
  `;
  $('orderMail').href = orderMailUrl(order);
}

function orderMailUrl(order) {
  const body = [
    'Cureオンラインショップへの注文',
    `注文番号　${order.id}`,
    '',
    ...order.items.map((line) => `${line.name} × ${line.qty}　${yen(line.price * line.qty)}`),
    `商品合計　${yen(order.subtotal)}`,
    `送料　${yen(order.shipping)}`,
    `合計　${yen(order.total)}`,
    '',
    `氏名　${order.name}`,
    `電話番号　${order.phone}`,
    ...(order.email ? [`メール　${order.email}`] : []),
    `受け取り　${order.receiveLabel}`,
    ...(order.address ? [`郵便番号　${order.postalCode}`, `配送先住所　${order.address}`] : []),
    `お支払い　${order.payLabel}`,
    ...(order.consultationConfirmed ? ['メソシューティカル：店頭カウンセリング済み'] : []),
    ...(order.note ? [`ご要望　${order.note}`] : []),
  ].join('\r\n');
  return `mailto:${ORDER_EMAIL}?subject=${encodeURIComponent(`Cureショップ注文 ${order.id}`)}&body=${encodeURIComponent(body)}`;
}

function paintOrders() {
  const orders = readOrders();
  $('ordersBody').innerHTML = orders.length ? orders.map((order) => `
    <article class="order-card">
      <header><strong>${esc(order.id)}</strong><span>${esc(order.when)}</span></header>
      <p>${esc(order.name)} 様 ・ ${yen(order.total)} ・ ${esc(order.receiveLabel)}</p>
      <p>${(order.items || []).map((line) => `${esc(line.name)}×${line.qty}`).join('、')}</p>
    </article>
  `).join('') : '<p class="empty">このブラウザには、まだ注文がありません。</p>';
}

function paint() {
  $('shopView').classList.toggle('hidden', view !== 'shop');
  $('checkoutView').classList.toggle('hidden', view !== 'checkout');
  $('thanksView').classList.toggle('hidden', view !== 'thanks');
  $('ordersView').classList.toggle('hidden', view !== 'orders');
  paintFilters();
  paintGrid();
  paintDrawer();
  paintDetail();
  if (view === 'checkout') paintCheckout();
  if (view === 'orders') paintOrders();
}

function orderId() {
  const now = new Date();
  const day = now.getFullYear().toString().slice(2) + String(now.getMonth() + 1).padStart(2, '0') + String(now.getDate()).padStart(2, '0');
  const salt = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `C${day}-${salt}`;
}

function placeOrder(form) {
  const lines = cartLines();
  if (!lines.length) {
    announce('カートが空です');
    return;
  }
  const data = new FormData(form);
  const name = String(data.get('name') || '').trim();
  const phone = String(data.get('phone') || '').trim();
  const email = String(data.get('email') || '').trim();
  const receive = String(data.get('receive') || 'shop');
  const note = String(data.get('note') || '').trim().slice(0, 400);
  const consultation = lines.some(line => line.consultationOnly);
  if (consultation && data.get('consultationConfirmed') !== 'yes') {
    announce('店頭カウンセリング済みであることを確認してください');
    form.elements.consultationConfirmed.focus();
    return;
  }
  if (name.length < 1 || name.length > 40) {
    announce('お名前を入力してください');
    form.elements.name.focus();
    return;
  }
  if (!/^0\d{9,10}$/.test(phone.replace(/[-\s]/g, ''))) {
    announce('電話番号は0から始まる10〜11桁で入力してください');
    form.elements.phone.focus();
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    announce('メールアドレスの形を確認してください');
    form.elements.email.focus();
    return;
  }
  if (receive === 'delivery' && needsPickup(lines)) {
    announce('施術チケットは店頭のみです');
    return;
  }
  const postalCode = receive === 'delivery'
    ? String(data.get('postalCode') || '').normalize('NFKC').trim()
    : '';
  const address = receive === 'delivery' ? String(data.get('address') || '').trim() : '';
  if (receive === 'delivery') {
    if (!/^\d{3}-?\d{4}$/.test(postalCode)) {
      announce('郵便番号を7桁で入力してください');
      form.elements.postalCode.focus();
      return;
    }
    if (!address) {
      announce('配送先住所を入力してください');
      form.elements.address.focus();
      return;
    }
  }
  const bill = quote(lines, receive);
  const order = {
    id: orderId(),
    name,
    phone: phone.replace(/[-\s]/g, ''),
    email,
    postalCode,
    address,
    receiveLabel: receive === 'delivery' ? '配送希望' : '店頭受け取り',
    payLabel: '銀行振込（注文後に振込先をご案内）',
    note,
    consultationConfirmed: consultation,
    items: lines.map((line) => ({ id: line.id, name: line.name, price: line.price, qty: line.qty })),
    subtotal: bill.subtotal,
    shipping: bill.shipping,
    total: bill.total,
  };
  show('thanks');
  paintThanks(order);
  announce('注文内容を確認し、メールを送信してください');
}

function clickedElement(event) {
  const node = event.target;
  if (node instanceof Element) return node;
  return node && node.parentElement ? node.parentElement : null;
}

document.addEventListener('click', (event) => {
  const el = clickedElement(event);
  if (!el) return;
  if (el.id === 'detail') {
    activeId = '';
    paintDetail();
    return;
  }
  if (el.id === 'scrim') {
    openDrawer(false);
    return;
  }
  const t = el.closest('button, a');
  if (!t) return;
  if (t.dataset.filter) {
    filter = t.dataset.filter;
    paint();
  } else if (t.dataset.add) {
    addToCart(t.dataset.add);
  } else if (t.dataset.open) {
    activeId = t.dataset.open;
    paintDetail();
  } else if (t.dataset.closeDetail !== undefined) {
    activeId = '';
    paintDetail();
  } else if (t.dataset.inc) {
    const row = readCart().find((item) => item.id === t.dataset.inc);
    setQty(t.dataset.inc, (row?.qty || 1) + 1);
  } else if (t.dataset.dec) {
    const row = readCart().find((item) => item.id === t.dataset.dec);
    setQty(t.dataset.dec, (row?.qty || 1) - 1);
  } else if (t.dataset.remove) {
    setQty(t.dataset.remove, 0);
    announce('カートから外しました');
  } else if (t.id === 'openCart') {
    openDrawer(true);
  } else if (t.dataset.closeCart !== undefined) {
    openDrawer(false);
  } else if (t.id === 'toCheckout') {
    if (!cartLines().length) return announce('カートが空です');
    show('checkout');
  } else if (t.dataset.view) {
    show(t.dataset.view);
  }
});

$('checkoutForm').addEventListener('submit', (event) => {
  event.preventDefault();
  placeOrder(event.currentTarget);
});

$('receive').addEventListener('change', paintCheckout);

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  if ($('drawer').classList.contains('open')) openDrawer(false);
  if (activeId) {
    activeId = '';
    paintDetail();
  }
});

paint();
