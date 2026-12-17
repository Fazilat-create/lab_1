// Загрузка выбранной темы

async function showTopic() {
    const params = new URLSearchParams(window.location.search);
    const topicId = Number(params.get('id'));

    const title = document.getElementById('topic-title');
    const number = document.getElementById('topic-number');
    const status = document.getElementById('topic-status');

    try {
        const topics = await loadTopics();

        const topic = topics.find(item => item.id === topicId);

        if (!topic) {
            title.textContent = 'Тема не найдена';
            status.textContent = 'Выбери тему в оглавлении учебника.';
            return;
        }

        title.textContent = topic.title;

        number.textContent = topic.quarter + ' четверть · Тема ' +
            topic.quarter + '.' + topic.position;

        document.title = topic.title + ' — Вероятность и статистика';

        status.textContent = '';
        document.getElementById('lesson-content').hidden = false;

    } catch (error) {
        title.textContent = 'Ошибка загрузки';
        status.textContent = 'Не удалось получить данные из Supabase.';
        console.error(error);
    }
}

showTopic();
