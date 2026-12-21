// Загрузка выбранной темы

async function showTopic() {
    const params = new URLSearchParams(window.location.search);
    const topicId = Number(params.get('id'));

    const title = document.getElementById('topic-title');
    const number = document.getElementById('topic-number');
    const status = document.getElementById('topic-status');
    let topic ="";
    try {
        topic = await loadTopicsId(topicId)[0];

        if (!topic) {
            title.textContent = 'Тема не найдена';
            status.textContent = 'Выбери тему в оглавлении учебника.';
            return;
        }
        console.log(topic);
        title.textContent = topic[0].title;

        number.textContent = topic[0].quarter + ' четверть · Тема ' +
            topic[0].quarter + '.' + topic[0].position;

        document.title = topic[0].title + ' — Вероятность и статистика';

        status.textContent = '';
        document.getElementById('lesson-content').hidden = false;

    } catch (error) {
        title.textContent = 'Ошибка загрузки';
        status.textContent = 'Не удалось получить данные из Supabase.';
        console.error(error);
    }
}

showTopic();
