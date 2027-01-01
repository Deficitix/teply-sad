// The bouquet uses the shop's existing makeMix / storedOption price and cart format.
(() => {
'use strict';
const get = id => document.getElementById(id);
const stemList = get('stems-list');
const wrapping = get('wrapping');
const ribbon = get('ribbon');
const wrapTone = get('wrap-tone');
const addMix = get('add-mix');
const summary = get('mix-review');
const showMix = get('show-mix');
const reset = get('reset-mix');
const apply = get('apply-example');
const tabs = [...builder.querySelectorAll('[role=tab]')];
const palette = {
  Розовый: '#ed9cb3', Белый: '#ffffff', Бордовый: '#781e3e', Жёлтый: '#f6cf45',
  Красный: '#c32339', Персиковый: '#ffb48f', Голубой: '#91b9e3', Сиреневый: '#bfabdf',
  Пудровый: '#e6bebc', Кремовый: '#faebca', Чёрный: '#292629', Натуральный: '#c79c69',
  Шоколадный: '#704631'
};
const example = [3, 3, 0, 0, 0, 3];
const toneByWrap = wraps.map(() => 0);
let activeMix;
let activeTab = 0;
let undo;
let loading = false;
const selected = group => Number(group.querySelector('input:checked')?.value || 0);
function selectItem(group,index) {
  group.querySelectorAll('input')[index].checked = true;
}
function swatches(group, colors, name, label, current = 0) {
  group.hidden = !colors.length;
  group.innerHTML = colors.map((color, i) => `
    <label title="${color}" style="--tone:${palette[color]}">
      <input type="radio" name="${name}" value="${i}" aria-label="${color}" ${i === current ? 'checked' : ''}>
      <span aria-hidden="true"></span>
    </label>`).join('');
  group.setAttribute('role', 'radiogroup');
  group.setAttribute('aria-label', label);
}

function finishOptions(group, options) {
  group.innerHTML = options.map(({name,fee}, i) => `
    <label class="finish-option">
      <input type="radio" name="${group.id}" value="${i}" ${i ? '' : 'checked'} aria-label="${name}, ${money.format(fee)}">
      <canvas width="172" height="154" aria-hidden="true"></canvas>
      <span class="finish-name">${name}</span>
      <span class="finish-price">${fee ? money.format(fee) : '0 ₽'}</span>
    </label>`).join('');
}
finishOptions(wrapping, wraps);
finishOptions(ribbon, ribbons.map((name,i) => ({name,fee:i ? 100 : 0})));
function setupWrap() {
  const index = selected(wrapping);
  const colors = wraps[index].colors;
  wrapTone.innerHTML = '<span class="tone-name"></span><div class="tones"></div>';
  wrapTone.hidden = !colors.length;
  get('trim-note').hidden = index < 3;
  swatches(wrapTone.querySelector('.tones'), colors, 'paper', 'Цвет оформления', toneByWrap[index]);
}
setupWrap();
wrapping.onchange = () => {
  setupWrap();
  updateMix();
};
wrapTone.onchange = () => {
  toneByWrap[selected(wrapping)] = selected(wrapTone);
  updateMix();
};
ribbon.onchange = () => updateMix();

const stems = mixFlowers.map(({id,name,colors,length}, i) => {
  const row = document.createElement('div');
  row.className = 'stem-card';
  row.innerHTML = `
    <canvas class="specimen" width="168" height="168" role="img"></canvas>
    <div class="stem-info"><h3>${name}</h3><span class="rate"></span></div>
    <div class="tones"></div>
    <div class="length-choice"><span aria-hidden="true"></span><select aria-label="${name}, длина стебля">
      ${lengthFees.map((fee,n) => `<option value="${n}">${length + n*10} см${fee ? ' · +' + fee + ' ₽' : ''}</option>`).join('')}
    </select></div>
    <div class="stepper">
      <button aria-label="Убрать один цветок — ${name}">−</button>
      <input type="text" inputmode="numeric" pattern="[0-9]+" value="0" aria-label="${name}, количество" aria-describedby="issue-${id}">
      <button aria-label="Добавить один цветок — ${name}">+</button>
    </div>
    <p class="count-error" hidden id="issue-${id}" role="alert"></p>`;
  stemList.append(row);
  const tones = row.querySelector('.tones');
  swatches(tones, colors, id, name + ', оттенок', i === 5 ? 1 : 0);
  const size = row.querySelector('select');
  const input = row.querySelector('.stepper input');
  tones.onchange = size.onchange = () => updateMix();
  input.onfocus = () => input.select();
  input.oninput = () => updateMix();
  input.onblur = () => {
    if (!input.value) input.value = '0';
    if (input.validity.valid && Number.isSafeInteger(+input.value)) input.value = String(+input.value);
    updateMix(false);
  };
  row.querySelectorAll('button').forEach((button, n) => {
    enableStemRepeat(button);
    button.onclick = () => {
      const current = input.getAttribute('aria-invalid') !== 'true' ? +input.value : 0;
      input.value = Math.max(0, current + (n ? 1 : -1));
      updateMix();
    };
  });
  return {row, tones, size, input, art:row.querySelector('canvas')};
});

function displayTab(index, reposition = true) {
  activeTab = index;
  tabs.forEach((tab,i) => {
    tab.tabIndex = index === i ? 0 : -1;
    tab.setAttribute('aria-selected', String(i === index));
    get(tab.getAttribute('aria-controls')).hidden = i !== index;
  });
  if (reposition && builder.getBoundingClientRect().top < 0) {
    window.scrollTo({top: builder.offsetTop, behavior:'instant'});
  }
}
tabs.forEach((tab,i) => {
  tab.onclick = () => displayTab(i);
  tab.onkeydown = event => {
    const next = { ArrowLeft:(i+2)%3, ArrowRight:(i+1)%3, Home:0, End:2 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    displayTab(next);
    tabs[next].focus({preventScroll:true});
  };
});

const draftKey = 'warm-garden-bouquet-v1';
function readDraft() {
  return {
    counts:stems.map(s => +s.input.value), colors:stems.map(s => selected(s.tones)),
    lengths:stems.map(s => +s.size.value), wrap:selected(wrapping),
    tones:[...toneByWrap], ribbon:selected(ribbon)
  };
}
function restore(draft) {
  const validList = (list,length,valid) => Array.isArray(list) && list.length === length &&
    list.every((value,i) => Number.isSafeInteger(value) && value >= 0 && valid(value,i));
  if (!draft || !validList(draft.counts,stems.length,() => true) ||
      !validList(draft.colors,stems.length,(n,i) => n < mixFlowers[i].colors.length) ||
      !validList(draft.lengths,stems.length,n => n < lengthFees.length) ||
      !validList(draft.tones,wraps.length,(n,i) => n === 0 || n < wraps[i].colors.length) ||
      !Number.isInteger(draft.wrap) || !wraps[draft.wrap] ||
      !Number.isInteger(draft.ribbon) || !ribbons[draft.ribbon]) return;
  stems.forEach((s,i) => {
    s.input.value = draft.counts[i];
    selectItem(s.tones,draft.colors[i]);
    s.size.value = draft.lengths[i];
  });
  selectItem(wrapping, draft.wrap);
  selectItem(ribbon, draft.ribbon);
  draft.tones.forEach((n,i) => { toneByWrap[i] = n; });
  setupWrap();
}
const initial = readDraft();
try { restore(JSON.parse(sessionStorage.getItem(draftKey))); } catch { /* Optional tab-local draft. */ }

reset.onclick = () => {
  const dest = undo || initial;
  undo = undo || !activeMix ? null : readDraft();
  restore(dest);
  updateMix(false);
};
apply.onclick = () => {
  stems.forEach((s,i) => { s.input.value = example[i]; });
  updateMix();
  tabs[activeTab].focus({preventScroll:true});
};
showMix.onclick = () => {
  summary.showModal();
};
summary.querySelectorAll('button').forEach(btn => btn.onclick = () => summary.close());
addMix.onclick = () => {
  if (!activeMix?.stems) return;
  changeQuantity(activeMix.key,1);
  cartDialog.showModal();
  cartDialog.scrollTop = 0;
};

function amountText(n) {
  const form = (n % 100 > 10 && n % 100 < 15) ? 'стеблей' :
    n % 10 === 1 ? 'стебель' : [2,3,4].includes(n % 10) ? 'стебля' : 'стеблей';
  return n.toLocaleString('ru-RU') + ' ' + form;
}

const preview = document.querySelector('#bouquet');

get('magnify').onclick = () => {
  if (builder.classList.contains('art-error')) {
    loadArt();
    return;
  }
  const enlarged = closeup.querySelector('canvas');
  enlarged.getContext('2d').clearRect(0,0,enlarged.width,enlarged.height);
  enlarged.getContext('2d').drawImage(preview, 0, 0);
  enlarged.setAttribute('aria-label', preview.getAttribute('aria-label'));
  closeup.showModal();
};
closeup.querySelector('.close').onclick = () => closeup.close();
const sheets = [...document.querySelectorAll('.arrangement img')];
const [heads, flowers, bases, trims] = sheets;
const ribbonColors = ['', '#f5e0b4', '#ec99b1', '#86173b', '#60703d'];

// Coordinates are fractions of the original studio sheets.
function headTile(species, color) {
  if (species === 0 || species === 4) {
    const tile = species === 0 ? color : 10 + color;
    return [heads, tile % 4 / 4, [.084, .37, .661][Math.floor(tile/4)], .25, .25];
  }
  const row = [0, 1, 0, 2, 0, 3][species];
  return [flowers, color / 4, row / 4, .25, .25];
}

function tile(sheet, index) {
  if (sheet === trims && index === 3) {
    // The frond shares the edge of its quadrant with the wrapping paper.
    return [trims,659/1254,639/1254,595/1254,615/1254];
  }
  return [sheet, index % 2 / 2, Math.floor(index / 2) / 2, .5, .5];
}

const materials = new Map();
function textile(source, color, exposure) {
  if (!color) return source;
  const [image, x, y, w, h] = source;
  const key = [image.id, x, y, color, exposure].join(':');
  if (!materials.has(key)) {
    const layer = document.createElement('canvas');
    layer.width = image.naturalWidth * w;
    layer.height = image.naturalHeight * h;
    const paint = layer.getContext('2d');
    const copy = () => paint.drawImage(image, x * image.naturalWidth, y * image.naturalHeight,
      layer.width, layer.height, 0, 0, layer.width, layer.height);
    paint.fillStyle = color;
    paint.fillRect(0, 0, layer.width, layer.height);
    // A neutral midpoint preserves the photographed creases and specular highlights.
    paint.globalCompositeOperation = 'hard-light';
    paint.filter = 'grayscale(1) brightness(' + exposure + ')';
    copy();
    paint.filter = 'none';
    paint.globalCompositeOperation = 'destination-in';
    copy();
    materials.set(key, [layer, 0, 0, 1, 1]);
  }
  return materials.get(key);
}


function baseTile(index,material) {
  const color = material === 'Натуральный' ? null : palette[material];
  if (index === 2) return textile(tile(trims,1),color,.76);
  return textile(tile(bases,index > 2 ? index-1 : index),color,[1,.88,0,.94,.83][index]);
}

function paintTile(canvas,[image,x,y,w,h]) {
  const ctx = canvas.getContext('2d');
  const iw = image.naturalWidth || image.width;
  const ih = image.naturalHeight || image.height;
  ctx.clearRect(0,0,canvas.width,canvas.height);
  const side = Math.min(canvas.width,canvas.height);
  ctx.drawImage(image,x*iw+1,y*ih+1,w*iw-2,h*ih-2,(canvas.width-side)/2,0,side,side);
}

// The stage is square. Coordinates below use the same space for the preview and zoom.
function drawArrangement(counts,design,total,wrap,target = preview) {
  const [tone,tie,...choices] = design;
  const amount = Math.min(65,total);
  const ctx = target.getContext('2d');
  ctx.resetTransform();
  ctx.clearRect(0,0,target.width,target.height);
  const density = target.width/720;
  ctx.scale(density,density);
  ctx.translate(-40,54);
  function place([image,x,y,w,h], cx,cy,width,height,angle=0,depth=0,mirror=false) {
    const iw = image.naturalWidth || image.width;
    const ih = image.naturalHeight || image.height;
    ctx.save();
    ctx.translate(cx,cy);
    ctx.rotate(angle);
    if (mirror) ctx.scale(-1,1);
    if (depth) {
      ctx.shadowBlur = depth*density;
      ctx.shadowOffsetX = depth*.125*density;
      ctx.shadowOffsetY = depth*.55*density;
      ctx.shadowColor = '#40131670';
    }
    ctx.drawImage(image,x*iw+1,y*ih+1,w*iw-2,h*ih-2,-width/2,-height/2,width,height);
    ctx.restore();
  }
  const boxed = wrap >= 3;
  const fullness = Math.min(1, .48 + Math.sqrt(amount)*.16);
  const baseWidth = 555*fullness;
  const base = baseTile(wrap,wraps[wrap].colors[tone]);
  const centerY = boxed ? 213 : 170;
  ctx.save();
  ctx.translate(407,[568,574,567,548,576][wrap]);
  ctx.scale(1, .10);
  const shadow = ctx.createRadialGradient(0,0,0,0,0,boxed ? baseWidth*.65 : amount <= 3 && !wrap ? 105 : 205);
  shadow.addColorStop(0,'#51271958');
  shadow.addColorStop(1,'#51271900');
  ctx.fillStyle = shadow;
  ctx.fillRect(-360,-360,720,720);
  ctx.restore();
  if (wrap === 0 && amount > 3) {
    place(base,400,342,baseWidth*.91,472);
  } else if (wrap === 1) {
    place(base,400,319,baseWidth*1.18,526);
  } else if (wrap === 2) {
    place(base,400,311,baseWidth*1.18,512);
  } else if (wrap === 3) {
    place(base,400,296,baseWidth*1.03,554);
  } else if (wrap === 4) {
    place(base,400,410,baseWidth*.98,366);
  }
  if (amount > 3 || wrap) {
    place(tile(trims,2),400,centerY+24,baseWidth*1.05,baseWidth*.67,.012);
    if (!boxed && amount > 4) {
      place(tile(trims,3),400-baseWidth*.346,centerY-35,baseWidth*.32,baseWidth*.32,.13,0,true);
      place(tile(trims,3),400+baseWidth*.355,centerY-15,baseWidth*.34,baseWidth*.34,.16);
    }
  }
  // Preserve every species when only a representative subset fits in the frame.
  const allocation = counts.map(n => Math.floor(n * amount / total) || (n ? 1 : 0));
  let difference = amount - allocation.reduce((sum,n) => sum+n,0);
  while (difference) {
    const sign = Math.sign(difference);
    const gaps = counts.map((n,i) => n && (sign > 0 || allocation[i] > 1) ?
      sign * (n*amount/total-allocation[i]) : -Infinity);
    allocation[gaps.indexOf(Math.max(...gaps))] += sign;
    difference -= sign;
  }
  const blooms = [];
  allocation.forEach((n,species) => {
    for (let j=0;j<n;j++) blooms.push({species,position:(j+.5)/n});
  });
  blooms.sort((a,b)=>a.position-b.position);
  const radius = Math.min(218,baseWidth*.40);
  const scale = Math.min(226,660/Math.sqrt(amount));
  const poses = {
    1:[[0,.05]],
    2:[[-.44,0],[.44,.06]],
    3:[[0,-.41],[-.51,.26],[.51,.26]],
    9:[[0,-.58],[-.59,-.68],[.62,-.52],[-.89,.03],[.90,.04],
       [-.21,.02],[.36,.31],[-.56,.68],[.01,.84]]
  };
  blooms.forEach((b,i) => {
    const theta = i*2.39996 + .4;
    const distance = Math.sqrt(i/Math.max(1,amount-1));
    const [x,y] = poses[amount]?.[i] || [Math.cos(theta)*distance,Math.sin(theta)*distance];
    const size = choices[b.species*2+1];
    b.x = 400+x*radius;
    b.y = centerY+y*radius*.59-(boxed ? 0 : (size-1)*13);
    b.width = scale*[1,.77,.9,1.10,.72,.96][b.species]*(.98+.068*Math.sin(i*5));
    b.angle = x*.39+Math.sin(i*2.3)*.2;
    if (b.species === 0 || b.species === 4) b.angle += i*1.79;
    b.depth = y;
    b.mirror = (i%2===0);
  });
  const left = Math.min(...blooms.map(b=>b.x-b.width/2));
  const right = Math.max(...blooms.map(b=>b.x+b.width/2));
  for (const b of blooms) b.x += 400-(left+right)/2;
  if (wrap === 0 && amount <= 3) {
    // Route each small stem from its own bloom to the binding instead of drawing a bundle.
    for (const b of blooms) {
      const offset = (b.x-400);
      const end = 400 - offset*.19;
      const gradient = ctx.createLinearGradient(end-6,569,end+6,569);
      gradient.addColorStop(0,'#4d5928');
      gradient.addColorStop(.34,'#899938');
      gradient.addColorStop(1,'#445320');
      ctx.strokeStyle = gradient;
      ctx.lineWidth = b.species === 4 ? 7 : 11;
      ctx.beginPath();
      ctx.moveTo(end,568);
      ctx.bezierCurveTo(end-2,491,396,445,400,390);
      ctx.quadraticCurveTo(403+offset*.38,286,b.x,b.y);
      ctx.stroke();
    }
    place(tile(trims,3),455,320,160,168,0);
    place(tile(trims,3),354,323,134,145,0,0,true);
  }
  for (const b of blooms.sort((a,b)=>a.depth-b.depth)) {
    place(headTile(b.species,choices[b.species*2]),b.x,b.y,b.width,b.width,b.angle,10,b.mirror);
  }
  if (tie) {
    const bow = textile(tile(trims,0),ribbonColors[tie],.82);
    const height = [210,181,155,170,178][wrap];
    place(bow,400,[430,455,474,462,451][wrap],height*1.14,height,-.045,9);
  }
}

let renderedKey = '';
function updateMix(changed = true) {
  if (changed) undo = null;
  const draft = readDraft();
  const wrap = wraps[draft.wrap];
  const tone = draft.tones[draft.wrap];
  const design = [tone, draft.ribbon];
  let invalid = false;
  if (wrap.colors.length) wrapTone.querySelector('.tone-name').textContent = 'Цвет · ' + wrap.colors[tone];
  stems.forEach(({row,input,art},i) => {
    const size = draft.lengths[i], color = draft.colors[i], count = draft.counts[i];
    const {name,colors,length,rate} = mixFlowers[i];
    design.push(color,size);
    const label = [name,colors[color],(length+10*size)+' см'].join(', ');
    row.querySelector('.length-choice span').textContent = (length + size*10) + ' см';
    art.setAttribute('aria-label',label);
    row.querySelector('.rate').textContent = money.format(rate + lengthFees[size]) + ' / шт.';
    const valid = input.validity.valid && Number.isSafeInteger(count) && count >= 0 &&
      Number.isSafeInteger(count * (rate + lengthFees[size]) * 99);
    invalid ||= !valid;
    const message = row.querySelector('.count-error');
    message.hidden = valid;
    message.textContent = valid ? '' : input.validity.valid ? 'Слишком большое количество.' : 'Введите целое число от нуля.';
    input.setAttribute('aria-invalid', String(!valid));
    input.previousElementSibling.disabled = !valid || count === 0;
    row.classList.toggle('selected', valid && count > 0);
  });
  activeMix = invalid ? null : makeMix(draft.counts, draft.wrap, design);
  const count = activeMix?.stems || 0;
  const price = count ? money.format(activeMix.price) : '0 ₽';
  addMix.disabled = showMix.disabled = !count;
  get('mix-count').textContent = activeMix ? amountText(count) : 'Проверьте состав';
  const result = activeMix ? price : '—';
  if (get('mix-price').textContent !== result) get('mix-price').textContent = result;
  get('fee-note').textContent = !activeMix ? 'Проверьте количество стеблей на вкладке «Цветы».' :
    count ? 'Сборка включена. Доставка отдельно.' :
    'Сборка и оформление · ' + money.format(activeMix.price) + '. Доставка отдельно.';
  get('mix-lines').innerHTML = count ? activeMix.lines.map(line =>
    `<div><span>${line.label}</span><span>${money.format(line.cost)}</span></div>`).join('') : '';
  summary.querySelector('strong').textContent = price;

  const saved = JSON.stringify(draft);
  reset.disabled = !undo && !!activeMix && saved === JSON.stringify(initial);
  reset.querySelector('span').textContent = undo ? 'Вернуть' : 'Сбросить';
  reset.setAttribute('aria-label', undo ? 'Отменить сброс' : 'Сбросить букет');
  if (activeMix) {
    try { sessionStorage.setItem(draftKey,saved); } catch { /* Continue without storage. */ }
  }
  apply.hidden = !!count || !activeMix;
  const sample = !count;
  const counts = sample ? example : draft.counts;
  const scene = sample ? makeMix(example,draft.wrap,design) : activeMix;
  apply.title = 'Взять за основу · ' + amountText(scene.stems) + ' · ' + money.format(scene.price);
  get('sample-label').textContent = builder.classList.contains('art-error') ? 'Фото не загрузилось' : sample ? 'Пример букета' : count > 65 ? 'Часть цветов скрыта' : 'Ваш букет';
  preview.setAttribute('aria-label',(sample ? 'Пример. ' : '') + scene.description);
  if (!sheets.every(img => img.naturalWidth && img.complete)) return;
  stems.forEach(({art},i) => {
    if (art.dataset.color === String(draft.colors[i])) return;
    paintTile(art,headTile(i, draft.colors[i]));
    art.dataset.color = draft.colors[i];
  });
  const wrapArt = wrapping.querySelectorAll('canvas');
  wrapArt.forEach((canvas,i) => {
    const material = wraps[i].colors[toneByWrap[i]];
    if (canvas.dataset.tone === String(toneByWrap[i])) return;
    paintTile(canvas, baseTile(i,material));
    canvas.dataset.tone = toneByWrap[i];
  });
  ribbon.querySelectorAll('canvas').forEach((canvas,i) => {
    if (canvas.dataset.painted) return;
    if (i) paintTile(canvas, textile(tile(trims,0),ribbonColors[i],.82));
    else {
      const ctx = canvas.getContext('2d');
      ctx.strokeStyle = '#aa8885';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(86,77,43,0,Math.PI*2);
      ctx.moveTo(55,108);
      ctx.lineTo(117,46);
      ctx.stroke();
    }
    canvas.dataset.painted = 'true';
  });
  if (renderedKey !== scene.key) {
    drawArrangement(counts, design, scene.stems, draft.wrap);
    renderedKey = scene.key;
  }
}

function drawCart() {
  if (!cartDialog.open) return;
  const cards = cartItems.querySelectorAll('canvas[data-arrangement]');
  if (!cards.length) return;
  if (!sheets.every(img => img.complete && img.naturalWidth)) {
    loadArt();
    return;
  }
  cards.forEach(canvas => {
    const mix = storedOption(canvas.dataset.arrangement);
    if (!mix?.design) return;
    drawArrangement(mix.counts,mix.design,mix.stems,mix.wrapIndex,canvas);
    canvas.hidden = false;
  });
}
new MutationObserver(drawCart).observe(cartDialog,{attributes:true, attributeFilter:['open']});
cartItems.addEventListener('cart-render',drawCart);

function loadArt() {
  if (loading) return;
  loading = true;
  builder.classList.remove('art-error');
  get('magnify').setAttribute('aria-label','Рассмотреть букет крупнее');
  const ready = () => {
    if (!builder.classList.contains('art-ready') && sheets.every(img => img.complete && img.naturalWidth)) {
      builder.classList.add('art-ready');
      get('magnify').disabled = false;
      if (!builder.hidden) updateMix(false);
      drawCart();
    }
  };
  get('magnify').disabled = true;
  sheets.forEach(image => {
    image.onload = ready;
    image.onerror = () => {
      builder.classList.add('art-error');
      get('magnify').disabled = false;
      get('magnify').setAttribute('aria-label','Загрузить фото ещё раз');
      get('sample-label').textContent = 'Фото не загрузилось';
      loading = false;
    };
    image.src = image.dataset.src;
  });
  ready();
}

const catalogSection = get('catalog');
const compose = get('compose');
function route() {
  const building = location.hash === '#builder';
  const wasBuilding = !builder.hidden;
  if (wasBuilding === building) return;
  hero.hidden = catalogSection.hidden = building;
  builder.hidden = !building;
  document.body.classList.toggle('building',building);
  scheduleSlide();
  if (building) {
    compose.setAttribute('aria-current','page');
    loadArt();
    updateMix(false);
    window.scrollTo({top:0,behavior:'instant'});
    get('studio-heading').focus({preventScroll:true});
  } else {
    compose.removeAttribute('aria-current');
    if (location.hash === '#catalog') catalogSection.scrollIntoView({behavior:'instant'});
    if (location.hash === '#delivery') get('delivery').scrollIntoView({behavior:'instant'});
  }
}
window.addEventListener('hashchange',route);
get('search-toggle').addEventListener('click',() => {
  if (!builder.hidden) {
    route();
    search.focus({preventScroll:true});
  }
});
route();
})();
