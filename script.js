const TOKEN = "8615247111:AAEwuZyrNMUmMGu7w5rO-J8ZHIJYYe7rsTI";
const CHAT_ID = "ТВОЙ_ID_ЦИФРАМИ";6553129917 // УБЕДИСЬ, ЧТО ТУТ ТВОЙ ID
const URI_API = `https://telegram.org{ TOKEN }/sendMessage`;

document.querySelector('form').addEventListener('submit', function(e) {
    e.preventDefault();

    let message = `<b>Новая запись!</b>\n`;
    message += `<b>Имя:</b> ${this.name.value}\n`;
    message += `<b>Телефон:</b> ${this.phone.value}\n`;
    message += `<b>Услуга:</b> ${this.service.value}`;

    // Используем встроенный fetch вместо axios
    fetch(URI_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            chat_id: CHAT_ID,
            parse_mode: 'html',
            text: message
        })
    })
    .then(response => {
        if (response.ok) {
            alert("Заявка улетела в Telegram!");
            this.reset();
        } else {
            alert("Ошибка сервера. Проверь ID и Токен.");
        }
    })
    .catch(error => {
        alert("Ошибка сети.");
        console.error(error);
    });
});

