const express = require('express');
const axios = require('axios');
const cheerio = require('cheerio');

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', async (req, res) => {
    try {
        const response = await axios.get('https://example.com/films'); // Replace with the actual URL
        const html = response.data;
        const $ = cheerio.load(html);

        const films = [];
        $('film-item').each((index, element) => {
            const title = $(element).find('title').text();
            const url = $(element).find('url').text();
            films.push({ title, url });
        });

        res.json(films);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch films' });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
