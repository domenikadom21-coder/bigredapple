const bookingUrl = 'https://n59657.yclients.ru/company/76547/personal/select-services?rwg_token=ALcMQYZOuoSFjUpEcTU88DL4FCPI5pDdGuVXIVUfSGkemMZOpBD57mt9M6MySfD1UdMVVph9iwbCE6frCD82lfrVR62cF7OESw%3D%3D&o=';
const services = [
  {category:'Маникюр',name:'Покрытие лаком Dior',description:'Быстрый маникюр с покрытием премиального бренда',price:'1 200 ₽'},
  {category:'Маникюр',name:'Маникюр + гель-лак | Мастер',description:'Форма, обработка кутикулы и стойкое покрытие',price:'2 490 ₽'},
  {category:'Маникюр',name:'Маникюр + гель-лак | Топ-мастер',description:'Стойкое покрытие и гарантия 7 дней',price:'2 990 ₽'},
  {category:'Маникюр',name:'Маникюр + гель-лак | Ведущий мастер',description:'Экспертная работа и гарантия 7 дней',price:'3 590 ₽'},
  {category:'Маникюр',name:'Маникюр + гель-лак Френч',description:'Форма, покрытие и французский дизайн',price:'от 3 400 ₽'},
  {category:'Маникюр',name:'Маникюр с покрытием Hermes',description:'Премиальный лак Hermes, уход с кремом и маслом',price:'от 2 600 ₽'},
  {category:'Маникюр',name:'Маникюр + гель-лак Френч',description:'Классический дизайн и гарантия покрытия 7 дней',price:'от 3 200 ₽'},
  {category:'Маникюр',name:'Маникюр + лечебный лак',description:'Уход за ногтями с укрепляющим лечебным покрытием',price:'1 590–1 990 ₽'},
  {category:'Маникюр',name:'Японский маникюр',description:'Натуральный блеск и восстановление ногтей',price:'от 1 800 ₽'},
  {category:'Маникюр',name:'Мужской маникюр',description:'Аккуратный уход с сохранением естественности',price:'от 1 500 ₽'},
  {category:'Педикюр',name:'Педикюр + гель-лак | Мастер',description:'Уход за стопами, пальчиками и стойкое покрытие',price:'2 900 ₽'},
  {category:'Педикюр',name:'Педикюр + гель-лак | Топ-мастер',description:'Уход за стопами и стойкое покрытие',price:'3 500 ₽'},
  {category:'Педикюр',name:'Педикюр + гель-лак | Ведущий мастер',description:'Экспертный уход и стойкое покрытие',price:'4 300 ₽'},
  {category:'Педикюр',name:'Педикюр + гель-лак Френч',description:'Ухоженные стопы и элегантный французский дизайн',price:'от 4 000 ₽'},
  {category:'Педикюр',name:'Педикюр + лечебный лак',description:'Профессиональный уход и лечебное покрытие',price:'2 300–3 600 ₽'},
  {category:'Педикюр',name:'Мужской педикюр',description:'Комфортный уход с учётом мужских особенностей',price:'от 2 600 ₽'},
  {category:'Брови и ресницы',name:'Долговременная укладка бровей',description:'Форма и фиксация волосков до 6 недель',price:'от 1 950 ₽'},
  {category:'Брови и ресницы',name:'Коррекция и окрашивание бровей',description:'Идеальная форма и оттенок под ваш тип внешности',price:'от 1 500 ₽'},
  {category:'Брови и ресницы',name:'Ламинирование ресниц',description:'Изгиб, насыщенный цвет и выразительный взгляд',price:'от 2 200 ₽'},
  {category:'Брови и ресницы',name:'Коррекция и окрашивание бровей + ламинирование ресниц',description:'Комплекс для выразительного взгляда',price:'от 2 750 ₽'},
  {category:'Подология',name:'Консультация подолога',description:'Осмотр, рекомендации и индивидуальный план ухода',price:'500 ₽'},
  {category:'Подология',name:'Подологическая обработка стоп',description:'Работа с трещинами, наростами и натоптышами',price:'от 3 000 ₽'},
  {category:'Подология',name:'Установка титановой нити',description:'Коррекция вросших или деформированных ногтей',price:'4 000 ₽'},
  {category:'Подология',name:'Тампонирование',description:'Установка тампонады с фиксацией',price:'700 ₽'},
  {category:'Подология',name:'Удаление стержневой мозоли',description:'Индивидуально подобранный уход подолога',price:'1 000 ₽'},
  {category:'Подология',name:'Полная подологическая обработка',description:'Обработка стоп и пальцев любой степени сложности',price:'от 4 200 ₽'},
  {category:'Подология',name:'Укрепление ногтей IBX',description:'Восстанавливающая система для роста и здоровья ногтей',price:'1 200 ₽'},
  {category:'SPA',name:'Комплексный уход для кистей рук',description:'Питание, увлажнение и ощущение лёгкости',price:'700 ₽'},
  {category:'SPA',name:'Парафинотерапия рук',description:'Глубокое увлажнение и мягкость кожи',price:'800 ₽'},
  {category:'SPA',name:'Массаж стоп',description:'Расслабляющий уход после насыщенного дня',price:'1 000 ₽'},
  {category:'Комбо',name:'Комбо в 4 руки',description:'Маникюр + педикюр одновременно',price:'от 4 400 ₽'},
  {category:'Комбо',name:'Комбо в 6 рук',description:'Маникюр + педикюр + брови одновременно',price:'от 5 600 ₽'}
];

const list = document.querySelector('#service-list');
const tabs = [...document.querySelectorAll('.tab')];
const search = document.querySelector('.search input');
const moreButton = document.querySelector('[data-load-more]');
let activeCategory = 'all';
let showAll = false;

const introLabel = document.querySelector('.intro .section-label');
const servicesLabel = document.querySelector('.services-head .section-label');
const servicesCopy = document.querySelector('.services-head > div:nth-child(2)');
const servicesNote = document.querySelector('.services-head .services-note');
if (servicesCopy && servicesNote) servicesCopy.append(servicesNote);
const addSectionPhoto = (label, src, alt) => {
  if (!label) return;
  const visual = document.createElement('div');
  visual.className = 'section-visual';
  const photo = document.createElement('img');
  photo.className = 'section-photo';
  photo.src = src;
  photo.alt = alt;
  label.parentNode.insertBefore(visual, label);
  visual.append(label, photo);
};
addSectionPhoto(introLabel, 'assets/studio.png', 'Рабочее место мастера в студии Большое Красное Яблоко');
addSectionPhoto(servicesLabel, 'assets/studio-gallery.png', 'Светлый интерьер студии Большое Красное Яблоко');

const mastersSection = document.querySelector('#masters');
const editorialSection = document.querySelector('#journal');
if (mastersSection && editorialSection) editorialSection.before(mastersSection);

function renderServices(){
  const query = search.value.trim().toLowerCase();
  const filtered = services.filter(service => (activeCategory === 'all' || service.category === activeCategory) && (!query || `${service.name} ${service.description} ${service.category}`.toLowerCase().includes(query)));
  const visible = showAll ? filtered : filtered.slice(0, 8);
  list.innerHTML = visible.length ? visible.map((service,index) => `<article class="service-card"><span class="service-index">${String(index + 1).padStart(2,'0')}</span><div><h3>${service.name}</h3><p>${service.description}</p><a class="service-book" href="${bookingUrl}" target="_blank" rel="noreferrer">Записаться онлайн ↗</a></div><span class="service-price">${service.price}</span></article>`).join('') : '<p class="empty-state">Ничего не найдено. Попробуйте изменить запрос.</p>';
  moreButton.style.display = filtered.length > 8 ? 'block' : 'none';
  moreButton.innerHTML = showAll ? 'Свернуть список <span>↑</span>' : 'Показать все услуги <span>↓</span>';
}

tabs.forEach(tab => tab.addEventListener('click', () => { tabs.forEach(item => item.classList.remove('active')); tab.classList.add('active'); activeCategory = tab.dataset.category; showAll = false; renderServices(); }));
search.addEventListener('input', () => { showAll = false; renderServices(); });
moreButton.addEventListener('click', () => { showAll = !showAll; renderServices(); });
renderServices();

const header = document.querySelector('[data-header]');
window.addEventListener('scroll', () => header.classList.toggle('scrolled', window.scrollY > 20), {passive:true});
const menuToggle = document.querySelector('.menu-toggle');
menuToggle.addEventListener('click', () => { const open = header.classList.toggle('menu-open'); menuToggle.setAttribute('aria-expanded', String(open)); });
document.querySelectorAll('.main-nav a').forEach(link => link.addEventListener('click', () => { header.classList.remove('menu-open'); menuToggle.setAttribute('aria-expanded','false'); }));

const observer = new IntersectionObserver(entries => entries.forEach(entry => { if(entry.isIntersecting) entry.target.classList.add('revealed'); }), {threshold:.12});
document.querySelectorAll('section').forEach(section => { section.classList.add('reveal'); observer.observe(section); });
