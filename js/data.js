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
  const url = `${API_URL}topics?id=${id}`;

  const response = await fetch(url, {
    cache: 'no-store',
    headers: {
      'apikey': API_KEY
    }
  });

  if (!response.ok) {
    throw new Error(`Ошибка HTTP: ${response.status}`);
  }

  const data = await response.json();
  return data;
}
