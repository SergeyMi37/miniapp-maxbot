// app.js

// Функция, которая будет вызвана после полной загрузки страницы
document.addEventListener('DOMContentLoaded', function() {

    // Элементы интерфейса
    const displayElement = document.getElementById('payload-display');
    const actionButton = document.getElementById('actionButton');

    // 1. Получаем и отображаем стартовые параметры (payload)
    // Объект WebApp доступен глобально после подключения bridge
    if (window.WebApp) {
        // Получаем параметры из initDataUnsafe
        const startParam = window.WebApp.initDataUnsafe?.start_param;
        // Или полную строку initData
        const initData = window.WebApp.initData || 'Не переданы';

        if (startParam) {
            displayElement.innerHTML = `<strong>Получен payload:</strong><br>${startParam}`;
        } else {
            displayElement.innerHTML = `<strong>Payload не передан.</strong><br>Запустите приложение с параметром <code>?startapp=ваш_текст</code>`;
        }
        console.log('initData:', initData);
    } else {
        displayElement.innerHTML = '⚠️ MAX Bridge не загружен. Приложение работает вне MAX.';
    }

    // 2. Обработка нажатия кнопки (взаимодействие с платформой)
    actionButton.addEventListener('click', function() {
        // Показываем уведомление через нативный интерфейс MAX (если доступно)
        if (window.WebApp && window.WebApp.showAlert) {
            window.WebApp.showAlert('Привет! Вы нажали кнопку в мини-приложении!', function() {
                console.log('Уведомление закрыто');
            });
        } else {
            alert('Привет! (Это обычный alert, так как Bridge не доступен)');
        }
    });

    // 3. (Опционально) Сообщаем платформе, что приложение готово
    if (window.WebApp && window.WebApp.ready) {
        window.WebApp.ready();
    }
});