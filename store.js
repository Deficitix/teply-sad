const categories = [
  ['all', 'Все товары'],
  ['mix', 'Собрать букет'],
  ['flowers', 'Цветы'],
  ['bouquets', 'Букеты'],
  ['boxes', 'Цветы в коробке'],
  ['gifts', 'Подарки']
];

// У каждого сорта указаны цена за стебель и количества для трёх размеров.
const products = [
  {
    id: 'peonies', category: 'flowers', name: 'Розовые пионы',
    description: 'Пышные бутоны в оттенках розового зефира',
    story: 'Плотные бутоны постепенно раскрываются в крупные розовые чаши. Оставляем между ними немного воздуха, чтобы у каждого пиона было место расправить лепестки.',
    care: 'Подрежьте стебли и поставьте в прохладную воду. Оставьте вазу вдали от прямого солнца, чтобы пионы раскрывались медленнее. Меняйте воду каждый день.',
    flowers: [['Пион', 700, [5, 7, 11]]],
    finish: 'Сборка, крафт и атласная лента', fee: 400
  },
  {
    id: 'sky', category: 'bouquets', name: 'Голубая дымка',
    description: 'Голубые гортензии в глубокой синей гамме',
    story: 'Каждая шапка гортензии состоит из десятков мелких цветков. На изгибах лепестков оттенок меняется от небесного до чернильного. Для букета подойдёт ваза с широким горлом.',
    care: 'Гортензия быстро пьёт воду. Проверяйте уровень утром и вечером, каждый день обновляйте срезы.',
    flowers: [['Гортензия', 1350, [3, 5, 7]]],
    finish: 'Сборка и молочная матовая бумага', fee: 540
  },
  {
    id: 'dahlia', category: 'boxes', name: 'Сердце из роз',
    description: 'Алые розы в коробке в форме сердца',
    story: 'Плотные ряды красных роз повторяют контур сердца. Флорист выравнивает бутоны по высоте, чтобы рисунок читался сверху. В основании скрыта влажная губка, поэтому композицию можно дарить в ресторане или на работе.',
    care: 'Понемногу доливайте воду между стеблями прямо в губку. Берегите картонный бортик от влаги.',
    flowers: [['Роза', 200, [21, 31, 51]]],
    finish: 'Сборка, коробка и флористическая губка', fee: 1000
  },
  {
    id: 'tulips', category: 'flowers', name: 'Белые тюльпаны',
    description: 'Белые тюльпаны с длинными зелёными листьями',
    story: 'Белые бокалы на гибких стеблях продолжают расти даже в вазе. Мы оставляем длинные листья и свободно перевязываем букет, чтобы цветы могли мягко склониться к свету.',
    care: 'Налейте в вазу немного холодной воды и ежедневно меняйте её. Прямой срез удобно обновлять острым ножом.',
    flowers: [['Тюльпан', 220, [11, 15, 25]]],
    finish: 'Сборка и полупрозрачная бумага', fee: 330
  },
  {
    id: 'roses', category: 'bouquets', name: 'Красные розы',
    description: 'Красные розы с тёмной листвой в крафте с красной лентой',
    story: 'Розы насыщенного красного оттенка собраны по спирали в округлый букет. Флорист оставляет верхние листья по краю, а стебли перевязывает красной лентой.',
    care: 'Уберите листья ниже уровня воды. Ежедневно промывайте вазу и подрезайте стебли под углом.',
    flowers: [['Роза', 260, [11, 15, 25]]],
    finish: 'Сборка, крафт и лента', fee: 390
  },
  {
    id: 'daisy', category: 'bouquets', name: 'Полевые ромашки',
    description: 'Ветвистые ромашки в свободной полевой сборке',
    story: 'Белые лепестки и яркие жёлтые серединки на длинных ветвистых стеблях. На каждой ветке несколько соцветий, поэтому даже небольшой букет выглядит объёмным. Для него подойдёт простой стеклянный кувшин.',
    care: 'Снимите бумагу и удалите нижние листья. Меняйте воду каждый день, чтобы тонкие стебли оставались упругими.',
    flowers: [['Ромашка', 170, [11, 17, 25]]],
    finish: 'Сборка и натуральный крафт', fee: 330
  },
  {
    id: 'peach-box', category: 'boxes', name: 'Лимонный крем',
    description: 'Белые и жёлтые хризантемы в круглой коробке',
    story: 'Лимонно-жёлтые хризантемы обрамляют кремовую середину. Цветы посажены тесно, так что края соцветий почти смыкаются. Низкая композиция удобно встанет на журнальный столик или рабочий стол. Ваза не понадобится.',
    care: 'Каждый день увлажняйте губку через промежутки между цветами. Оставляйте композицию в прохладе.',
    flowers: [['Хризантема белая', 270, [9, 11, 15]], ['Хризантема жёлтая', 270, [6, 8, 10]]],
    finish: 'Сборка, коробка и флористическая губка', fee: 800
  },
  {
    id: 'gift-set', category: 'gifts', name: 'Цветы и шоколад',
    description: 'Красные розы и шоколадные конфеты',
    story: 'Красные розы и коробка конфет собраны в деревянном ящичке с ручкой. Открытку можно вложить между цветами. При выборе размера меняется только количество роз.',
    care: 'Достаньте мини-букет из коробки, обновите срезы и поставьте розы в узкую вазу. Конфеты храните в сухом прохладном месте.',
    flowers: [['Роза', 350, [3, 5, 7]]],
    finish: 'Конфеты, сборка и ящичек', fee: 900
  },
  {
    id: 'garden', category: 'bouquets', name: 'Утро в саду',
    description: 'Розовые пионы, садовые розы и белая эустома',
    story: 'Между пудровыми розами проступают россыпи белой гипсофилы. Сохраняем естественный изгиб внешних лепестков и собираем цветы в округлый букет. Короткая ручка удобно лежит в ладони.',
    care: 'Выберите устойчивую вазу с широким горлом. Обновляйте воду ежедневно и убирайте увядшие цветки по мере раскрытия остальных.',
    flowers: [['Роза', 550, [9, 13, 17]], ['Гипсофила', 400, [2, 4, 6]]],
    finish: 'Сборка, бумага и лента', fee: 550
  }
];

function makeOption(product, stems) {
  const sizes = product.sizes;
  const index = sizes.indexOf(stems);
  const amounts = [stems];
  if (product.flowers.length === 2) {
    // Между готовыми размерами плавно меняем долю второго сорта.
    const counts = product.flowers[1][2];
    const upper = sizes.findIndex(size => size >= stems);
    let second;
    if (upper > 0) {
      const fraction = (stems - sizes[upper - 1]) / (sizes[upper] - sizes[upper - 1]);
      second = counts[upper - 1] + fraction * (counts[upper] - counts[upper - 1]);
    } else {
      const edge = upper === 0 ? 0 : sizes.length - 1;
      second = stems * counts[edge] / sizes[edge];
    }
    amounts[1] = Math.min(stems - 1, Math.max(stems > 1 ? 1 : 0, Math.round(second)));
    amounts[0] -= amounts[1];
  }
  const price = product.flowers.reduce((sum, [, rate], i) => sum + rate * amounts[i], product.fee);
  const key = index === 0 ? product.id : product.id + '-' + stems;
  return { key, stems, price, index, amounts, product };
}

const mixFlowers = [
  ['peonies', 'Пион', ['Розовый', 'Белый', 'Бордовый'], 40],
  ['tulips', 'Тюльпан', ['Белый', 'Розовый', 'Жёлтый', 'Красный'], 30],
  ['roses', 'Роза', ['Красный', 'Белый', 'Розовый', 'Персиковый'], 50],
  ['sky', 'Гортензия', ['Голубой', 'Белый', 'Розовый', 'Сиреневый'], 40],
  ['daisy', 'Ромашка', ['Белый', 'Жёлтый'], 30],
  ['garden', 'Садовая роза', ['Пудровый', 'Кремовый', 'Персиковый'], 40]
].map(([id, name, colors, length]) => {
  const product = products.find(item => item.id === id);
  return { id, name, colors, length, rate: product.flowers[0][1] };
});
const wraps = [
  { name: 'Без упаковки', fee: 200, colors: [] },
  { name: 'Крафт', fee: 350, colors: ['Натуральный', 'Белый', 'Чёрный'] },
  { name: 'Матовая бумага', fee: 450, colors: ['Пудровый', 'Кремовый', 'Сиреневый', 'Бордовый'] },
  { name: 'Плетёная корзина', fee: 950, colors: ['Натуральный', 'Белый', 'Шоколадный'] },
  { name: 'Круглый бокс', fee: 800, colors: ['Кремовый', 'Розовый', 'Чёрный', 'Бордовый'] }
];
const ribbons = ['Без ленты', 'Айвори', 'Розовая', 'Бордовая', 'Оливковая'];
const lengthFees = [0, 40, 80];

function makeMix(counts, wrapIndex, design) {
  const wrap = wraps[wrapIndex];
  if (!wrap || counts.length !== mixFlowers.length ||
      counts.some(count => !Number.isSafeInteger(count) || count < 0)) return null;
  const [tone, ribbon, ...choices] = design || [0, 0];
  if (design && (choices.length !== counts.length * 2 || !ribbons[ribbon] ||
      (tone !== 0 && !wrap.colors[tone]))) return null;
  const lines = [];
  const keyParts = design ? ['custom', wrapIndex, tone, ribbon] : ['mix', wrapIndex];
  for (const [i, flower] of mixFlowers.entries()) {
    const count = counts[i];
    const color = count && design ? choices[2 * i] : 0;
    const size = count && design ? choices[2 * i + 1] : 0;
    if (!flower.colors[color] || lengthFees[size] === undefined) return null;
    keyParts.push(count);
    if (design) keyParts.push(color, size);
    if (!count) continue;
    const label = [flower.name, flower.colors[color], flower.length + size * 10 + ' см'].join(' · ');
    lines.push({ label: label + ' × ' + count, cost: (flower.rate + lengthFees[size]) * count });
  }
  const stems = counts.reduce((sum, count) => sum + count, 0);
  const finish = wrap.colors.length ? wrap.name + ' · ' + wrap.colors[tone] : wrap.name;
  lines.push({ label: 'Сборка · ' + finish, cost: wrap.fee });
  if (ribbon) lines.push({ label: 'Лента · ' + ribbons[ribbon], cost: 100 });
  if (!design) lines.push({ label: 'Лента', cost: 0 });
  const price = lines.reduce((sum, line) => sum + line.cost, 0);
  if (!Number.isSafeInteger(price * 99)) return null;
  return {
    key: keyParts.join('-'),
    product: { name: 'Свой букет' }, stems, lines, price, counts, design, wrapIndex,
    description: lines.map(line => line.label).join(', ')
  };
}

function storedOption(key) {
  if (key.startsWith('custom-')) {
    const [wrap, tone, ribbon, ...parts] = key.slice(7).split('-').map(Number);
    const counts = parts.filter((_, i) => i % 3 === 0);
    const choices = parts.filter((_, i) => i % 3 !== 0);
    const mix = makeMix(counts, wrap, [tone, ribbon, ...choices]);
    return mix?.stems && mix.key === key ? mix : null;
  }
  if (key.startsWith('mix-')) {
    const [wrapIndex, ...counts] = key.slice(4).split('-').map(Number);
    const mix = makeMix(counts, wrapIndex);
    return mix?.stems && mix.key === key ? mix : null;
  }
  const product = products.find(item => key === item.id || key.startsWith(item.id + '-'));
  if (!product) return null;
  if (key === product.id) return product.options[0];
  const stems = Number(key.slice(product.id.length + 1));
  if (!Number.isSafeInteger(stems) || stems < 1) return null;
  const option = makeOption(product, stems);
  return option.key === key && Number.isSafeInteger(option.price * 99) ? option : null;
}

for (const product of products) {
  product.sizes = product.flowers[0][2].map((_, i) =>
    product.flowers.reduce((sum, [, , counts]) => sum + counts[i], 0));
  product.options = product.sizes.map(stems => makeOption(product, stems));
  product.price = makeOption(product, 1).price;
}


const storageKey = 'warm-garden-cart';
const money = new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 });
const categoryList = document.querySelector('#categories');
const catalog = document.querySelector('#products');
const cartDialog = document.querySelector('#cart');
const cartItems = document.querySelector('#cart-items');
const cartCount = document.querySelector('#cart-count');
const cartTotal = document.querySelector('#cart-total');
const checkoutButton = document.querySelector('#checkout');
const orderForm = document.querySelector('#order');
const orderStatus = document.querySelector('#order-status');
let selectedCategory = 'all';
let cart = readCart();

function readCart() {
  try {
    const savedCart = JSON.parse(localStorage.getItem(storageKey)) || {};
    return Object.fromEntries(Object.entries(savedCart)
      .filter(([key, count]) => storedOption(key) && Number.isInteger(count) && count > 0)
      .map(([key, count]) => [key, Math.min(count, 99)]));
  } catch {
    return {};
  }
}

function changeQuantity(id, delta) {
  const quantity = Math.min(99, Math.max(0, (cart[id] || 0) + delta));
  if (quantity) cart[id] = quantity;
  else delete cart[id];
  try {
    localStorage.setItem(storageKey, JSON.stringify(cart));
  } catch {
    // The basket still works in this tab when browser storage is unavailable.
  }
  orderStatus.textContent = '';
  renderCart();
}

const search = document.querySelector('#query');
const sort = document.querySelector('#sort');
const details = document.querySelector('#details');

function enableStemRepeat(button) {
  let timer;
  let repeated = false;
  function stop() {
    clearTimeout(timer);
  }
  function repeat() {
      if (button.disabled || !button.getClientRects().length || cartDialog.open) return;
    repeated = true;
    button.click();
    timer = setTimeout(repeat, 100);
  }
  button.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0 || button.disabled) return;
    stop();
    repeated = false;
    button.setPointerCapture(event.pointerId);
    timer = setTimeout(repeat, 350);
  });
  button.addEventListener('pointermove', event => {
    if (!button.hasPointerCapture(event.pointerId)) return;
    const rect = button.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) {
      stop();
      button.releasePointerCapture(event.pointerId);
    }
  });
  // Пропускаем завершающий клик мыши или касания после автоповтора.
  button.addEventListener('click', event => {
    if (repeated && event.detail > 0) event.stopImmediatePropagation();
  }, true);
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    button.addEventListener(type, stop);
  }
  button.addEventListener('contextmenu', event => event.preventDefault());
  details.addEventListener('close', stop);
  window.addEventListener('blur', stop);
  document.addEventListener('visibilitychange', stop);
}

details.querySelectorAll('.stem-picker button').forEach(enableStemRepeat);

function showProduct(id) {
  const product = products.find(item => item.id === id);
  details.querySelector('.photo').style.cssText = photoStyle(product);
  details.querySelector('h2').textContent = product.name;
  details.querySelector('.story').textContent = product.story;
  details.querySelector('.care').textContent = product.care;
  details.querySelector('details').open = false;
  const sizes = details.querySelector('.sizes');
  const add = details.querySelector('.primary');
  sizes.innerHTML = product.options.map(({ stems, index }) =>
    `<button aria-pressed="false" data-option="${index}">${stems} шт.</button>`).join('');

  const input = details.querySelector('#stems');
  const less = details.querySelector('#less');
  const more = details.querySelector('#more');
  const error = details.querySelector('#stem-error');
  const breakdown = details.querySelector('.breakdown');
  function refreshPrice() {
    const stems = Number(input.value);
    const option = input.validity.valid && Number.isSafeInteger(stems) && stems > 0
      ? makeOption(product, stems) : null;
    const valid = Boolean(option && Number.isSafeInteger(option.price * 99));
    error.hidden = valid;
    input.setAttribute('aria-invalid', !valid);
    less.disabled = !valid || stems === 1;
    add.disabled = !valid;
    for (const button of sizes.children) {
      button.setAttribute('aria-pressed', valid && Number(button.dataset.option) === option.index);
    }
    if (!valid) {
      breakdown.replaceChildren();
      add.textContent = 'Укажите количество';
      add.onclick = null;
      return;
    }
    const rows = product.flowers.map(([name, rate], i) => {
      const amount = option.amounts[i];
      if (!amount) return '';
      return `<div><span>${name} · ${amount} × ${money.format(rate)}</span><b>${money.format(amount * rate)}</b></div>`;
    });
    rows.push(`<div><span>${product.finish}</span><b>${money.format(product.fee)}</b></div>`);
    breakdown.innerHTML = rows.join('');
    add.textContent = 'В корзину · ' + money.format(option.price);
    add.onclick = () => {
      changeQuantity(option.key, 1);
      details.close();
      cartDialog.showModal();
    };
  }
  function setStems(value) {
    input.value = value;
    refreshPrice();
  }
  input.oninput = refreshPrice;
  input.onfocus = () => input.select();
  less.onclick = () => setStems(Number(input.value) - 1);
  more.onclick = () => setStems(add.disabled ? 1 : Number(input.value) + 1);
  sizes.onclick = event => {
    const button = event.target.closest('[data-option]');
    if (button) setStems(product.sizes[button.dataset.option]);
  };
  setStems(product.sizes[0]);
  details.showModal();
  details.scrollTop = 0;
}

function photoStyle(product) {
  return `background-image:url("assets/${product.id}.jpg")`;
}


const builder = document.querySelector('#builder');
const closeup = document.querySelector('#closeup');

function renderCatalog() {
  const term = search.value.trim().toLowerCase();
  const items = products.filter(product => {
    const matches = selectedCategory === 'all' || selectedCategory === product.category;
    return matches && (product.name + ' ' + product.description).toLowerCase().includes(term);
  });
  if (sort.value === 'asc') items.sort((a,b) => a.price - b.price);
  if (sort.value === 'desc') items.sort((a,b) => b.price - a.price);
  catalog.innerHTML = items.map(product => `
    <article>
      <button class="photo" aria-label="Подробнее о товаре ${product.name}" data-view="${product.id}"></button>
      <h3><button data-view="${product.id}">${product.name}</button></h3>
      <p>${product.description}</p>
      <div class="row">
        <strong>от ${money.format(product.price)}</strong>
        <button class="add" data-view="${product.id}">Выбрать размер</button>
      </div>
    </article>`).join('') || '<p>По вашему запросу ничего не найдено.</p>';
  catalog.querySelectorAll('.photo').forEach((button, index) => {
    button.style.cssText = photoStyle(items[index]);
  });
}

document.addEventListener('click', event => {
  const trigger = event.target.closest('[data-view]');
  if (trigger) showProduct(trigger.dataset.view);
});
details.querySelector('.close').onclick = () => details.close();
sort.onchange = renderCatalog;
search.oninput = renderCatalog;
document.querySelector('#search-toggle').onclick = () => {
  if (!builder.hidden) location.hash = 'catalog';
  search.parentElement.hidden = false;
  categoryList.querySelector('[data-category="all"]').click();
  search.focus({ preventScroll: true });
  document.querySelector('#catalog').scrollIntoView();
};
document.querySelector('#clear').onclick = () => {
  search.value = '';
  search.parentElement.hidden = true;
  renderCatalog();
};

const hero = document.querySelector('.hero');
const slides = [
  ['peonies', 'Цветы сезона', 'Время <i>пионов</i>'],
  ['garden', 'Выбор флориста', 'Утро <i>в саду</i>'],
  ['tulips', 'Монобукеты', 'Белые <i>тюльпаны</i>']
];
const pause = hero.querySelector('#pause');
const slideInterval = 8500;
let paused = true;
let current = 0;
let timer;

function scheduleSlide() {
  clearTimeout(timer);
  const stopped = !builder.hidden || paused || details.open || cartDialog.open || closeup.open;
  hero.classList.toggle('paused', stopped);
  pause.textContent = paused ? '▷' : 'Ⅱ';
  pause.setAttribute('aria-label', paused ? 'Продолжить показ' : 'Поставить на паузу');
  if (stopped) return;
  timer = setTimeout(() => moveSlide(1), current === 0 ? 10000 : slideInterval);
}

function moveSlide(step) {
  current = (current + step + slides.length) % slides.length;
  hero.classList.toggle('botanical', current === 0);
  const [id, label, title] = slides[current];
  hero.querySelectorAll('.scene').forEach((scene, index) => scene.classList.toggle('active', index === current));
  hero.querySelector('.kicker').textContent = label;
  hero.querySelector('h1').innerHTML = title;
  hero.querySelector('.feature').dataset.view = id;
  hero.querySelector('.track div').style.transform = 'translateX(' + current * 100 + '%)';
  scheduleSlide();
}
pause.onclick = () => {
  paused = !paused;
  scheduleSlide();
};
document.querySelector('#next').onclick = () => moveSlide(1);
document.querySelector('#prev').onclick = () => moveSlide(-1);
for (const dialog of [details, cartDialog, closeup]) {
  new MutationObserver(scheduleSlide).observe(dialog, { attributes: true, attributeFilter: ['open'] });
}
let startX;
hero.addEventListener('touchstart', event => { startX = event.touches[0].clientX; }, { passive: true });
hero.addEventListener('touchend', event => {
  const delta = event.changedTouches[0].clientX - startX;
  if (Math.abs(delta) > 65) moveSlide(delta < 0 ? 1 : -1);
});
scheduleSlide();


function renderCart() {
  const items = Object.keys(cart).map(id => {
    const option = storedOption(id);
    return { id, name: option.product.name, price: option.price, stems: option.stems, description: option.description, lines: option.lines };
  });
  const count = items.reduce((total, { id }) => total + cart[id], 0);
  const total = items.reduce((sum, { id, price }) => sum + cart[id] * price, 0);
  cartCount.textContent = count;
  cartItems.innerHTML = items.map(({ id, name, price, stems, description, lines }) => {
    const controls = `<div class="quantity">
        <button type="button" data-decrease="${id}" aria-label="Уменьшить количество: ${name}">−</button>
        <span>${cart[id]}</span>
        <button type="button" data-increase="${id}" aria-label="Увеличить количество: ${name}">+</button>
        <button type="button" data-remove="${id}" aria-label="Удалить: ${name}">×</button>
      </div>`;
    if (id.startsWith('custom-')) {
      return `<div class="cart-row custom-row">
        <div class="cart-bouquet">
          <canvas width="240" height="240" data-arrangement="${id}" aria-hidden="true" hidden></canvas>
          <div><strong>${name}</strong><small>Стеблей · ${stems}</small>
            <details><summary>Состав и оформление</summary>
              ${lines.map(line => '<p>' + line.label + '</p>').join('')}
            </details>
          </div>
        </div>
        <div class="row"><strong>${money.format(price * cart[id])}</strong>${controls}</div>
      </div>`;
    }
    return `<div class="cart-row"><div><strong>${name}</strong>${description ? '<small>' + description + '</small>' : ''}<small>${stems} шт. в композиции · ${money.format(price)} × ${cart[id]}</small>${money.format(price * cart[id])}</div>${controls}</div>`;
  }).join('') || '<p>Корзина пока пуста.</p>';
  cartItems.dispatchEvent(new Event('cart-render'));
  cartTotal.textContent = `Сумма по товарам · ${money.format(total)}`;
  cartTotal.hidden = !count;
  if (!count) orderForm.hidden = true;
  checkoutButton.hidden = !count || !orderForm.hidden;
}

categoryList.innerHTML = categories.map(([id, name]) => `<button type="button" class="category" data-category="${id}" aria-pressed="${id === selectedCategory}">${name}</button>`).join('');

categoryList.addEventListener('click', event => {
  const button = event.target.closest('[data-category]');
  if (!button) return;
  if (button.dataset.category === 'mix') {
    location.hash = 'builder';
    return;
  }
  categoryList.querySelector('[aria-pressed="true"]').setAttribute('aria-pressed', 'false');
  button.setAttribute('aria-pressed', 'true');
  selectedCategory = button.dataset.category;
  renderCatalog();
});

cartItems.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  const action = Object.keys(button.dataset)[0];
  const id = button.dataset[action];
  const delta = { increase: 1, decrease: -1, remove: -99 }[action];
  changeQuantity(id, delta);
  const nextButton = cartItems.querySelector(`[data-${action}="${id}"]`) || cartItems.querySelector('button');
  (nextButton || document.querySelector('#close-cart')).focus();
});

document.querySelector('#open-cart').addEventListener('click', () => cartDialog.showModal());
document.querySelector('#close-cart').addEventListener('click', () => cartDialog.close());
checkoutButton.addEventListener('click', () => {
  checkoutButton.hidden = true;
  orderForm.hidden = false;
  orderStatus.textContent = '';
  orderForm.elements.name.focus();
});

orderForm.addEventListener('submit', event => {
  event.preventDefault();
  orderStatus.textContent = 'Пробная заявка заполнена. Письмо не отправлено.';
  orderStatus.focus();
});

renderCatalog();
renderCart();

const menu = document.querySelector('#menu');
function toggleMenu(state) {
  menu.setAttribute('aria-expanded', String(state));
}
menu.onclick = () => toggleMenu(menu.getAttribute('aria-expanded') !== 'true');
document.addEventListener('click', e => {
  if (!menu.contains(e.target)) toggleMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    toggleMenu(false);
    menu.focus();
  }
});

document.querySelector('#links a').onclick = () => {
  document.querySelector('#clear').click();
  categoryList.querySelector('[data-category="all"]').click();
};
