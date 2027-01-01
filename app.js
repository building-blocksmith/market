/* Market. She buys fruit and vegetables with bills from her wallet, whose stacks never run out.
   She taps something, puts bills on the shopkeeper's tray and taps the checkmark. If the bills match the price,
   the shopkeeper takes the tray and the food goes into her basket. If not, the tray gets a thin light outline and
   the bills stay where they are. A small switch chooses what is in her wallet, and that decides what's for sale:
   ten foods at $1 to $10, or market boxes at $12 to $20. With the ten foods, a full column of five ones on the tray
   becomes a $5 bill when she taps it, and a $5 bill there opens into five ones. The plan is in "Market - Plan.md". */

// The first day's prices. On a new day each price moves by a dollar or two, but never more than two dollars
// from the one here, so a banana stays cheap and blueberries stay dear.
const FOODS = [
  { id: 'banana', name: 'banana', price: 1 },
  { id: 'carrots', name: 'carrots', price: 2 },
  { id: 'tomatoes', name: 'tomatoes', price: 3 },
  { id: 'strawberries', name: 'strawberries', price: 4 },
  { id: 'grapes', name: 'grapes', price: 5 },
  { id: 'oranges', name: 'bag of oranges', price: 6 },
  { id: 'watermelon', name: 'watermelon', price: 7 },
  { id: 'cherries', name: 'cherries', price: 8 },
  { id: 'peaches', name: 'peaches', price: 9 },
  { id: 'blueberries', name: 'blueberries', price: 10 },
];
// Three foods in each box, costing together what they cost above.
const BOXES = [
  { id: 'watermelon-box', name: 'box of carrots, tomatoes and watermelon', price: 12 },
  { id: 'peach-box', name: 'box of a banana, strawberries and peaches', price: 14 },
  { id: 'cherry-box', name: 'box of carrots, grapes and cherries', price: 15 },
  { id: 'grape-box', name: 'box of tomatoes, grapes and blueberries', price: 18 },
  { id: 'orange-box', name: 'box of strawberries, oranges and blueberries', price: 20 },
];
// What can be in her wallet, how many pockets it has, and what's for sale
const WALLETS = [
  { stacks: [1], pockets: 2, market: 'foods', label: 'Just ones' },
  { stacks: [1, 5], pockets: 2, market: 'foods', label: 'Ones and fives' },
  { stacks: [1, 5, 10], pockets: 3, market: 'boxes', label: 'Ones, fives and tens' },
];
const MOST = 10;           // bills on the tray, in two columns of five. For the ten foods, a $5 bill fills a column.
const WIGGLE = 14;         // pixels a finger can move and still be tapping a bill
const STORE = 'market-progress';
// Milliseconds, the same as in styles.css
const FLIGHT = 620;        // the food reaching the basket
const PULL = 460;          // the shopkeeper taking the tray, or holding it out again
const GLIDE = 240;         // a bill going back to her wallet
const SLIDE = 340;         // five ones sliding together or apart
const FADE = 200;          // a $5 bill appearing over the ones, or going

// --- Where everything sits, in design units. The whole stage is scaled to fit the screen. `top` is the back
// edge of the counter, which runs from there to the bottom of the window and across all of it.
// `foods` and `boxes` are the parts that depend on what's for sale. ---
const LAYOUTS = {
  landscape: {
    w: 1024, h: 768, top: 382,
    stall: { x: 8, y: 8, w: 1008, h: 382 },
    shelves: { x: 8, y: 8, w: 694, h: 378 },
    keeper: { x: 714, y: 100 },
    foods: { bill: 128, food: 108, card: { w: 64, h: 45 }, wallet: { x: 360, y: 424 }, basket: { x: 28, y: 452, w: 280, h: 178 } },
    boxes: { bill: 124, food: 190, card: { w: 70, h: 49 }, wallet: { x: 274, y: 424 }, basket: { x: 22, y: 462, w: 244, h: 155 } },
    check: { x: 815, y: 644, w: 98, h: 98 },
    sound: { x: 332, y: 672, w: 50, h: 50 },
    back: { x: 394, y: 672, w: 50, h: 50 },
    day: { x: 456, y: 672, w: 50, h: 50 },
    choice: { x: 520, y: 672, w: 222, h: 50 },
  },
  portrait: {
    w: 768, h: 1024, top: 618,
    stall: { x: 12, y: 8, w: 744, h: 618 },
    shelves: { x: 12, y: 8, w: 744, h: 334 },
    keeper: { x: 448, y: 344 },
    foods: { bill: 128, food: 98, card: { w: 56, h: 39 }, wallet: { x: 24, y: 690 }, basket: { x: 64, y: 466, w: 310, h: 197 } },
    boxes: { bill: 124, food: 184, card: { w: 68, h: 48 }, wallet: { x: 10, y: 690 }, basket: { x: 64, y: 466, w: 310, h: 197 } },
    check: { x: 543, y: 884, w: 110, h: 110 },
    sound: { x: 40, y: 912, w: 56, h: 56 },
    back: { x: 108, y: 912, w: 56, h: 56 },
    day: { x: 176, y: 912, w: 56, h: 56 },
    choice: { x: 248, y: 912, w: 222, h: 56 },
  },
};
Object.values(LAYOUTS).forEach(l => {
  const { TRAY } = MarketArt;
  Object.assign(l.keeper, { w: 300, h: 340 });
  l.tray = { x: l.keeper.x - 5, y: l.keeper.y + 306, w: TRAY.w, h: TRAY.h };
});
const BOX_SHAPE = 170 / 260; // a market box's height for its width
// Places in the basket, in the order she buys, for a basket 260 wide. Each row sits behind the one before.
// `row` is the layer. The front of the basket is 6.
const BASKETS = {
  foods: { size: 78, spots: [
    { x: 91, y: 30, row: 5 }, { x: 20, y: 30, row: 5 }, { x: 162, y: 30, row: 5 },
    { x: 56, y: 2, row: 4 }, { x: 127, y: 2, row: 4 },
    { x: 91, y: -22, row: 3 }, { x: 22, y: -14, row: 3 }, { x: 160, y: -14, row: 3 },
    { x: 58, y: -46, row: 2 }, { x: 124, y: -46, row: 2 },
  ] },
  boxes: { size: 80, spots: [
    { x: 23, y: 41, row: 5 }, { x: 90, y: 46, row: 4 }, { x: 156, y: 41, row: 5 },
    { x: 55, y: 11, row: 3 }, { x: 125, y: 11, row: 3 },
  ] },
};

// --- New-day prices ---
const near = (a, b, least) => a.every((value, i) => Math.abs(value - b[i]) >= least && Math.abs(value - b[i]) <= 2);
// Every set of different prices from low to high, each within two dollars of its first price.
function priceDays(first, low, high) {
  let days = [];
  const add = day => {
    if (day.length === first.length) { days.push(day); return; }
    const start = first[day.length];
    for (let price = Math.max(low, start - 2); price <= Math.min(high, start + 2); price += 1) if (!day.includes(price)) add([...day, price]);
  };
  add([]);
  // Leave out a day that no other day can follow.
  for (;;) {
    const kept = days.filter(day => days.some(next => near(next, day, 1)));
    if (kept.length === days.length) return days;
    days = kept;
  }
}
function nextPrices({ days, prices }) {
  const choices = days.filter(day => near(day, prices, 1));
  return choices[Math.floor(Math.random() * choices.length)];
}

// --- State ---
const room = document.querySelector('#room');
const stage = document.querySelector('#stage');
// What's for sale in each market, with its own prices and its own basket. `bought` holds the numbers of the goods
// in the order she bought them.
function makeMarket(goods, drawings, low, high) {
  const prices = goods.map(good => good.price);
  return { goods, drawings, days: priceDays(prices, low, high), prices, bought: [] };
}
const markets = { foods: makeMarket(FOODS, MarketArt.PRODUCE, 1, 10), boxes: makeMarket(BOXES, MarketArt.BOXES, 11, 20) };
let chosenWallet = 0;
let market = markets.foods;
const wallet = () => WALLETS[chosenWallet];
let wanted = null;   // the good she is paying for
let busy = false;    // true from the checkmark until the food is in the basket, and while ones and a five change places
let taking = false;  // true while the shopkeeper takes the tray away
let trading = null;  // the column where ones are gathered in the middle, becoming a five or coming out of one
let looking = false; // true while the basket is laid out on the cloth
let layout = LAYOUTS.landscape;
let unit = 1;
const drags = new Map();

function save() {
  const kept = ({ prices, bought }) => ({ prices, bought });
  try {
    localStorage.setItem(STORE, JSON.stringify({ wallet: chosenWallet, foods: kept(markets.foods), boxes: kept(markets.boxes), sound: MarketSound.on }));
  } catch {
    // Private browsing may refuse. The game still works.
  }
}
function load() {
  try {
    let kept = JSON.parse(localStorage.getItem(STORE));
    if (!kept) return;
    if (kept.sound === false) MarketSound.on = false;
    // Before there was a choice of wallet, a game was saved with its prices and basket alone, and had ones and fives.
    if (kept.prices) kept = { wallet: 1, foods: kept };
    if (WALLETS[kept.wallet]) chosenWallet = kept.wallet;
    Object.entries(markets).forEach(([name, { goods, days }]) => {
      const { prices, bought } = kept[name] || {};
      // Prices from the first version, with five things for sale, don't fit. Then the basket doesn't either.
      if (!days.some(day => String(day) === String(prices))) return;
      markets[name].prices = prices;
      if (Array.isArray(bought) && new Set(bought).size === bought.length && bought.every(i => goods[i])) markets[name].bought = bought;
    });
  } catch {
    // Start fresh.
  }
  market = markets[wallet().market];
}

// --- Pieces on the stage ---
function piece(tag, className, html = '', label = '') {
  const el = document.createElement(tag);
  el.className = `piece ${className}`;
  el.innerHTML = html;
  if (tag === 'button') el.type = 'button';
  if (label) el.setAttribute('aria-label', label);
  stage.append(el);
  return el;
}
function place(el, { x, y, w, h }) {
  Object.entries({ x, y, w, h }).forEach(([key, value]) => { if (value !== undefined) el.style.setProperty(`--${key}`, value); });
}
const icon = inner => `<svg viewBox="0 0 24 24" aria-hidden="true">${inner}</svg>`;
const sun = '<circle cx="12" cy="12" r="4.2"/><path d="M12 2.6v2.6M12 18.8v2.6M2.6 12h2.6M18.8 12h2.6M5.4 5.4l1.8 1.8M16.8 16.8l1.8 1.8M18.6 5.4l-1.8 1.8M7.2 16.8l-1.8 1.8"/>';

MarketArt.install();
load();
const stallEl = piece('div', 'stall');
const shelvesEl = piece('div', 'shelves');
const awningEl = piece('div', 'awning');
const keeperEl = piece('div', 'keeper', MarketArt.shopkeeper(), 'The shopkeeper');
keeperEl.setAttribute('role', 'img');
const frontEl = piece('div', 'shelves-front', MarketArt.shelvesFront());
// Each market keeps its own food, price cards and places to tap. Only the open market's show.
Object.values(markets).forEach(m => {
  m.foods = m.goods.map(good => piece('div', `food ${good.id}`, m.drawings[good.id]()));
  m.cards = m.goods.map(() => piece('div', 'card'));
  m.crates = m.goods.map(() => piece('button', 'crate'));
});
const counterEl = piece('div', 'counter');
// The tray sits in a box that starts at the back of the counter and hides whatever is above it, so the tray
// can slide away behind the counter.
const offerEl = piece('div', 'offer');
const trayEl = piece('div', 'tray', `${MarketArt.tray()}<div class="taken"></div>`);
offerEl.append(trayEl);
const COLUMNS = [0, 1];
const placesEls = COLUMNS.map(column => {
  const el = document.createElement('div');
  el.className = 'places';
  el.innerHTML = MarketArt.places();
  el.style.left = `calc(${MarketArt.TRAY.columns[column]} * var(--u))`;
  el.style.top = `calc(${MarketArt.TRAY.top} * var(--u))`;
  trayEl.insertBefore(el, trayEl.lastElementChild);
  return el;
});
const glowEls = COLUMNS.map(() => piece('div', 'glow'));
const takenEl = trayEl.querySelector('.taken');
const armsEl = piece('div', 'arms', MarketArt.shopkeeperArms());
const walletBack = piece('div', 'wallet-back');
const STACKS = [1, 5, 10];
const stackEls = STACKS.map(value => piece('div', 'stack', MarketArt.pocketStack(value), `Stack of $${value} bills`));
stackEls.forEach(el => el.setAttribute('role', 'img'));
const walletFront = piece('div', 'wallet-front');
const basketBack = piece('div', 'basket-back', MarketArt.basketBack());
const basketFront = piece('div', 'basket-front', MarketArt.basketFront());
const basketButton = piece('button', 'basket-button', '', 'Look in the basket');
const checkButton = piece('button', 'check', `${icon('<path class="tick" d="M5 12.6l4.6 4.6L19.2 7"/>')}${icon(sun)}`, 'Pay');
const soundButton = piece('button', 'small sound', icon('<path d="M4 9.5v5h3.4l4.6 4v-13l-4.6 4z"/><path class="waves" d="M15.4 9.2a4 4 0 010 5.6M17.9 6.8a7.4 7.4 0 010 10.4"/><path class="crossed" d="M15.5 9.5l5 5M20.5 9.5l-5 5"/>'), 'Sound');
const backButton = piece('button', 'small back', icon('<path d="M5 5v5h5"/><path d="M5.6 10a7.2 7.2 0 11-.8 4.4"/>'), 'Put everything back');
const dayButton = piece('button', 'small day', icon(sun), 'New day, new prices');
const choiceEl = piece('div', 'choice', WALLETS.map(({ stacks, label }) => `<button type="button" aria-label="${label}">${stacks.map(value => `<i class="b${value}">${value}</i>`).join('')}</button>`).join(''), 'What is in the wallet');
choiceEl.setAttribute('role', 'group');
const choiceButtons = [...choiceEl.children];
const cloth = piece('div', 'cloth');
const bills = []; // made as she needs them, and used again
let orders = 0;

const onTray = () => bills.filter(bill => bill.zone === 'tray').sort((a, b) => a.order - b.order);
// Only bills lying on the tray pay. One still in her hand doesn't.
const laidDown = () => onTray().filter(bill => !bill.dragging);
const paid = () => laidDown().reduce((sum, bill) => sum + bill.value, 0);

// --- Drawing the state ---
// Where the front bill of a stack stands in its pocket, and where bill number n lies on the tray.
function stackSpot(value) {
  const { bill: w } = layout, { stacks, pockets } = wallet(), { pocket, x, y } = MarketArt.WALLETS[pockets];
  const i = Math.max(0, stacks.indexOf(value));
  return { x: layout.wallet.x + i * pocket + x[i], y: layout.wallet.y + y, w, h: w * 100 / 236 };
}
function traySpot(n) {
  const { columns, top, step } = MarketArt.TRAY, w = layout.bill;
  return { x: columns[Math.floor(n / 5)] + (128 - w) / 2, y: top + (n % 5) * step, w, h: w * 100 / 236 };
}
// For the ten foods, every bill on the tray belongs to a column: a $5 bill has one to itself, in the middle, and
// ones fill it from the top. The market boxes' bills simply lie in the order she put them down.
const opens = () => market === markets.foods;
const inColumn = column => onTray().filter(bill => bill.column === column);
const isFull = column => { const here = inColumn(column); return here.length === 5 && here.every(bill => bill.value === 1); };
function trayNumber(bill) {
  if (!opens()) return onTray().indexOf(bill);
  const middle = bill.value === 5 || trading === bill.column;
  return bill.column * 5 + (middle ? 2 : inColumn(bill.column).filter(other => other.value === 1).indexOf(bill));
}
// The column with room for one more bill of this value, or -1
function roomFor(value) {
  if (!opens()) return onTray().length < MOST ? 0 : -1;
  return COLUMNS.findIndex(column => {
    const here = inColumn(column);
    return value === 5 ? !here.length : here.length < 5 && here.every(bill => bill.value === 1);
  });
}
// After she takes bills back, ones move over from a part-filled second column, so that the first one is full.
function closeGap() {
  for (;;) {
    const [first, second] = COLUMNS.map(inColumn);
    if (!second.length || second.length === 5 || first.length >= 5 || [...first, ...second].some(bill => bill.value !== 1 || bill.dragging)) return;
    const last = second[second.length - 1];
    last.column = 0;
    last.order = orders += 1;
  }
}

function arrangeBills() {
  if (opens() && trading === null) closeGap();
  bills.forEach(bill => {
    if (!bill.dragging) {
      if (bill.zone === 'tray') {
        const n = trayNumber(bill), spot = traySpot(n);
        place(bill.el, { ...spot, x: layout.tray.x + spot.x, y: layout.tray.y + spot.y });
        // A $5 bill lies over the ones it is changing places with.
        bill.el.style.setProperty('--layer', 8 + n + (opens() && bill.value === 5 ? 1 : 0));
      } else place(bill.el, stackSpot(bill.value));
    }
    bill.el.dataset.zone = bill.zone;
    bill.el.classList.toggle('gone', bill.zone === 'stack' && !wallet().stacks.includes(bill.value));
    bill.el.setAttribute('aria-hidden', String(bill.zone !== 'tray'));
  });
  if (taking) return; // the places leave with the tray
  COLUMNS.forEach(column => {
    const here = opens() ? inColumn(column) : [];
    placesEls[column].classList.toggle('shown', trading === column || here.some(bill => bill.value === 5));
    glowEls[column].classList.toggle('shown', opens() && trading !== column && isFull(column) && !here.some(bill => bill.dragging));
  });
}

// Where good number i stands, with its price card and the place to tap, which is also the gold frame.
function shelfSpot(i, sold) {
  const { shelves, food, card } = layout;
  const across = shelves.w / 1000, down = shelves.h / 388;
  if (market === markets.foods) { // five crates to a shelf
    const left = shelves.x + MarketArt.crateX(i % 5) * across, w = 176 * across;
    const top = shelves.y + MarketArt.SHELVES[i < 5 ? 0 : 1] * down; // the top of the crate front
    return {
      food: { x: left + (w - food) / 2, y: top + 6 - food * 0.93, w: food, h: food },
      card: { x: left + (w - card.w) / 2, y: top + 3, ...card },
      crate: { x: left - 2, y: top - 104 * down, w: w + 4, h: 158 * down },
    };
  }
  // Three boxes on the top shelf and two on the bottom one. A sold box leaves its card standing on the shelf.
  const row = i < 3 ? 0 : 1, count = row ? 2 : 3, h = food * BOX_SHAPE;
  const gap = (shelves.w * 0.9 - 3 * food) / 3 * (row ? 2 : 1);
  const x = shelves.x + shelves.w / 2 - (count * food + (count - 1) * gap) / 2 + (row ? i - 3 : i) * (food + gap);
  const y = shelves.y + MarketArt.BOARDS[row] * down - h + 1;
  return {
    food: { x, y, w: food, h },
    card: { x: x + (food - card.w) / 2, y: sold ? y + h - card.h - 5 : y + h * 0.76 - card.h / 2, ...card },
    crate: { x: x - 9, y: y - 15, w: food + 18, h: h + 22 },
  };
}

function arrangeFood() {
  const { basket } = layout, { bought, foods, cards, crates } = market;
  const { size, spots } = BASKETS[wallet().market], scale = basket.w / 260;
  market.goods.forEach((good, i) => {
    const order = bought.indexOf(i), sold = order >= 0, on = shelfSpot(i, sold), spot = spots[order];
    place(foods[i], sold ? { x: basket.x + spot.x * scale, y: basket.y + spot.y * scale, w: size * scale, h: size * scale * on.food.h / on.food.w } : on.food);
    foods[i].classList.toggle('bought', sold);
    if (sold) foods[i].style.setProperty('--row', spot.row);
    place(cards[i], on.card);
    cards[i].classList.toggle('wanted', wanted === i);
    cards[i].classList.toggle('sold', sold);
    place(crates[i], on.crate);
    crates[i].disabled = sold;
    crates[i].setAttribute('aria-pressed', String(wanted === i));
  });
}

function drawPrices() {
  Object.values(markets).forEach(({ goods, prices, cards, crates }) => goods.forEach((good, i) => {
    cards[i].innerHTML = MarketArt.priceCard(prices[i]) + (goods === BOXES ? `<div class="holder">${MarketArt.cardHolder()}</div>` : '');
    crates[i].setAttribute('aria-label', `${good.name}, ${prices[i]} ${prices[i] === 1 ? 'dollar' : 'dollars'}`);
  }));
}

function drawCloth() {
  const { goods, drawings, prices, bought } = market;
  cloth.classList.toggle('shown', looking);
  cloth.classList.toggle('many', bought.length > 5);
  cloth.classList.toggle('boxes', market === markets.boxes);
  basketButton.disabled = !bought.length;
  basketButton.setAttribute('aria-expanded', String(looking));
  if (!looking) return;
  cloth.innerHTML = bought.map(i => `<div class="laid">${drawings[goods[i].id]()}<div class="laid-card">${MarketArt.priceCard(prices[i])}</div></div>`).join('');
}

function draw() {
  arrangeFood();
  arrangeBills();
  drawCloth();
  const soldOut = market.bought.length === market.goods.length;
  checkButton.dataset.action = soldOut ? 'day' : 'pay';
  checkButton.setAttribute('aria-label', soldOut ? 'New day, new prices' : 'Pay');
  checkButton.disabled = !soldOut && wanted === null;
  backButton.disabled = !market.bought.length;
  dayButton.classList.toggle('away', soldOut);
  soundButton.setAttribute('aria-pressed', String(MarketSound.on));
  choiceButtons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === chosenWallet)));
}

// Show the open market and the chosen wallet.
function setOut() {
  const { stacks, pockets } = wallet(), boxes = market === markets.boxes;
  shelvesEl.innerHTML = boxes ? MarketArt.boxShelves() : MarketArt.shelves();
  frontEl.classList.toggle('gone', boxes);
  Object.values(markets).forEach(m => [...m.foods, ...m.cards, ...m.crates].forEach(el => el.classList.toggle('gone', m !== market)));
  walletBack.innerHTML = MarketArt.walletBack(pockets);
  walletFront.innerHTML = MarketArt.walletFront(pockets);
  stackEls.forEach((el, i) => el.classList.toggle('gone', !stacks.includes(STACKS[i])));
}

let drawnFor = '';
function fit() {
  const css = getComputedStyle(room);
  const side = (a, b) => parseFloat(css[a]) + parseFloat(css[b]);
  const w = room.clientWidth - side('paddingLeft', 'paddingRight'), h = room.clientHeight - side('paddingTop', 'paddingBottom');
  const base = w > h ? LAYOUTS.landscape : LAYOUTS.portrait, { pockets, market: name } = wallet();
  const purse = MarketArt.WALLETS[pockets];
  layout = { ...base, ...base[name] };
  layout.wallet = { ...layout.wallet, w: purse.w, h: purse.h };
  unit = Math.min(w / layout.w, h / layout.h);
  stage.style.setProperty('--u', `${unit}px`);
  stage.style.width = `${layout.w * unit}px`;
  stage.style.height = `${layout.h * unit}px`;
  const { stall, shelves, keeper, tray, basket, top } = layout;
  // The counter fills the window from side to side and down to the bottom.
  const home = stage.getBoundingClientRect(), frame = room.getBoundingClientRect();
  const counter = { x: (frame.left - home.left) / unit, y: top, w: Math.ceil(frame.width / unit) + 1, h: Math.ceil((frame.bottom - home.top) / unit - top) };
  const drawn = `${stall.w} ${stall.h} ${counter.w} ${counter.h}`;
  if (drawn !== drawnFor) {
    drawnFor = drawn;
    stallEl.innerHTML = MarketArt.stall(stall.w, stall.h);
    awningEl.innerHTML = MarketArt.awning(stall.w);
    counterEl.innerHTML = MarketArt.counterTop(counter.w, counter.h);
  }
  const rim = 20; // room around the tray for its outline and shadow
  const offer = { x: tray.x - rim, y: top, w: tray.w + rim * 2, h: tray.y - top + tray.h + rim };
  stage.classList.add('still'); // resizing and turning the iPad move things at once, with no gliding
  for (const [el, box] of [[stallEl, stall], [awningEl, { ...stall, h: 62 }], [shelvesEl, shelves], [frontEl, shelves], [keeperEl, keeper], [armsEl, keeper],
    [cloth, { x: shelves.x - 4, y: shelves.y - 4, w: shelves.w + 8, h: shelves.h + 6 }], [counterEl, counter], [offerEl, offer], [trayEl, { ...tray, x: rim, y: tray.y - top }],
    [walletBack, layout.wallet], [walletFront, layout.wallet], [basketBack, basket], [basketFront, basket], [basketButton, basket], [checkButton, layout.check],
    [soundButton, layout.sound], [backButton, layout.back], [dayButton, layout.day], [choiceEl, layout.choice]]) place(el, box);
  trayEl.style.setProperty('--away', offer.h);
  glowEls.forEach((el, column) => { const spot = traySpot(column * 5); place(el, { x: tray.x + spot.x - 4, y: tray.y + spot.y - 4, w: spot.w + 8, h: 4 * MarketArt.TRAY.step + spot.h + 8 }); });
  stackEls.forEach((el, i) => { const spot = stackSpot(STACKS[i]); place(el, { x: spot.x, y: spot.y - 18 * spot.w / 128, w: spot.w, h: 72 * spot.w / 128 }); });
  stage.style.setProperty('--reach', (purse.pocket - layout.bill) / 2); // how far beside a stack a touch still counts
  draw();
  void stage.offsetWidth;
  stage.classList.remove('still');
}

// --- Playing ---
function clearOutline() { trayEl.classList.remove('again'); }

// Make a change all at once, with no gliding.
function atOnce(change) {
  if (stage.classList.contains('still')) { change(); return; }
  stage.classList.add('still');
  change();
  void stage.offsetWidth;
  stage.classList.remove('still');
}

function goHome(bill) {
  // A $5 bill made from ones goes back as five ones if her wallet has no fives.
  if (!wallet().stacks.includes(bill.value)) {
    const x = +bill.el.style.getPropertyValue('--x'), y = +bill.el.style.getPropertyValue('--y');
    const ones = spares(1, 5);
    bill.zone = 'stack';
    atOnce(() => {
      arrangeBills();
      ones.forEach((one, i) => place(one.el, { x, y: y + (i - 2) * 13 }));
    });
    ones.forEach(goHome);
    return;
  }
  bill.zone = 'stack';
  bill.landed = performance.now() + GLIDE;
}

function billsHome() {
  drags.forEach((bill, id) => { bill.dragging = false; bill.el.classList.remove('held'); goHome(bill); drags.delete(id); });
  bills.slice().forEach(bill => { if (bill.zone === 'tray') goHome(bill); });
}

// --- A $5 bill is five ones ---
// Bills waiting in the wallet, to put straight onto the tray
function spares(value, count) {
  const now = performance.now();
  const ready = bills.filter(bill => bill.value === value && bill.zone === 'stack' && !bill.dragging && bill.landed <= now).slice(0, count);
  while (ready.length < count) ready.push(makeBill(value));
  return ready;
}
function layDown(bill, column) {
  orders += 1;
  Object.assign(bill, { zone: 'tray', column, order: orders });
}

// Five ones slide together, and a $5 bill appears in their place.
async function joinOnes(column) {
  busy = true;
  clearOutline();
  const ones = inColumn(column);
  trading = column;
  stage.classList.add('trading');
  arrangeBills();
  await wait(SLIDE);
  const [five] = spares(5, 1);
  five.el.classList.add('faint');
  atOnce(() => { layDown(five, column); arrangeBills(); });
  five.el.classList.remove('faint');
  MarketSound.tap();
  await wait(FADE);
  atOnce(() => { ones.forEach(one => { one.zone = 'stack'; }); trading = null; arrangeBills(); });
  tradeDone();
}

// The $5 bill goes, and the five ones under it slide apart to fill the column.
async function openFive(five) {
  busy = true;
  clearOutline();
  const { column } = five;
  trading = column;
  stage.classList.add('trading');
  atOnce(() => { spares(1, 5).forEach(one => layDown(one, column)); arrangeBills(); });
  five.el.classList.add('faint');
  MarketSound.tap();
  await wait(FADE);
  atOnce(() => { five.zone = 'stack'; arrangeBills(); five.el.classList.remove('faint'); });
  trading = null;
  arrangeBills();
  await wait(SLIDE);
  tradeDone();
}
function tradeDone() {
  stage.classList.remove('trading');
  busy = false;
  restock();
}

function tapBill(bill) {
  if (busy || looking || !opens() || bill.zone !== 'tray') return;
  if (inColumn(bill.column).some(other => other.dragging)) return;
  if (bill.value === 5) openFive(bill);
  else if (isFull(bill.column)) joinOnes(bill.column);
}

function want(i) {
  if (busy || looking || market.bought.includes(i) || wanted === i) return;
  clearOutline();
  // Changing her mind: the bills on the tray go back to her wallet. Bills she laid down before choosing stay.
  if (wanted !== null) billsHome();
  wanted = i;
  MarketSound.tap();
  draw();
}

const wait = ms => new Promise(done => setTimeout(done, ms));

async function pay() {
  if (busy || looking || wanted === null) return;
  if (paid() !== market.prices[wanted]) {
    clearOutline();
    void trayEl.offsetWidth; // so a second try visibly draws the outline again
    trayEl.classList.add('again');
    return;
  }
  busy = true;
  clearOutline();
  MarketSound.ready();
  // The bills become part of the tray drawing, so they leave with it. The real ones go back to the wallet unseen.
  takenEl.innerHTML = laidDown().map(bill => {
    const { x, y, w, h } = traySpot(trayNumber(bill));
    return `<div style="left:calc(${x} * var(--u));top:calc(${y} * var(--u));width:calc(${w} * var(--u));height:calc(${h} * var(--u))">${MarketArt.bill(bill.value)}</div>`;
  }).join('');
  taking = true;
  atOnce(() => {
    onTray().filter(bill => !bill.dragging).forEach(bill => { bill.zone = 'stack'; });
    billsHome();
    arrangeBills();
  });
  glowEls.forEach(el => el.classList.remove('shown'));
  stage.classList.add('paid');
  await wait(PULL);
  taking = false;
  const food = market.foods[wanted];
  food.classList.add('flying');
  market.bought.push(wanted);
  wanted = null;
  takenEl.innerHTML = '';
  MarketSound.ding();
  stage.classList.remove('paid');
  save();
  draw();
  await wait(FLIGHT);
  food.classList.remove('flying');
  busy = false;
}

function startOver(newPrices) {
  if (busy) return;
  clearOutline();
  billsHome();
  market.bought = [];
  wanted = null;
  looking = false;
  if (newPrices) market.prices = nextPrices(market);
  drawPrices();
  draw();
  save();
  MarketSound.tap();
}

function look(open) {
  if (busy || open === looking) return;
  looking = open && market.bought.length > 0;
  draw();
}

// The grown-up chooses what is in her wallet. Bills on the tray go back first. What she chose stays chosen if the same
// things are still for sale.
function useWallet(i) {
  if (busy || i === chosenWallet) return;
  clearOutline();
  billsHome();
  chosenWallet = i;
  looking = false;
  if (market !== markets[wallet().market]) {
    market = markets[wallet().market];
    wanted = null;
  }
  setOut();
  fit();
  restock();
  save();
  MarketSound.tap();
}

// --- Dragging bills. Each finger carries its own bill. ---
function pointAt(event) {
  const box = stage.getBoundingClientRect();
  return { x: (event.clientX - box.left) / unit, y: (event.clientY - box.top) / unit };
}
const inside = (box, { x, y }) => x > box.x && x < box.x + box.w && y > box.y && y < box.y + box.h;
// She doesn't have to aim. A bill from her wallet goes to the tray if any of it touches the tray, or if she lets
// go anywhere but over the wallet. A bill from the tray goes back only when she takes it to the wallet.
function landsOnTray(bill, at, from) {
  const { tray, wallet: purse, bill: w } = layout, h = w * 100 / 236;
  const x = at.x - bill.grab.x, y = at.y - bill.grab.y, middle = { x: x + w / 2, y: y + h / 2 };
  if (from === 'tray') return !inside(purse, middle) && !inside(purse, at);
  const touches = x < tray.x + tray.w && x + w > tray.x && y < tray.y + tray.h && y + h > tray.y;
  return touches || !inside(purse, middle);
}

function makeBill(value) {
  const el = piece('div', 'bill', MarketArt.bill(value));
  const bill = { value, zone: 'stack', column: 0, order: 0, landed: 0, el };
  bills.push(bill);
  el.setAttribute('role', 'img');
  el.setAttribute('aria-label', `$${value} bill`);
  el.addEventListener('pointerdown', event => {
    if (event.button || busy || looking || bill.dragging || drags.has(event.pointerId)) return;
    event.preventDefault();
    clearOutline();
    el.setPointerCapture(event.pointerId);
    const at = pointAt(event);
    const box = el.getBoundingClientRect(), home = stage.getBoundingClientRect();
    const w = layout.bill, h = w * 100 / 236, keep = (value, most) => Math.max(0, Math.min(most, value));
    // Touching the pocket picks up the bill too, and then the bill comes to her finger.
    bill.grab = { x: keep(at.x - (box.left - home.left) / unit, w), y: keep(at.y - (box.top - home.top) / unit, h) };
    bill.dragging = true;
    bill.from = { x: event.clientX, y: event.clientY };
    bill.tapping = true;
    drags.set(event.pointerId, bill);
    el.classList.add('held');
    restock();
    place(el, { x: at.x - bill.grab.x, y: at.y - bill.grab.y });
  });
  el.addEventListener('pointermove', event => {
    if (drags.get(event.pointerId) !== bill) return;
    const at = pointAt(event);
    if (Math.hypot(event.clientX - bill.from.x, event.clientY - bill.from.y) > WIGGLE) bill.tapping = false;
    place(el, { x: at.x - bill.grab.x, y: at.y - bill.grab.y });
  });
  const release = event => {
    if (drags.get(event.pointerId) !== bill) return;
    drags.delete(event.pointerId);
    bill.dragging = false;
    el.classList.remove('held');
    const from = bill.zone;
    if (event.type === 'pointerup') {
      const column = from === 'tray' ? bill.column : roomFor(bill.value);
      if (!landsOnTray(bill, pointAt(event), from) || column < 0) goHome(bill);
      else if (from !== 'tray') {
        layDown(bill, column);
        MarketSound.tap();
      }
    }
    arrangeBills();
    if (event.type === 'pointerup' && from === 'tray' && bill.tapping) tapBill(bill);
  };
  el.addEventListener('pointerup', release);
  el.addEventListener('pointercancel', release);
  el.addEventListener('lostpointercapture', release);
  return bill;
}

// Every stack keeps a bill in front, ready to pick up. One still gliding home doesn't count yet.
function restock() {
  const now = performance.now();
  wallet().stacks.forEach(value => { if (!bills.some(bill => bill.value === value && bill.zone === 'stack' && !bill.dragging && bill.landed <= now)) makeBill(value); });
  arrangeBills();
}

placesEls.forEach((el, column) => el.addEventListener('click', () => { const five = inColumn(column).find(bill => bill.value === 5); if (five) tapBill(five); }));
Object.values(markets).forEach(m => m.crates.forEach((crate, i) => crate.addEventListener('click', () => want(i))));
choiceButtons.forEach((button, i) => button.addEventListener('click', () => useWallet(i)));
checkButton.addEventListener('click', () => (checkButton.dataset.action === 'day' ? startOver(true) : pay()));
backButton.addEventListener('click', () => startOver(false));
dayButton.addEventListener('click', () => startOver(true));
basketButton.addEventListener('click', () => look(!looking));
cloth.addEventListener('click', () => look(false));
soundButton.addEventListener('click', () => {
  MarketSound.on = !MarketSound.on;
  MarketSound.tap();
  save();
  draw();
});
document.addEventListener('contextmenu', event => event.preventDefault());

drawPrices();
setOut();
fit();
restock();
new ResizeObserver(fit).observe(room);

if ('serviceWorker' in navigator && (location.protocol === 'https:' || ['localhost', '127.0.0.1'].includes(location.hostname))) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
