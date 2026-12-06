const image = document.getElementById('meme-image');
const text = document.getElementById('meme-text');
const statusText = document.getElementById('meme-status');

let index = 0;

async function loadMeme() {
    try {
        const response = await fetch('http://localhost:8000/memes');

        if (!response.ok) {
            throw new Error('Ошибка сервера');
        }

        const memes = await response.json();

        if (index >= memes.length) {
            index = 0;
        }

        const meme = memes[index];

        image.src = meme.image;
        text.textContent = meme.text;

        statusText.textContent = '';

        index++;
    } catch (error) {
        statusText.textContent = 'Связь с мемной вселенной потеряна :(';
        console.log(error);
    }
}

loadMeme();

setInterval(loadMeme, 15000);