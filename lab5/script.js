class Meme {
    constructor(title, link, rating, agreement) {
        this.title = title;
        this.link = link;
        this.rating = rating;
        this.agreement = agreement;
    }

    printInfo() {
        console.log(
            `Название: ${this.title}, ссылка: ${this.link}, оценка: ${this.rating}, подтверждение: ${this.agreement}`
        );
    }
}

const form = document.getElementById('meme-form');

const title = document.getElementById('title');
const link = document.getElementById('link');
const rating = document.getElementById('rating');
const agreement = document.getElementById('agreement');

const titleHint = document.getElementById('title-hint');
const linkHint = document.getElementById('link-hint');
const ratingHint = document.getElementById('rating-hint');
const agreementHint = document.getElementById('agreement-hint');


function validateTitle() {
    if (title.value.trim().length < 3) {
        titleHint.textContent = 'Даже мем заслуживает хотя бы три символа!';
        return false;
    }

    titleHint.textContent = '';
    return true;
}

function validateLink() {
    if (!link.validity.valid) {
        linkHint.textContent = 'Кажется, это не ссылка на мем...';
        return false;
    }

    linkHint.textContent = '';
    return true;
}

function validateRating() {
    if (!rating.validity.valid) {
        ratingHint.textContent = 'Оценка должна быть целым числом от 1 до 10';
        return false;
    }

    ratingHint.textContent = '';
    return true;
}

function validateAgreement() {
    if (!agreement.checked) {
        agreementHint.textContent = 'А мем точно смешной?';
        return false;
    }

    agreementHint.textContent = '';
    return true;
}


title.addEventListener('input', validateTitle);
link.addEventListener('input', validateLink);
rating.addEventListener('input', validateRating);
agreement.addEventListener('change', validateAgreement);


form.addEventListener('submit', async function (event) {
    event.preventDefault();

    const titleValid = validateTitle();
    const linkValid = validateLink();
    const ratingValid = validateRating();
    const agreementValid = validateAgreement();

    const statusText = document.getElementById('form-status');
    statusText.textContent = '';

    if (titleValid && linkValid && ratingValid && agreementValid) {
        const meme = new Meme(
            title.value,
            link.value,
            rating.value,
            agreement.checked
        );

        meme.printInfo();

        try {
            const response = await fetch('http://localhost:8000/suggestions', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(meme)
            });

            if (!response.ok) {
                throw new Error('Ошибка сервера');
            }

            statusText.textContent = 'Мем отправлен в мемную вселенную!';
            form.reset();

        } catch (error) {
            statusText.textContent = 'Не удалось отправить мем :(';
            console.log(error);
        }
    }
});