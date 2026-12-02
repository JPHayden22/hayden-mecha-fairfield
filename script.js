// Mobile navigation stays usable without a framework.
const toggle = document.querySelector('.nav-toggle');
const navigation = document.querySelector('#nav-links');
toggle.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!open));
  navigation.classList.toggle('open', !open);
});
navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) { toggle.setAttribute('aria-expanded', 'false'); navigation.classList.remove('open'); }
});

// Filter the existing cards; no menu data or prices are invented here.
const filters = document.querySelectorAll('.filter');
const cards = document.querySelectorAll('.menu-card');
filters.forEach((button) => button.addEventListener('click', () => {
  filters.forEach((item) => { item.classList.remove('active'); item.setAttribute('aria-pressed', 'false'); });
  button.classList.add('active'); button.setAttribute('aria-pressed', 'true');
  cards.forEach((card) => { card.hidden = button.dataset.filter !== 'all' && card.dataset.category !== button.dataset.filter; });
}));

// Dish preference takes priority, then flavor and appetite choose among verified items.
const form = document.querySelector('#bowl-form');
const result = document.querySelector('#quiz-result');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const dish = data.get('dish'), flavor = data.get('flavor'), size = data.get('size');
  let title, description;
  if (dish === 'bao') {
    title = flavor === 'mild' || (size === 'lighter' && flavor !== 'spicy') ? 'Shiitake Bao' : 'KFC Bao';
    description = title === 'Shiitake Bao' ? 'Try the shiitake bao with hoisin, scallions, kewpie, and cucumber.' : 'Try the Korean fried chicken bao with gochujang and pickled vegetables.';
  } else if (dish === 'pho') {
    title = size === 'hearty' && flavor === 'savory' ? 'Pho Tai' : 'Pho Ga';
    description = title === 'Pho Tai' ? 'Explore a classic pho with rare beef slices.' : 'Start with Mecha’s comforting chicken pho.';
  } else {
    title = flavor === 'spicy' ? 'Spicy Miso' : 'Shoyu Paitan';
    description = title === 'Spicy Miso' ? 'Explore red miso and chicken broth with pork belly and chili oil.' : 'Try chicken ramen with black garlic, nori, and scallions.';
  }
  document.querySelector('#result-title').textContent = title;
  document.querySelector('#result-description').textContent = description;
  form.hidden = true; result.hidden = false; result.querySelector('h3').focus();
});
document.querySelector('#result-title').setAttribute('tabindex', '-1');
document.querySelector('#restart').addEventListener('click', () => { form.reset(); result.hidden = true; form.hidden = false; form.querySelector('input').focus(); });
