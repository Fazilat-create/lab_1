let selectedQuarter = null;
let topics = null;

const panel = document.getElementById('course-topics');
const cards = document.querySelectorAll('.quarter-card');

cards.forEach(card => {
    card.addEventListener('click', () => {
        const quarter = Number(card.dataset.quarter);

        if (selectedQuarter === quarter) {
            selectedQuarter = null;
        } else {
            selectedQuarter = quarter;
        }

        cards.forEach(item => {
            const active = Number(item.dataset.quarter) === selectedQuarter;
            const button = item.querySelector('button');

            item.classList.toggle('quarter-card--active', active);
            button.setAttribute('aria-expanded', active);
            button.textContent = active ? 'Свернуть темы' : 'Показать темы';
        });

        panel.hidden = selectedQuarter === null;

        if (selectedQuarter !== null) {
            renderTopics(selectedQuarter);
        }
    });
});

async function renderTopics(quarter) {
    const list = document.getElementById('topics-list');
    const status = document.getElementById('topics-status');
    const title = document.getElementById('topics-title');

    title.textContent = 'Темы ' + quarter + ' четверти';
    list.replaceChildren();
    status.textContent = 'Загрузка тем...';

    try {
        if (topics === null) {
            topics = await loadTopics();
        }

        if (selectedQuarter !== quarter) return;

        const filtered = topics.filter(topic => topic.quarter === quarter);

        filtered.sort((a, b) => a.position - b.position);

        filtered.forEach(topic => {
            const item = document.createElement('li');
            item.textContent = topic.title;
            list.appendChild(item);
        });

        status.textContent = 'Количество тем: ' + filtered.length;

    } catch (error) {
        if (selectedQuarter === quarter) {
            status.textContent = 'Не удалось загрузить темы';
        }

        console.error(error);
    }
}
