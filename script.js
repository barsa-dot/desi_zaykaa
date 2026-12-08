const search = document.querySelector('#search');
const groups = [...document.querySelectorAll('#menu details')];
const initiallyOpen = groups.map(group => group.open);
search.addEventListener('input', () => {
  const query = search.value.trim().toLowerCase();
  let matches = 0;
  groups.forEach((group, index) => {
    const category = group.querySelector('summary').textContent.toLowerCase();
    const dishes = [...group.querySelectorAll('li')];
    dishes.forEach(dish => {
      dish.hidden = !(category.includes(query) || dish.textContent.toLowerCase().includes(query));
      if (!dish.hidden) matches++;
    });
    group.hidden = dishes.every(dish => dish.hidden);
    group.open = query ? !group.hidden : initiallyOpen[index];
  });
  document.querySelector('#status').textContent = query ? (matches ? matches + (matches === 1 ? ' dish found' : ' dishes found') : 'No dishes found. Try another name.') : '';
});
const pages = [...document.querySelectorAll('main > section')];
function showPage() {
  const current = pages.find(page => '#' + page.id === location.hash) || pages[0];
  pages.forEach(page => { page.hidden = page !== current; });
  document.querySelectorAll('nav a').forEach(link => {
    if (link.hash === '#' + current.id) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  document.title = current.querySelector('h1,h2').textContent + ' | Desi Zayka';
  current.tabIndex = -1;
  if (location.hash) current.focus({preventScroll:true});
  window.scrollTo({top:0,behavior:'instant'});
}
window.addEventListener('hashchange', showPage);
showPage();

const choices = document.querySelector('#choices');
const selection = document.querySelector('#selection');
const selected = new Map();

function updatePlate() {
  selection.replaceChildren();
  let total = 0;
  for (const [dish, price] of selected) {
    const row = document.createElement('li');
    row.textContent = dish + ' · ₹' + price;
    selection.append(row);
    total += price;
  }
  if (!selected.size) selection.textContent = 'Choose a dish to begin.';
  document.querySelector('#total').textContent = '₹' + total;
  const message = 'Hello Desi Zayka! Could you confirm availability for ' + [...selected.keys()].join(', ') + '?';
  document.querySelector('#enquire').href = 'https://wa.me/919187130474' +
    (selected.size ? '?text=' + encodeURIComponent(message) : '');
}

for (const group of groups) {
  const panel = document.createElement('details');
  const heading = group.querySelector('summary').cloneNode(true);
  panel.append(heading);
  panel.open = heading.textContent.trim() === 'Paneer Specials';
  for (const row of group.querySelectorAll('li')) {
    const name = row.querySelector('span').firstChild.textContent.trim();
    const price = Number(row.querySelector('b').textContent.replace('₹', '').trim());
    const label = document.createElement('label');
    const box = document.createElement('input');
    box.type = 'checkbox';
    label.append(box, name + ' · ₹' + price);
    panel.append(label);
    box.addEventListener('change', () => {
      if (box.checked) selected.set(name, price);
      else selected.delete(name);
      updatePlate();
    });
  }
  choices.append(panel);
}
updatePlate();

const kitchenStories = {
  pitha: ['Poda pitha', 'poda-pitha', 'A slow-baked rice and lentil cake from Odisha, served in portions of four.'],
  paneer: ['Achari paneer', 'achari-paneer', 'Paneer, capsicum and onion meet yoghurt and pickling spices in this tangy curry.'],
  paratha: ['Aloo paratha', 'aloo-paratha', 'A potato, onion and spice filling tucked inside flatbread. The menu offers a portion of three.']
};
let featuredDish = kitchenStories.pitha[0];
const dishButtons = document.querySelectorAll('[data-story]');
for (const button of dishButtons) {
  button.addEventListener('click', () => {
    const [name, photo, note] = kitchenStories[button.dataset.story];
    featuredDish = name;
    document.querySelector('#dish-title').textContent = name;
    document.querySelector('#dish-note').textContent = note;
    const image = document.querySelector('#dish-image');
    image.src = 'images/' + photo + '.jpg';
    image.alt = name;
    dishButtons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  });
}
document.querySelector('#dish-menu').addEventListener('click', () => {
  search.value = featuredDish;
  search.dispatchEvent(new Event('input'));
});

const topic = document.querySelector('#enquiry-topic');
const message = document.querySelector('#enquiry-message');
const whatsappLink = document.querySelector('#contact-wa');
const drafts = new Map([
  ['Dish availability', message.value],
  ['Group meal', 'Hello Desi Zayka! I am planning a group meal. Could you help me with the menu and portions?'],
  ['Delivery enquiry', 'Hello Desi Zayka! Could you check delivery availability for my area?']
]);
function updateEnquiry() {
  drafts.set(topic.value, message.value);
  const text = message.value.trim();
  whatsappLink.href = 'https://wa.me/919187130474' + (text ? '?text=' + encodeURIComponent(text) : '');
}
topic.addEventListener('change', () => {
  message.value = drafts.get(topic.value);
  updateEnquiry();
});
message.addEventListener('input', updateEnquiry);
updateEnquiry();
