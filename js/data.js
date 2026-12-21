const API_URL = 'https://sehcfbbntmvmrzzvknam.supabase.co/rest/v1/';
const API_KEY = 'sb_publishable_DAvkME6d98e16zt2YRxccw_7zHhVDuR';

async function loadTopics() {
    const response = await fetch(API_URL + 'topics?select=*&order=id.asc', {
        cache: 'no-store',
        headers: {
            apikey: API_KEY
        }
    });

    if (!response.ok) {
        throw new Error('Не удалось загрузить темы');
    }

    return response.json();
}

async function loadTopicsId(id) {
      const response = await fetch(API_URL + 'topics?id = ${id}`, {
        cache: 'no-store',
        headers: {
            apikey: API_KEY
            }
    });

    if (!response.ok) {
        throw new Error('Не удалось загрузить тему');
    }

    return response.json();
}
