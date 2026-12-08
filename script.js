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
