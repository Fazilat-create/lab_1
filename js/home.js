async function renderTopics() {
    const list = document.getElementById('topics-list');
    const status = document.getElementById('topics-status');

    try {
        const topics = await loadTopics();

        const firstQuarter = topics.filter(topic => topic.quarter === 1);

        firstQuarter.sort((a, b) => a.position - b.position);

        firstQuarter.forEach(topic => {
            const item = document.createElement('li');
            item.textContent = topic.title;
            list.appendChild(item);
        });

        status.textContent = 'Количество тем: ' + firstQuarter.length;

    } catch (error) {
        status.textContent = 'Не удалось загрузить темы';
        console.error(error);
    }
}

renderTopics();
