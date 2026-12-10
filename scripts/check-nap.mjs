const urls = {
  site: 'https://psychologplebaniak.pl/',
  zaufany: 'https://www.zaufany-psycholog.pl/specjalista/grzegorz-plebaniak/',
  znany: 'https://www.znanylekarz.pl/profil/grzegorz-plebaniak',
  booksy: 'https://booksy.com/pl-pl/357056_psycholog-grzegorz-plebaniak_psychoterapia_13750_wroclaw',
  twojPsycholog: 'https://twojpsycholog.pl/profil-psychologa/grzegorz-plebaniak-11609',
};
for (const [name, url] of Object.entries(urls)) {
  try {
    const response = await fetch(url, { headers: { 'user-agent': 'psychologplebaniak-audit/1.0' } });
    const html = await response.text();
    const text = html.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
    console.log(JSON.stringify({
      name, status: response.status, finalUrl: response.url,
      person: /Grzegorz Plebaniak/i.test(text),
      phone: /693[\s-]?087[\s-]?574|\+48[\s-]?693[\s-]?087[\s-]?574/.test(text),
      address: /Krasińskiego|50-449|Wrocław/i.test(text),
      email: /gpplebaniak@gmail\.com/i.test(text),
    }));
  } catch (error) {
    console.log(JSON.stringify({ name, error: error.message }));
  }
}
