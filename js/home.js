// Данные и выбранная четверть

let topics = [];
let selectedQuarter = null;

const panel = document.getElementById('course-topics');
const cards = document.querySelectorAll('.quarter-card');
const grid = document.querySelector('.courses__grid');
const mobileScreen = window.matchMedia('(max-width: 600px)');

const search = document.getElementById('topics-search');
const sort = document.getElementById('topics-sort');
const sortControl = document.getElementById('sort-control');
const refresh = document.getElementById('topics-refresh');
const info = document.getElementById('topics-info');

const list = document.getElementById('topics-list');
const status = document.getElementById('topics-status');
const title = document.getElementById('topics-title');

let loadState = 'loading';

// Загрузка данных из Supabase

async function refreshTopics() {
    loadState = 'loading';
    refresh.disabled = true;
    info.textContent = 'Загрузка данных...';
    renderTopics();

    try {
        topics = await loadTopics();
        loadState = 'ready';

        info.textContent = 'Всего тем в учебнике: ' + topics.length;

    } catch (error) {
        loadState = 'error';
        info.textContent = 'Не удалось загрузить данные';
        console.error(error);

    } finally {
        refresh.disabled = false;
        renderTopics();
    }
}


// Переключение четвертей

cards.forEach(card => {
    card.addEventListener('click', () => {
        const quarter = Number(card.dataset.quarter);

        selectedQuarter = selectedQuarter === quarter
            ? null
            : quarter;

        renderTopics();
    });
});


// Обработка действий пользователя

search.addEventListener('input', renderTopics);
sort.addEventListener('change', renderTopics);
refresh.addEventListener('click', refreshTopics);
mobileScreen.addEventListener('change', renderTopics);

// Подготовка текста для поиска

function normalize(text) {
    return text.toLowerCase().replace(/ё/g, 'е').trim();
}

// Расположение оглавления

function positionTopics(query) {
    if (mobileScreen.matches && query === '' && selectedQuarter !== null) {
        const card = document.querySelector(
            '.quarter-card[data-quarter="' + selectedQuarter + '"]'
        );

        card.after(panel);
    } else {
        grid.after(panel);
    }
}
// Отображение тем

function renderTopics() {
    const query = normalize(search.value);
    sortControl.hidden = query === '';
    
    // При поиске скрываем карточки четвертей

    grid.hidden = query !== '';
    panel.hidden = query === '' && selectedQuarter === null;
    positionTopics(query);

    // Выделяем выбранную четверть

    cards.forEach(card => {
        const active = query === '' &&
            Number(card.dataset.quarter) === selectedQuarter;

        const button = card.querySelector('button');

        card.classList.toggle('quarter-card--active', active);
        button.setAttribute('aria-expanded', active);
        button.textContent = active ? 'Свернуть темы' : 'Показать темы';
    });

    if (panel.hidden) return;

    list.replaceChildren();

    title.textContent = query !== ''
        ? 'Результаты поиска'
        : 'Темы ' + selectedQuarter + ' четверти';
    
    if (loadState === 'loading') {
        status.textContent = 'Загрузка тем...';
        return;
    }
    
    if (loadState === 'error') {
        status.textContent = 'Не удалось загрузить темы. Попробуйте обновить данные.';
        return;
    }

    // Фильтрация

    const filtered = topics.filter(topic => {
        if (query !== '') {
            return normalize(topic.title).includes(query);
        }

        return topic.quarter === selectedQuarter;
    });

    // Сортировка

    if (query !== '' && sort.value === 'alphabet') {
        filtered.sort((a, b) => a.title.localeCompare(b.title, 'ru'));
    } else {
        filtered.sort((a, b) =>
            a.quarter - b.quarter || a.position - b.position
        );
    }

    // Количество найденных тем

    status.textContent = filtered.length === 0
        ? 'Темы не найдены'
        : 'Найдено тем: ' + filtered.length;

    // Создание списка

    filtered.forEach(topic => {
        const item = document.createElement('li');
        const content = document.createElement('a');
    
        item.className = 'course-topics__item';
        item.dataset.number = topic.quarter + '.' + topic.position;
    
        content.className = 'course-topics__link';
        content.href = 'topic.html?id=' + topic.id;

        if (query !== '') {
            const label = document.createElement('small');

            label.className = 'course-topics__quarter';
            label.textContent = topic.quarter + ' четверть';

            content.appendChild(label);
        }

        content.append(topic.title);
        item.appendChild(content);
        list.appendChild(item);
    });
}


// Загрузка тем при открытии сайта

refreshTopics();
